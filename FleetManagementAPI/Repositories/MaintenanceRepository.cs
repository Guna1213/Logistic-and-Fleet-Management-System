using FleetManagementAPI.Data;
using FleetManagementAPI.Interfaces;
using FleetManagementAPI.Models;
using Microsoft.EntityFrameworkCore;

namespace FleetManagementAPI.Repositories
{
    public class MaintenanceRepository : IMaintenanceRepository
    {
        private readonly AppDbContext _context;

        public MaintenanceRepository(AppDbContext context)
        {
            _context = context;
        }

        public async Task<IEnumerable<MaintenanceLog>> GetAllAsync()
        {
            return await _context.MaintenanceLogs
                .Include(m => m.Vehicle)
                .ToListAsync();
        }

        public async Task<MaintenanceLog?> GetByIdAsync(int id)
        {
            return await _context.MaintenanceLogs
                .Include(m => m.Vehicle)
                .FirstOrDefaultAsync(m => m.Id == id);
        }

        public async Task AddAsync(MaintenanceLog maintenance)
        {
            await _context.MaintenanceLogs.AddAsync(maintenance);
        }

        public Task UpdateAsync(MaintenanceLog maintenance)
        {
            _context.MaintenanceLogs.Update(maintenance);
            return Task.CompletedTask;
        }

        public Task DeleteAsync(MaintenanceLog maintenance)
        {
            _context.MaintenanceLogs.Remove(maintenance);
            return Task.CompletedTask;
        }

        public async Task SaveAsync()
        {
            await _context.SaveChangesAsync();
        }
    }
}