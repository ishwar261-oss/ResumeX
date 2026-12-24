using BackendV2.Data;
using BackendV2.Entities;
using Microsoft.EntityFrameworkCore;

namespace BackendV2.Repositories.Resumes;

public sealed class ResumeRepository : IResumeRepository
{
    private readonly ResumeXDbContext _dbContext;

    public ResumeRepository(ResumeXDbContext dbContext)
    {
        _dbContext = dbContext;
    }

    public async Task<IReadOnlyList<Resume>> GetByAccountIdAsync(
        Guid accountId,
        CancellationToken cancellationToken = default)
    {
        return await _dbContext.Resumes
            .Where(resume => resume.AccountId == accountId)
            .OrderByDescending(resume => resume.UpdatedAt)
            .ToListAsync(cancellationToken);
    }

    public Task<Resume?> GetByIdAsync(
        Guid resumeId,
        Guid accountId,
        CancellationToken cancellationToken = default)
    {
        return _dbContext.Resumes.SingleOrDefaultAsync(
            resume => resume.Id == resumeId && resume.AccountId == accountId,
            cancellationToken);
    }

    public async Task AddAsync(
        Resume resume,
        CancellationToken cancellationToken = default)
    {
        await _dbContext.Resumes.AddAsync(resume, cancellationToken);
    }

    public void Remove(Resume resume)
    {
        _dbContext.Resumes.Remove(resume);
    }

    public async Task SaveChangesAsync(
        CancellationToken cancellationToken = default)
    {
        await _dbContext.SaveChangesAsync(cancellationToken);
    }
}