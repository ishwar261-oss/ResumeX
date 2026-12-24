using BackendV2.DTOs.Auth;
using BackendV2.Services.Auth;
using Microsoft.AspNetCore.Mvc;

namespace BackendV2.Controllers;

[ApiController]
[Route("api/auth")]
public sealed class AuthController : ControllerBase
{
    [HttpGet("me")]
public async Task<IActionResult> GetCurrentAccount(
    CancellationToken cancellationToken)
{
    var authorization = Request.Headers.Authorization.ToString();

    if (!authorization.StartsWith("Bearer ", StringComparison.OrdinalIgnoreCase))
        return Unauthorized();

    var token = authorization["Bearer ".Length..].Trim();

    var account = await _authService.GetCurrentAccountAsync(
        token,
        cancellationToken);

    return account is null ? Unauthorized() : Ok(account);
}
    [HttpPost("logout")]
public async Task<IActionResult> Logout(CancellationToken cancellationToken)
{
    var authorization = Request.Headers.Authorization.ToString();

    if (!authorization.StartsWith("Bearer ", StringComparison.OrdinalIgnoreCase))
        return NoContent();

    var token = authorization["Bearer ".Length..].Trim();

    await _authService.LogoutAsync(token, cancellationToken);

    return NoContent();
}
    private readonly IAuthService _authService;

    public AuthController(IAuthService authService)
    {
        _authService = authService;
    }

    [HttpPost("register")]
    public async Task<IActionResult> Register(
        [FromBody] RegisterRequest request,
        CancellationToken cancellationToken)
    {
        var result = await _authService.RegisterAsync(request, cancellationToken);

        if (!result.Succeeded)
        {
            return result.ErrorCode switch
            {
                "email_exists" => Conflict(new { message = "An account with this email already exists." }),
                _ => BadRequest(new { message = "Registration failed." })
            };
        }

        return Created("api/auth/me", result.Response);
    }

    [HttpPost("login")]
    public async Task<IActionResult> Login(
        [FromBody] LoginRequest request,
        CancellationToken cancellationToken)
    {
        var result = await _authService.LoginAsync(request, cancellationToken);

        if (!result.Succeeded)
        {
            return Unauthorized(new { message = "Invalid email or password." });
        }

        return Ok(result.Response);
    }

    [HttpPost("google")]
    public async Task<IActionResult> GoogleLogin(
        [FromBody] GoogleLoginRequest request,
        CancellationToken cancellationToken)
    {
        var result = await _authService.GoogleLoginAsync(request, cancellationToken);

        if (!result.Succeeded)
        {
            return result.ErrorCode switch
            {
                "google_not_configured" => Problem(
                    "Google sign-in is not configured. Set Google:ClientId in backend configuration.",
                    statusCode: StatusCodes.Status503ServiceUnavailable),
                "invalid_google_credential" => Unauthorized(),
                _ => BadRequest(new { message = "Google sign-in failed." })
            };
        }

        return Ok(result.Response);
    }
}
