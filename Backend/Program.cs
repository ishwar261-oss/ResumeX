using System.Security.Cryptography;
using System.Text;
using System.Text.Json;
using System.Net;
using System.Net.Mail;
using Backend.Data;
using Google.Apis.Auth;
using Microsoft.AspNetCore.Identity;
using Microsoft.EntityFrameworkCore;

var builder = WebApplication.CreateBuilder(args);

const string FrontendPolicy = "Frontend";
var allowedOrigins = builder.Configuration.GetSection("Cors:AllowedOrigins").Get<string[]>() ?? [];
if (allowedOrigins.Length == 0 && builder.Environment.IsDevelopment())
    allowedOrigins = ["http://localhost:5173", "http://127.0.0.1:5173"];
builder.Services.AddCors(options => options.AddPolicy(FrontendPolicy, policy =>
    policy.WithOrigins(allowedOrigins)
        .AllowAnyHeader().AllowAnyMethod()));

builder.Services.AddOpenApi();
builder.Services.AddDbContext<ResumeXDbContext>(options =>
    options.UseSqlServer(builder.Configuration.GetConnectionString("DefaultConnection")));
builder.Services.AddScoped<IPasswordHasher<AccountEntity>, PasswordHasher<AccountEntity>>();

var app = builder.Build();

if (app.Environment.IsDevelopment())
{
    app.MapOpenApi();
    await using var scope = app.Services.CreateAsyncScope();
    var db = scope.ServiceProvider.GetRequiredService<ResumeXDbContext>();
    await db.Database.MigrateAsync();
}
else
{
    app.UseHsts();
}

app.UseHttpsRedirection();
app.UseCors(FrontendPolicy);

app.MapGet("/api/health", () => Results.Ok(new { status = "ok", service = "ResumeX API" }))
    .WithName("GetApiHealth");

app.MapGet("/api/health/ready", async (ResumeXDbContext db) =>
    await db.Database.CanConnectAsync()
        ? Results.Ok(new { status = "ready", database = "connected" })
        : Results.Problem("The database connection is unavailable.", statusCode: StatusCodes.Status503ServiceUnavailable))
    .WithName("GetApiReadiness");

app.MapPost("/api/auth/register", async (RegisterRequest request, ResumeXDbContext db,
    IPasswordHasher<AccountEntity> passwordHasher) =>
{
    var name = request.Name?.Trim();
    var email = NormalizeEmail(request.Email);
    if (string.IsNullOrWhiteSpace(name) || string.IsNullOrWhiteSpace(email) ||
        string.IsNullOrWhiteSpace(request.Password) || request.Password.Length < 8)
        return Results.BadRequest(new { message = "Enter your name and email, and use a password with at least 8 characters." });
    if (await db.Accounts.AnyAsync(account => account.Email == email))
        return Results.Conflict(new { message = "An account with this email already exists." });

    var account = new AccountEntity { Id = Guid.NewGuid(), Name = name, Email = email };
    account.PasswordHash = passwordHasher.HashPassword(account, request.Password);
    db.Accounts.Add(account);
    try { await db.SaveChangesAsync(); }
    catch (DbUpdateException) { return Results.Conflict(new { message = "An account with this email already exists." }); }
    var token = await CreateSessionAsync(account, db);
    return Results.Created("/api/auth/me", AccountResult(account, token));
}).WithName("RegisterAccount");

app.MapPost("/api/auth/login", async (LoginRequest request, ResumeXDbContext db,
    IPasswordHasher<AccountEntity> passwordHasher) =>
{
    var email = NormalizeEmail(request.Email);
    var account = email is null ? null : await db.Accounts.SingleOrDefaultAsync(item => item.Email == email);
    if (account is null || string.IsNullOrEmpty(account.PasswordHash) ||
        passwordHasher.VerifyHashedPassword(account, account.PasswordHash, request.Password ?? "") == PasswordVerificationResult.Failed)
        return Results.Unauthorized();
    var token = await CreateSessionAsync(account, db);
    return Results.Ok(AccountResult(account, token));
}).WithName("LoginAccount");

