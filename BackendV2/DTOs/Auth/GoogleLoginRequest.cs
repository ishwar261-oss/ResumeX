using System.ComponentModel.DataAnnotations;

namespace BackendV2.DTOs.Auth;

public sealed class GoogleLoginRequest
{
    [Required]
    public string Credential { get; init; } = string.Empty;
}
