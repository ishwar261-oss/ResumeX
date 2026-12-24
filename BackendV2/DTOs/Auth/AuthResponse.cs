namespace BackendV2.DTOs.Auth;

public sealed record AuthResponse(
    Guid Id,
    string Name,
    string Email,
    string AccessToken);