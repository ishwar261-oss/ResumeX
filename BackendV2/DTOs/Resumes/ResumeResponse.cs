using System.Text.Json;

namespace BackendV2.DTOs.Resumes;

public sealed record ResumeResponse(
    Guid Id,
    string TemplateId,
    string Title,
    DateTimeOffset CreatedAt,
    DateTimeOffset UpdatedAt,
    JsonElement Data);