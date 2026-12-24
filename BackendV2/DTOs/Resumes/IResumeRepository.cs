using BackendV2.Entities;

namespace BackendV2.Repositories.Resumes;

public interface IResumeRepository
{
    Task<IReadOnlyList<Resume>> GetByAccountIdAsync(
        Guid accountId,
        CancellationToken cancellationToken = default);

    Task<Resume?> GetByIdAsync(
        Guid resumeId,
        Guid accountId,
        CancellationToken cancellationToken = default);

    Task AddAsync(
        Resume resume,
        CancellationToken cancellationToken = default);

    void Remove(Resume resume);

    Task SaveChangesAsync(
        CancellationToken cancellationToken = default);
}