app.MapPost("/api/auth/forgot-password", async (PasswordResetRequest request, ResumeXDbContext db,
    IHostEnvironment environment, IConfiguration configuration) =>
{
    var response = new Dictionary<string, string>
    {
        ["message"] = "If an account exists for that email, password reset instructions are available."
    };
    if (!environment.IsDevelopment() && !IsEmailConfigured(configuration))
        return Results.Problem("Password reset email delivery is not configured.", statusCode: StatusCodes.Status503ServiceUnavailable);

    var email = NormalizeEmail(request.Email);
    var account = email is null ? null : await db.Accounts.SingleOrDefaultAsync(item => item.Email == email);
    if (account is not null)
    {
        var token = CreateOpaqueToken();
        db.PasswordResets.Add(new PasswordResetEntity
        {
            Id = Guid.NewGuid(), AccountId = account.Id, TokenHash = HashToken(token),
            ExpiresAt = DateTimeOffset.UtcNow.AddMinutes(15)
        });
        await db.SaveChangesAsync();
        if (environment.IsDevelopment()) response["resetToken"] = token;
        else
        {
            try { await SendPasswordResetEmailAsync(configuration, account.Email, token); }
            catch
            {
                var tokenHash = HashToken(token);
                db.PasswordResets.RemoveRange(db.PasswordResets.Where(item => item.TokenHash == tokenHash));
                await db.SaveChangesAsync();
                return Results.Problem("Password reset email could not be sent. Try again later.", statusCode: StatusCodes.Status503ServiceUnavailable);
            }
        }
    }
    return Results.Ok(response);
}).WithName("RequestPasswordReset");

app.MapPost("/api/auth/reset-password", async (CompletePasswordResetRequest request,
    ResumeXDbContext db, IPasswordHasher<AccountEntity> passwordHasher) =>
{
    if (string.IsNullOrWhiteSpace(request.Token) || string.IsNullOrWhiteSpace(request.NewPassword) || request.NewPassword.Length < 8)
        return Results.BadRequest(new { message = "Use a valid reset token and a password with at least 8 characters." });
    var tokenHash = HashToken(request.Token);
    var reset = await db.PasswordResets.Include(item => item.Account)
        .SingleOrDefaultAsync(item => item.TokenHash == tokenHash);
    if (reset is null || reset.ExpiresAt <= DateTimeOffset.UtcNow)
    {
        if (reset is not null) { db.PasswordResets.Remove(reset); await db.SaveChangesAsync(); }
        return Results.BadRequest(new { message = "This reset token is invalid or expired. Request a new one." });
    }

    reset.Account.PasswordHash = passwordHasher.HashPassword(reset.Account, request.NewPassword);
    db.PasswordResets.Remove(reset);
    var activeSessions = await db.Sessions.Where(session => session.AccountId == reset.AccountId).ToListAsync();
    db.Sessions.RemoveRange(activeSessions);
    await db.SaveChangesAsync();
    return Results.Ok(new { message = "Password reset complete. Sign in with your new password." });
}).WithName("ResetPassword");

app.MapPost("/api/auth/google", async (GoogleLoginRequest request, ResumeXDbContext db,
    IConfiguration configuration) =>
{
    var clientId = configuration["Google:ClientId"];
    if (string.IsNullOrWhiteSpace(clientId))
        return Results.Problem("Google sign-in is not configured. Set Google:ClientId in backend configuration.", statusCode: 503);
    if (string.IsNullOrWhiteSpace(request.Credential))
        return Results.BadRequest(new { message = "Missing Google credential." });
    try
    {
        var payload = await GoogleJsonWebSignature.ValidateAsync(request.Credential,
            new GoogleJsonWebSignature.ValidationSettings { Audience = new[] { clientId } });
        if (payload.EmailVerified != true || string.IsNullOrWhiteSpace(payload.Email)) return Results.Unauthorized();
        var email = NormalizeEmail(payload.Email)!;
        var account = await db.Accounts.SingleOrDefaultAsync(item => item.Email == email);
        if (account is null)
        {
            account = new AccountEntity { Id = Guid.NewGuid(), Name = payload.Name ?? email, Email = email, PasswordHash = "" };
            db.Accounts.Add(account);
            try { await db.SaveChangesAsync(); }
            catch (DbUpdateException)
            {
                account = await db.Accounts.SingleAsync(item => item.Email == email);
            }
        }
        var token = await CreateSessionAsync(account, db);
        return Results.Ok(AccountResult(account, token));
    }
    catch (InvalidJwtException) { return Results.Unauthorized(); }
}).WithName("GoogleLogin");

