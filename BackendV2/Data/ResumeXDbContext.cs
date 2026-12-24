using Microsoft.EntityFrameworkCore;
using BackendV2.Entities;

namespace BackendV2.Data;

public class ResumeXDbContext : DbContext
{   
    public DbSet<Resume> Resumes => Set<Resume>();
    public DbSet<Account> Accounts => Set<Account>();

    public DbSet<Session> Sessions => Set<Session>();
    public ResumeXDbContext(DbContextOptions<ResumeXDbContext> options)
        : base(options)
    {
    }
}