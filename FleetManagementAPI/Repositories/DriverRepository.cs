using FleetManagementAPI.Data;
using FleetManagementAPI.Interfaces;
using FleetManagementAPI.Models;
using Microsoft.EntityFrameworkCore;

namespace FleetManagementAPI.Repositories;

public class DriverRepository : IDriverRepository
{
    private readonly AppDbContext _context;

    public DriverRepository(AppDbContext context)
    {
        _context = context;
    }

    public async Task<IEnumerable<Driver>> GetAllAsync()
    {
        return await _context.Drivers
            .Include(d => d.User)
            .Include(d => d.Vehicle)
            .OrderBy(d => d.UserId)
            .ToListAsync();
    }

    public async Task<Driver?> GetByIdAsync(int id)
    {
        return await _context.Drivers
            .Include(d => d.User)
            .Include(d => d.Vehicle)
            .FirstOrDefaultAsync(d => d.Id == id);
    }

    public async Task AddAsync(Driver driver)
    {
        await _context.Drivers.AddAsync(driver);
    }

    public Task UpdateAsync(Driver driver)
    {
        _context.Drivers.Update(driver);
        return Task.CompletedTask;
    }

    public Task DeleteAsync(Driver driver)
    {
        _context.Drivers.Remove(driver);
        return Task.CompletedTask;
    }

    public async Task SaveAsync()
    {
        await _context.SaveChangesAsync();
    }
}