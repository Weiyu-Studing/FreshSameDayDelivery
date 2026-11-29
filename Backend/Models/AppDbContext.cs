using Backend.Models;
using Microsoft.EntityFrameworkCore;
using System.ComponentModel.DataAnnotations;

namespace Backend;

public class AppDbContext : DbContext
{
    public AppDbContext(DbContextOptions<AppDbContext> options) : base(options) { }

    public DbSet<User> Users { get; set; }
    public DbSet<Address> Addresses { get; set; }
    public DbSet<Category> Categories { get; set; }
    public DbSet<Product> Products { get; set; }
    public DbSet<CartItem> CartItems { get; set; }
    public DbSet<Order> Orders { get; set; }
    public DbSet<OrderItem> OrderItems { get; set; }

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        modelBuilder.Entity<CartItem>()
            .HasIndex(c => new { c.UserId, c.ProductId })
            .IsUnique();

        modelBuilder.Entity<Category>().HasData(
            new Category { CategoryId = 1, Name = "Fruits & Vegetables", Description = "" },
            new Category { CategoryId = 2, Name = "Bakery", Description = "" },
            new Category { CategoryId = 3, Name = "Meat & Seafood", Description = "" },
            new Category { CategoryId = 4, Name = "Dairy & Eggs", Description = "" },
            new Category { CategoryId = 5, Name = "Deli & Ready Meals", Description = "" },
            new Category { CategoryId = 6, Name = "Pantry", Description = "" }
        );
    }
}
