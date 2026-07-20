using FleetManagementAPI.DTOs.Driver;

namespace FleetManagementAPI.Interfaces;

public interface IDriverService
{
    Task<IEnumerable<DriverDto>> GetAllAsync();

    Task<DriverDto?> GetByIdAsync(int id);

    Task<DriverDto> CreateAsync(CreateDriverDto dto);

    Task<bool> UpdateAsync(int id, UpdateDriverDto dto);

    Task<bool> DeleteAsync(int id);
}