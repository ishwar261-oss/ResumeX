using BackendV2.DTOs.Auth;

namespace BackendV2.Services.Auth;

public interface IAuthService
{
    
    Task<AuthResponse?> GetCurrentAccountAsync(
    string token,
    CancellationToken cancellationToken = default);
    Task LogoutAsync(
    string token,
    CancellationToken cancellationToken = default);

    Task<AuthResult> RegisterAsync(
        RegisterRequest request,
        CancellationToken cancellationToken = default);

    Task<AuthResult> LoginAsync(
        LoginRequest request,
        CancellationToken cancellationToken = default);

    Task<AuthResult> GoogleLoginAsync(
        GoogleLoginRequest request,
        CancellationToken cancellationToken = default);
}
