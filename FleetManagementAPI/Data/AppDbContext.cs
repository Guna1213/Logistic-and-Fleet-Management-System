using FleetManagementAPI.Models;
using Microsoft.EntityFrameworkCore;

namespace FleetManagementAPI.Data
{
    public class AppDbContext : DbContext
    {
        public AppDbContext(DbContextOptions<AppDbContext> options)
            : base(options)
        {
        }

        public DbSet<User> Users { get; set; }

        public DbSet<Vehicle> Vehicles { get; set; }

        public DbSet<Driver> Drivers { get; set; }

        public DbSet<Delivery> Deliveries { get; set; }

        public DbSet<RouteStop> RouteStops { get; set; }

        public DbSet<MaintenanceLog> MaintenanceLogs { get; set; }

        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            base.OnModelCreating(modelBuilder);

            // User -> Driver (One-to-One)
            modelBuilder.Entity<User>()
                .HasOne(u => u.Driver)
                .WithOne(d => d.User)
                .HasForeignKey<Driver>(d => d.UserId);

            // Vehicle -> Driver (One-to-Many)
            modelBuilder.Entity<Vehicle>()
                .HasMany(v => v.Drivers)
                .WithOne(d => d.Vehicle)
                .HasForeignKey(d => d.VehicleId)
                .OnDelete(DeleteBehavior.SetNull);

            // Vehicle -> Delivery (One-to-Many)
            modelBuilder.Entity<Vehicle>()
                .HasMany(v => v.Deliveries)
                .WithOne(d => d.Vehicle)
                .HasForeignKey(d => d.VehicleId)
                .OnDelete(DeleteBehavior.Restrict);

            // Driver -> Delivery (One-to-Many)
            modelBuilder.Entity<Driver>()
                .HasMany(d => d.Deliveries)
                .WithOne(del => del.Driver)
                .HasForeignKey(del => del.DriverId)
                .OnDelete(DeleteBehavior.Restrict);

            // Vehicle -> MaintenanceLog (One-to-Many)
            modelBuilder.Entity<Vehicle>()
                .HasMany(v => v.MaintenanceLogs)
                .WithOne(m => m.Vehicle)
                .HasForeignKey(m => m.VehicleId)
                .OnDelete(DeleteBehavior.Cascade);
        }
    }
}