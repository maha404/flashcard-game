using Microsoft.EntityFrameworkCore;

namespace FlashCardApi.Models;

public class RecipieDb : DbContext
{
    public RecipieDb(DbContextOptions<RecipieDb> options)
        : base(options)
    {
    }

    public DbSet<FlashCard> FlashCards { get; set; } = null!;
}
