using Microsoft.EntityFrameworkCore;

namespace ExpenseTracker.API.Models;

public class ExpenseDbContext : DbContext
{
    public ExpenseDbContext(DbContextOptions<ExpenseDbContext> options)
        : base(options) { }

    public DbSet<Expense> Expenses => Set<Expense>();
}