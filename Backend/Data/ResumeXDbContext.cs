using Microsoft.EntityFrameworkCore;

namespace Backend.Data;

public sealed class ResumeXDbContext(DbContextOptions<ResumeXDbContext> options) : DbContext(options)
{
    public DbSet<AccountEntity> Accounts => Set<AccountEntity>();
    public DbSet<SessionEntity> Sessions => Set<SessionEntity>();
    public DbSet<PasswordResetEntity> PasswordResets => Set<PasswordResetEntity>();
    public DbSet<ResumeEntity> Resumes => Set<ResumeEntity>();

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        modelBuilder.Entity<AccountEntity>(entity =>
        {
            entity.HasKey(account => account.Id);
            entity.Property(account => account.Name).HasMaxLength(200).IsRequired();
            entity.Property(account => account.Email).HasMaxLength(256).IsRequired();
            entity.HasIndex(account => account.Email).IsUnique();
            entity.Property(account => account.PasswordHash).HasMaxLength(500).IsRequired();
        });

        modelBuilder.Entity<SessionEntity>(entity =>
        {
            entity.HasKey(session => session.Id);
            entity.Property(session => session.TokenHash).HasMaxLength(64).IsRequired();
            entity.HasIndex(session => session.TokenHash).IsUnique();
            entity.HasIndex(session => session.ExpiresAt);
            entity.HasOne(session => session.Account).WithMany(account => account.Sessions)
                .HasForeignKey(session => session.AccountId).OnDelete(DeleteBehavior.Cascade);
        });

        modelBuilder.Entity<PasswordResetEntity>(entity =>
        {
            entity.HasKey(reset => reset.Id);
            entity.Property(reset => reset.TokenHash).HasMaxLength(64).IsRequired();
            entity.HasIndex(reset => reset.TokenHash).IsUnique();
            entity.HasOne(reset => reset.Account).WithMany(account => account.PasswordResets)
                .HasForeignKey(reset => reset.AccountId).OnDelete(DeleteBehavior.Cascade);
        });

        modelBuilder.Entity<ResumeEntity>(entity =>
        {
            entity.HasKey(resume => resume.Id);
            entity.Property(resume => resume.TemplateId).HasMaxLength(64).IsRequired();
            entity.Property(resume => resume.Title).HasMaxLength(200).IsRequired();
            entity.Property(resume => resume.DataJson).HasColumnType("nvarchar(max)").IsRequired();
            entity.HasIndex(resume => new { resume.AccountId, resume.UpdatedAt });
            entity.HasOne(resume => resume.Account).WithMany(account => account.Resumes)
                .HasForeignKey(resume => resume.AccountId).OnDelete(DeleteBehavior.Cascade);
        });
    }
}

public sealed class AccountEntity
{
    public Guid Id { get; set; }
    public string Name { get; set; } = "";
    public string Email { get; set; } = "";
    public string PasswordHash { get; set; } = "";
    public ICollection<SessionEntity> Sessions { get; set; } = new List<SessionEntity>();
    public ICollection<PasswordResetEntity> PasswordResets { get; set; } = new List<PasswordResetEntity>();
    public ICollection<ResumeEntity> Resumes { get; set; } = new List<ResumeEntity>();
}

public sealed class SessionEntity
{
    public Guid Id { get; set; }
    public Guid AccountId { get; set; }
    public AccountEntity Account { get; set; } = null!;
    public string TokenHash { get; set; } = "";
    public DateTimeOffset CreatedAt { get; set; }
    public DateTimeOffset ExpiresAt { get; set; }
}

public sealed class PasswordResetEntity
{
    public Guid Id { get; set; }
    public Guid AccountId { get; set; }
    public AccountEntity Account { get; set; } = null!;
    public string TokenHash { get; set; } = "";
    public DateTimeOffset ExpiresAt { get; set; }
}

public sealed class ResumeEntity
{
    public Guid Id { get; set; }
    public Guid AccountId { get; set; }
    public AccountEntity Account { get; set; } = null!;
    public string TemplateId { get; set; } = "";
    public string Title { get; set; } = "Untitled resume";
    public string DataJson { get; set; } = "{}";
    public DateTimeOffset UpdatedAt { get; set; }
}
