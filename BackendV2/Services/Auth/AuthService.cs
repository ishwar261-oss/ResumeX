using System.Security.Cryptography;
using System.Text;
using BackendV2.DTOs.Auth;
using BackendV2.Entities;
using BackendV2.Repositories.Auth;
using Google.Apis.Auth;
using Microsoft.AspNetCore.Identity;

namespace BackendV2.Services.Auth;

public sealed class AuthService : IAuthService
{
    public async Task<AuthResponse?> GetCurrentAccountAsync(
    string token,
    CancellationToken cancellationToken = default)
{
    if (string.IsNullOrWhiteSpace(token))
        return null;

    var tokenHash = Convert.ToHexString(
        SHA256.HashData(Encoding.UTF8.GetBytes(token)));

    var session = await _sessionRepository.FindByTokenHashAsync(
        tokenHash,
        cancellationToken);

    if (session is null || session.ExpiresAt <= DateTimeOffset.UtcNow)
        return null;

    var account = session.Account;

    return new AuthResponse(
        account.Id,
        account.Name,
        account.Email,
        string.Empty);
}
    public async Task LogoutAsync(
    string token,
    CancellationToken cancellationToken = default)
{
    if (string.IsNullOrWhiteSpace(token))
        return;

    var tokenHash = Convert.ToHexString(
        SHA256.HashData(Encoding.UTF8.GetBytes(token)));

    await _sessionRepository.RemoveByTokenHashAsync(
        tokenHash,
        cancellationToken);
}
    private readonly IAccountRepository _accountRepository;
    private readonly ISessionRepository _sessionRepository;
    private readonly IPasswordHasher<Account> _passwordHasher;
    private readonly IConfiguration _configuration;

    public AuthService(
        IAccountRepository accountRepository,
        ISessionRepository sessionRepository,
        IPasswordHasher<Account> passwordHasher,
        IConfiguration configuration)
    {
        _accountRepository = accountRepository;
        _sessionRepository = sessionRepository;
        _passwordHasher = passwordHasher;
        _configuration = configuration;
    }

    public async Task<AuthResult> RegisterAsync(
        RegisterRequest request,
        CancellationToken cancellationToken = default)
    {
        var email = NormalizeEmail(request.Email);

        if (await _accountRepository.EmailExistsAsync(email, cancellationToken))
            return new AuthResult(false, null, "email_exists");

        var account = new Account
        {
            Id = Guid.NewGuid(),
            Name = request.Name.Trim(),
            Email = email,
            CreatedAt = DateTimeOffset.UtcNow
        };

        account.PasswordHash = _passwordHasher.HashPassword(account, request.Password);

        await _accountRepository.AddAsync(account, cancellationToken);
        await _accountRepository.SaveChangesAsync(cancellationToken);

        var token = await CreateSessionAsync(account, cancellationToken);

        return new AuthResult(
            true,
            new AuthResponse(account.Id, account.Name, account.Email, token),
            null);
    }

    public async Task<AuthResult> LoginAsync(
        LoginRequest request,
        CancellationToken cancellationToken = default)
    {
        var email = NormalizeEmail(request.Email);
        var account = await _accountRepository.FindByEmailAsync(email, cancellationToken);

        if (account is null ||
            _passwordHasher.VerifyHashedPassword(
                account,
                account.PasswordHash,
                request.Password) == PasswordVerificationResult.Failed)
        {
            return new AuthResult(false, null, "invalid_credentials");
        }

        var token = await CreateSessionAsync(account, cancellationToken);

        return new AuthResult(
            true,
            new AuthResponse(account.Id, account.Name, account.Email, token),
            null);
    }

    public async Task<AuthResult> GoogleLoginAsync(
        GoogleLoginRequest request,
        CancellationToken cancellationToken = default)
    {
        var clientId = _configuration["Google:ClientId"];
        if (string.IsNullOrWhiteSpace(clientId))
            return new AuthResult(false, null, "google_not_configured");

        if (string.IsNullOrWhiteSpace(request.Credential))
            return new AuthResult(false, null, "invalid_google_credential");

        GoogleJsonWebSignature.Payload payload;
        try
        {
            payload = await GoogleJsonWebSignature.ValidateAsync(
                request.Credential,
                new GoogleJsonWebSignature.ValidationSettings
                {
                    Audience = new[] { clientId }
                });
        }
        catch (InvalidJwtException)
        {
            return new AuthResult(false, null, "invalid_google_credential");
        }

        if (payload.EmailVerified != true || string.IsNullOrWhiteSpace(payload.Email))
            return new AuthResult(false, null, "invalid_google_credential");

        var email = NormalizeEmail(payload.Email);
        var account = await _accountRepository.FindByEmailAsync(email, cancellationToken);

        if (account is null)
        {
            account = new Account
            {
                Id = Guid.NewGuid(),
                Name = string.IsNullOrWhiteSpace(payload.Name) ? email : payload.Name,
                Email = email,
                PasswordHash = string.Empty,
                CreatedAt = DateTimeOffset.UtcNow
            };

            await _accountRepository.AddAsync(account, cancellationToken);
            await _accountRepository.SaveChangesAsync(cancellationToken);
        }

        var token = await CreateSessionAsync(account, cancellationToken);
        return new AuthResult(
            true,
            new AuthResponse(account.Id, account.Name, account.Email, token),
            null);
    }

    private async Task<string> CreateSessionAsync(
        Account account,
        CancellationToken cancellationToken)
    {
        var token = Convert.ToBase64String(RandomNumberGenerator.GetBytes(32))
            .TrimEnd('=')
            .Replace('+', '-')
            .Replace('/', '_');

        var tokenHash = Convert.ToHexString(
            SHA256.HashData(Encoding.UTF8.GetBytes(token)));

        var now = DateTimeOffset.UtcNow;

        var session = new Session
        {
            Id = Guid.NewGuid(),
            AccountId = account.Id,
            TokenHash = tokenHash,
            CreatedAt = now,
            ExpiresAt = now.AddDays(30)
        };

        await _sessionRepository.AddAsync(session, cancellationToken);
        await _sessionRepository.SaveChangesAsync(cancellationToken);

        return token;
    }

    private static string NormalizeEmail(string email) =>
        email.Trim().ToLowerInvariant();
}
