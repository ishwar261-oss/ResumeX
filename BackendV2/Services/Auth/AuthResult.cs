using BackendV2.DTOs.Auth;

namespace BackendV2.Services.Auth;

public sealed record AuthResult(
    bool Succeeded,
    AuthResponse? Response,
    string? ErrorCode);