app.MapPost("/api/auth/logout", async (HttpContext context, ResumeXDbContext db) =>
{
    var rawToken = ReadBearerToken(context);
    if (rawToken is not null)
    {
        var tokenHash = HashToken(rawToken);
        var session = await db.Sessions.SingleOrDefaultAsync(item => item.TokenHash == tokenHash);
        if (session is not null) { db.Sessions.Remove(session); await db.SaveChangesAsync(); }
    }
    return Results.NoContent();
}).WithName("LogoutAccount");

app.MapGet("/api/resumes", async (HttpContext context, ResumeXDbContext db) =>
{
    var account = await FindSessionAccountAsync(context, db);
    if (account is null) return Results.Unauthorized();
    var resumes = await db.Resumes.Where(resume => resume.AccountId == account.Id)
        .OrderByDescending(resume => resume.UpdatedAt)
        .Select(resume => new { resume.Id, resume.TemplateId, resume.Title, resume.UpdatedAt }).ToListAsync();
    return Results.Ok(resumes);
}).WithName("GetUserResumes");

app.MapGet("/api/resumes/{id:guid}", async (Guid id, HttpContext context, ResumeXDbContext db) =>
{
    var account = await FindSessionAccountAsync(context, db);
    if (account is null) return Results.Unauthorized();
    var resume = await db.Resumes.SingleOrDefaultAsync(item => item.Id == id && item.AccountId == account.Id);
    return resume is null ? Results.NotFound(new { message = "Resume not found." }) : Results.Ok(ToResumeResult(resume));
}).WithName("GetResume");

app.MapPost("/api/resumes", async (SaveResumeRequest request, HttpContext context, ResumeXDbContext db) =>
{
    var account = await FindSessionAccountAsync(context, db);
    if (account is null) return Results.Unauthorized();
    if (string.IsNullOrWhiteSpace(request.TemplateId) || request.Data.ValueKind != JsonValueKind.Object)
        return Results.BadRequest(new { message = "A template and resume data are required." });
    var resume = new ResumeEntity
    {
        Id = Guid.NewGuid(), AccountId = account.Id, TemplateId = request.TemplateId,
        Title = CleanTitle(request.Title), DataJson = request.Data.GetRawText(), UpdatedAt = DateTimeOffset.UtcNow
    };
    db.Resumes.Add(resume);
    await db.SaveChangesAsync();
    return Results.Created($"/api/resumes/{resume.Id}", ToResumeResult(resume));
}).WithName("CreateResume");

app.MapPut("/api/resumes/{id:guid}", async (Guid id, SaveResumeRequest request,
    HttpContext context, ResumeXDbContext db) =>
{
    var account = await FindSessionAccountAsync(context, db);
    if (account is null) return Results.Unauthorized();
    var resume = await db.Resumes.SingleOrDefaultAsync(item => item.Id == id && item.AccountId == account.Id);
    if (resume is null) return Results.NotFound(new { message = "Resume not found." });
    if (string.IsNullOrWhiteSpace(request.TemplateId) || request.Data.ValueKind != JsonValueKind.Object)
        return Results.BadRequest(new { message = "A template and resume data are required." });
    resume.TemplateId = request.TemplateId;
    resume.Title = CleanTitle(request.Title);
    resume.DataJson = request.Data.GetRawText();
    resume.UpdatedAt = DateTimeOffset.UtcNow;
    await db.SaveChangesAsync();
    return Results.Ok(ToResumeResult(resume));
}).WithName("UpdateResume");

app.MapDelete("/api/resumes/{id:guid}", async (Guid id, HttpContext context, ResumeXDbContext db) =>
{
    var account = await FindSessionAccountAsync(context, db);
    if (account is null) return Results.Unauthorized();
    var resume = await db.Resumes.SingleOrDefaultAsync(item => item.Id == id && item.AccountId == account.Id);
    if (resume is null) return Results.NotFound(new { message = "Resume not found." });
    db.Resumes.Remove(resume);
    await db.SaveChangesAsync();
    return Results.NoContent();
}).WithName("DeleteResume");

