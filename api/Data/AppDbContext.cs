using api.Entities;
using Microsoft.EntityFrameworkCore;

namespace api.Data;

public class AppDbContext : DbContext
{
    public AppDbContext(DbContextOptions<AppDbContext> options) : base(options)
    {
    }
    // DbSet EF Coreが提供するジェネリック型
    // TodosはTodoエンティティの集合を表すDbSetである
    // このDbSetを通じて、Todoプロパティを定義することで、取得と書き込みができる操作を可能にする
    public DbSet<Todo> Todos { get; set; }
}
