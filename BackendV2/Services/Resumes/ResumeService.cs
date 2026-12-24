
using System.Text.Json;
using BackendV2.DTOs.Resumes;
using BackendV2.Entities;
using BackendV2.Repositories.Resumes;

namespace BackendV2.Services.Resumes;

public sealed class ResumeService : IResumeService
{
    private readonly IResumeRepository _resumeRepository;

    public ResumeService(IResumeRepository resumeRepository)
    {
        _resumeRepository = resumeRepository;
    }

    public async Task<IReadOnlyList<ResumeResponse>> GetAllAsync(
        Guid accountId,
        CancellationToken cancellationToken = default)
    {
        var resumes = await _resumeRepository.GetByAccountIdAsync(
            accountId,
            cancellationToken);

        return resumes.Select(ToResponse).ToList();
    }

    public async Task<ResumeResponse?> GetByIdAsync(
        Guid resumeId,
        Guid accountId,
        CancellationToken cancellationToken = default)
    {
        var resume = await _resumeRepository.GetByIdAsync(
            resumeId,
            accountId,
            cancellationToken);

        return resume is null ? null : ToResponse(resume);
    }

    public async Task<ResumeResponse> CreateAsync(
        SaveResumeRequest request,
        Guid accountId,
        CancellationToken cancellationToken = default)
    {
        var now = DateTimeOffset.UtcNow;

        var resume = new Resume
        {
            Id = Guid.NewGuid(),
            AccountId = accountId,
            TemplateId = request.TemplateId.Trim(),
            Title = CleanTitle(request.Title),
            DataJson = request.Data.GetRawText(),
            CreatedAt = now,
            UpdatedAt = now
        };

        await _resumeRepository.AddAsync(resume, cancellationToken);
        await _resumeRepository.SaveChangesAsync(cancellationToken);

        return ToResponse(resume);
    }

    public async Task<ResumeResponse?> UpdateAsync(
        Guid resumeId,
        SaveResumeRequest request,
        Guid accountId,
        CancellationToken cancellationToken = default)
    {
        var resume = await _resumeRepository.GetByIdAsync(
            resumeId,
            accountId,
            cancellationToken);

        if (resume is null)
            return null;

        resume.TemplateId = request.TemplateId.Trim();
        resume.Title = CleanTitle(request.Title);
        resume.DataJson = request.Data.GetRawText();
        resume.UpdatedAt = DateTimeOffset.UtcNow;

        await _resumeRepository.SaveChangesAsync(cancellationToken);

        return ToResponse(resume);
    }

    public async Task<bool> DeleteAsync(
        Guid resumeId,
        Guid accountId,
        CancellationToken cancellationToken = default)
    {
        var resume = await _resumeRepository.GetByIdAsync(
            resumeId,
            accountId,
            cancellationToken);

        if (resume is null)
            return false;

        _resumeRepository.Remove(resume);
        await _resumeRepository.SaveChangesAsync(cancellationToken);
        return true;
    }

    private static string CleanTitle(string? title) =>
        string.IsNullOrWhiteSpace(title) ? "Untitled resume" : title.Trim();

    private static ResumeResponse ToResponse(Resume resume) =>
        new(
            resume.Id,
            resume.TemplateId,
            resume.Title,
            resume.CreatedAt,
            resume.UpdatedAt,
            JsonSerializer.Deserialize<JsonElement>(resume.DataJson));
}