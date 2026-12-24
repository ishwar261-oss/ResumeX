using System.ComponentModel.DataAnnotations;
using System.Text.Json;

namespace BackendV2.DTOs.Resumes;

public sealed class SaveResumeRequest
{
    [Required]
    [StringLength(100)]
    public string TemplateId { get; init; } = string.Empty;

    [StringLength(200)]
    public string Title { get; init; } = string.Empty;

    [Required]
    public JsonElement Data { get; init; }
}