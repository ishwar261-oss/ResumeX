using BackendV2.Data;
using BackendV2.Entities;
using Microsoft.EntityFrameworkCore;

namespace BackendV2.Repositories.Auth;

public sealed class AccountRepository : IAccountRepository
{
    private readonly ResumeXDbContext _dbContext;

    public AccountRepository(ResumeXDbContext dbContext)
    {
        _dbContext = dbContext;
    }

    public Task<Account?> FindByEmailAsync(
        string email,
        CancellationToken cancellationToken = default)
    {
        return _dbContext.Accounts.SingleOrDefaultAsync(
            account => account.Email == email,
            cancellationToken);
    }

    public Task<bool> EmailExistsAsync(
        string email,
        CancellationToken cancellationToken = default)
    {
        return _dbContext.Accounts.AnyAsync(
            account => account.Email == email,
            cancellationToken);
    }

    public async Task AddAsync(
        Account account,
        CancellationToken cancellationToken = default)
    {
        await _dbContext.Accounts.AddAsync(account, cancellationToken);
    }

    public async Task SaveChangesAsync(
        CancellationToken cancellationToken = default)
    {
        await _dbContext.SaveChangesAsync(cancellationToken);
    }
}