app.Run();

static string? NormalizeEmail(string? email) => string.IsNullOrWhiteSpace(email) ? null : email.Trim().ToLowerInvariant();
static string CleanTitle(string? title) => string.IsNullOrWhiteSpace(title) ? "Untitled resume" : title.Trim();
static string CreateOpaqueToken() => Convert.ToBase64String(RandomNumberGenerator.GetBytes(32)).TrimEnd('=').Replace('+', '-').Replace('/', '_');
static string HashToken(string token) => Convert.ToHexString(SHA256.HashData(Encoding.UTF8.GetBytes(token)));
static bool IsEmailConfigured(IConfiguration configuration) =>
    !string.IsNullOrWhiteSpace(configuration["Email:SmtpHost"]) &&
    !string.IsNullOrWhiteSpace(configuration["Email:FromAddress"]) &&
    !string.IsNullOrWhiteSpace(configuration["Frontend:BaseUrl"]);
static async Task SendPasswordResetEmailAsync(IConfiguration configuration, string email, string token)
{
    var host = configuration["Email:SmtpHost"]!;
    var from = configuration["Email:FromAddress"]!;
    var port = configuration.GetValue<int?>("Email:Port") ?? 587;
    var frontendUrl = configuration["Frontend:BaseUrl"]!.TrimEnd('/');
    var resetUrl = $"{frontendUrl}/?resetToken={Uri.EscapeDataString(token)}";
    using var message = new MailMessage(from, email)
    {
        Subject = "Reset your ResumeX password",
        Body = $"Use this link within 15 minutes to reset your ResumeX password:\n\n{resetUrl}\n\nIf you did not request this, you can ignore this email."
    };
    using var smtp = new SmtpClient(host, port)
    {
        EnableSsl = configuration.GetValue("Email:UseSsl", true),
        UseDefaultCredentials = false
    };
    var userName = configuration["Email:UserName"];
    var password = configuration["Email:Password"];
    if (!string.IsNullOrWhiteSpace(userName)) smtp.Credentials = new NetworkCredential(userName, password);
    await smtp.SendMailAsync(message);
}
static string? ReadBearerToken(HttpContext context)
{
    var header = context.Request.Headers.Authorization.ToString();
    return header.StartsWith("Bearer ", StringComparison.OrdinalIgnoreCase) ? header[7..].Trim() : null;
}
static object AccountResult(AccountEntity account, string token) => new { account.Id, account.Name, account.Email, accessToken = token };
static object ToResumeResult(ResumeEntity resume) => new
{
    resume.Id, resume.TemplateId, resume.Title, resume.UpdatedAt,
    data = JsonSerializer.Deserialize<JsonElement>(resume.DataJson)
};
static async Task<string> CreateSessionAsync(AccountEntity account, ResumeXDbContext db)
{
    var token = CreateOpaqueToken();
    db.Sessions.Add(new SessionEntity
    {
        Id = Guid.NewGuid(), AccountId = account.Id, TokenHash = HashToken(token),
        CreatedAt = DateTimeOffset.UtcNow, ExpiresAt = DateTimeOffset.UtcNow.AddDays(30)
    });
    await db.SaveChangesAsync();
    return token;
}
static async Task<AccountEntity?> FindSessionAccountAsync(HttpContext context, ResumeXDbContext db)
{
    var token = ReadBearerToken(context);
    if (token is null) return null;
    var tokenHash = HashToken(token);
    var session = await db.Sessions.Include(item => item.Account)
        .SingleOrDefaultAsync(item => item.TokenHash == tokenHash);
    return session is null || session.ExpiresAt <= DateTimeOffset.UtcNow ? null : session.Account;
}

record RegisterRequest(string? Name, string? Email, string? Password);
record LoginRequest(string? Email, string? Password);
record PasswordResetRequest(string? Email);
record CompletePasswordResetRequest(string? Token, string? NewPassword);
record GoogleLoginRequest(string? Credential);
record SaveResumeRequest(string? TemplateId, string? Title, JsonElement Data);
