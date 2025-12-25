using Microsoft.EntityFrameworkCore;
using TaskProject.Models;

namespace TaskProject.Context
{
    public class TaskDbContext : DbContext
    {
        public TaskDbContext(DbContextOptions<TaskDbContext> options)
            : base(options) { }

        public DbSet<Product> Products { get; set; }
    }
}
