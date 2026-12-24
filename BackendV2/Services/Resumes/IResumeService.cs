using BackendV2.DTOs.Resumes;

namespace BackendV2.Services.Resumes;

public interface IResumeService
{
    Task<IReadOnlyList<ResumeResponse>> GetAllAsync(
        Guid accountId,
        CancellationToken cancellationToken = default);

    Task<ResumeResponse?> GetByIdAsync(
        Guid resumeId,
        Guid accountId,
        CancellationToken cancellationToken = default);

    Task<ResumeResponse> CreateAsync(
        SaveResumeRequest request,
        Guid accountId,
        CancellationToken cancellationToken = default);

    Task<ResumeResponse?> UpdateAsync(
        Guid resumeId,
        SaveResumeRequest request,
        Guid accountId,
        CancellationToken cancellationToken = default);

    Task<bool> DeleteAsync(
        Guid resumeId,
        Guid accountId,
        CancellationToken cancellationToken = default);
}