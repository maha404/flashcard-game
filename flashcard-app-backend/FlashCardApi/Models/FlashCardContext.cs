using Microsoft.EntityFrameworkCore;

namespace FlashCardApi.Models;

public class FlashCardContext : DbContext
{
    public FlashCardContext(DbContextOptions<FlashCardContext> options)
        : base(options)
    {
    }

    public DbSet<FlashCard> FlashCards { get; set; } = null!;

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        base.OnModelCreating(modelBuilder);
        
        // Set default charset for MySQL
        modelBuilder.HasCharSet("utf8mb4");
    }
}