using FleetManagementAPI.Data;
using FleetManagementAPI.Interfaces;
using FleetManagementAPI.Models;
using Microsoft.EntityFrameworkCore;

namespace FleetManagementAPI.Repositories;

public class DeliveryRepository : IDeliveryRepository
{
    private readonly AppDbContext _context;

    public DeliveryRepository(AppDbContext context)
    {
        _context = context;
    }

    // Get all deliveries
    public async Task<IEnumerable<Delivery>> GetAllAsync()
    {
        return await _context.Deliveries
            .Include(d => d.Driver)
                .ThenInclude(dr => dr.User)
            .Include(d => d.Vehicle)
            .ToListAsync();
    }

    // Get delivery by Id
    public async Task<Delivery?> GetByIdAsync(int id)
    {
        return await _context.Deliveries
            .Include(d => d.Driver)
                .ThenInclude(dr => dr.User)
            .Include(d => d.Vehicle)
            .FirstOrDefaultAsync(d => d.Id == id);
    }

    // Add delivery
    public async Task AddAsync(Delivery delivery)
    {
        await _context.Deliveries.AddAsync(delivery);
    }

    // Update delivery
    public Task UpdateAsync(Delivery delivery)
    {
        _context.Deliveries.Update(delivery);
        return Task.CompletedTask;
    }

    // Delete delivery
    public Task DeleteAsync(Delivery delivery)
    {
        _context.Deliveries.Remove(delivery);
        return Task.CompletedTask;
    }

    // Save changes
    public async Task SaveAsync()
    {
        await _context.SaveChangesAsync();
    }
}