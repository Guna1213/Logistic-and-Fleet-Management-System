using BCrypt.Net;
using FleetManagementAPI.Data;
using FleetManagementAPI.Models;
using Microsoft.EntityFrameworkCore;

namespace FleetManagementAPI.Seed;

public static class DbInitializer
{
    public static async Task SeedAdminAsync(AppDbContext context)
    {
        await context.Database.MigrateAsync();

        var admin = await context.Users
            .FirstOrDefaultAsync(x => x.Email == "gunadhanabal2006@gmail.com");

        if (admin == null)
        {
            context.Users.Add(new User
            {
                Name = "Guna",
                Email = "gunadhanabal2006@gmail.com",
                PasswordHash = BCrypt.Net.BCrypt.HashPassword("Guna@2006"),
                Role = "Admin",
                CreatedAt = DateTime.UtcNow
            });

            await context.SaveChangesAsync();
        }
    }
}