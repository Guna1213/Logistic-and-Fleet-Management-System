using FleetManagementAPI.DTOs.Maintenance;

namespace FleetManagementAPI.Interfaces
{
    public interface IMaintenanceService
    {
        Task<IEnumerable<MaintenanceDto>> GetAllAsync();

        Task<MaintenanceDto?> GetByIdAsync(int id);

        Task<MaintenanceDto> CreateAsync(CreateMaintenanceDto dto);

        Task<bool> UpdateAsync(int id, UpdateMaintenanceDto dto);

        Task<bool> DeleteAsync(int id);
    }
}