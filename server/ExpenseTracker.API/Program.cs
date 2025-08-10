// Program.cs
using ExpenseTracker.API.Models;
using Microsoft.EntityFrameworkCore;

var builder = WebApplication.CreateBuilder(args);

builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen();

// Using In-Memory Database for simplicity
builder.Services.AddDbContext<ExpenseDbContext>(opt =>
    opt.UseSqlServer(builder.Configuration.GetConnectionString("ExpenseTrackerDb")));

// builder.Services.AddCors(o => o.AddDefaultPolicy(p => p
// .WithOrigins("http://localhost:3000")
// .AllowAnyHeader()));

builder.Services.AddCors(options =>
{
    options.AddPolicy("allowreactapp",
        policy => policy.AllowAnyOrigin()
                        .AllowAnyMethod()
                        .AllowAnyHeader());
});

var app = builder.Build();

app.UseSwagger();
app.UseSwaggerUI();

app.UseCors("allowreactapp");

app.MapGet("/api/expenses", async (ExpenseDbContext db) =>
    await db.Expenses.ToListAsync());

app.MapGet("/api/expenses/{id}", async (int id, ExpenseDbContext db) =>
    await db.Expenses.FindAsync(id)
        is Expense expense
            ? Results.Ok(expense)
            : Results.NotFound());

app.MapPost("/api/expenses", async (Expense expense, ExpenseDbContext db) =>
{
    db.Expenses.Add(expense);
    await db.SaveChangesAsync();

    return Results.Created($"/api/expenses/{expense.Id}", expense);
});

app.MapPut("/api/expenses/{id}", async (int id, Expense updatedExpense, ExpenseDbContext db) =>
{
    var expense = await db.Expenses.FindAsync(id);
    if (expense == null) return Results.NotFound();

    expense.Description = updatedExpense.Description;
    expense.Amount = updatedExpense.Amount;
    expense.Date = updatedExpense.Date;
    expense.Category = updatedExpense.Category;

    await db.SaveChangesAsync();

    return Results.NoContent();
});

app.MapDelete("/api/expenses/{id}", async (int id, ExpenseDbContext db) =>
{
    var expense = await db.Expenses.FindAsync(id);
    if (expense == null) return Results.NotFound();

    db.Expenses.Remove(expense);
    await db.SaveChangesAsync();

    return Results.NoContent();
});

app.Run();

