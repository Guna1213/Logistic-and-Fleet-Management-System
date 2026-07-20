using FleetManagementAPI.Models;

namespace FleetManagementAPI.Interfaces
{
    public interface IMaintenanceRepository
    {
        Task<IEnumerable<MaintenanceLog>> GetAllAsync();

        Task<MaintenanceLog?> GetByIdAsync(int id);

        Task AddAsync(MaintenanceLog maintenance);

        Task UpdateAsync(MaintenanceLog maintenance);

        Task DeleteAsync(MaintenanceLog maintenance);

        Task SaveAsync();
    }
}