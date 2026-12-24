using BackendV2.Entities;

namespace BackendV2.Repositories.Auth;

public interface ISessionRepository
{
    Task<bool> RemoveByTokenHashAsync(
    string tokenHash,
    CancellationToken cancellationToken = default);
    Task AddAsync(
        Session session,
        CancellationToken cancellationToken = default);

    Task SaveChangesAsync(
        CancellationToken cancellationToken = default);

    Task<Session?> FindByTokenHashAsync(
        string tokenHash,
        CancellationToken cancellationToken = default);
}