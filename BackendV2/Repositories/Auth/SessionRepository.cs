using BackendV2.Data;
using BackendV2.Entities;
using Microsoft.EntityFrameworkCore;

namespace BackendV2.Repositories.Auth;

public sealed class SessionRepository : ISessionRepository
{
    public async Task<bool> RemoveByTokenHashAsync(
    string tokenHash,
    CancellationToken cancellationToken = default)
{
    var session = await _dbContext.Sessions.SingleOrDefaultAsync(
        item => item.TokenHash == tokenHash,
        cancellationToken);

    if (session is null)
        return false;

    _dbContext.Sessions.Remove(session);
    await _dbContext.SaveChangesAsync(cancellationToken);
    return true;
}
    private readonly ResumeXDbContext _dbContext;

    public SessionRepository(ResumeXDbContext dbContext)
    {
        _dbContext = dbContext;
    }

    public async Task AddAsync(
        Session session,
        CancellationToken cancellationToken = default)
    {
        await _dbContext.Sessions.AddAsync(session, cancellationToken);
    }

    public async Task SaveChangesAsync(
        CancellationToken cancellationToken = default)
    {
        await _dbContext.SaveChangesAsync(cancellationToken);
    }

    public Task<Session?> FindByTokenHashAsync(
        string tokenHash,
        CancellationToken cancellationToken = default)
    {
        return _dbContext.Sessions
            .Include(session => session.Account)
            .SingleOrDefaultAsync(
                session => session.TokenHash == tokenHash,
                cancellationToken);
    }
}