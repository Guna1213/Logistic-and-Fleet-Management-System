using FleetManagementAPI.Models;

namespace FleetManagementAPI.Interfaces;

public interface IDriverRepository
{
    Task<IEnumerable<Driver>> GetAllAsync();

    Task<Driver?> GetByIdAsync(int id);

    Task AddAsync(Driver driver);

    Task UpdateAsync(Driver driver);

    Task DeleteAsync(Driver driver);

    Task SaveAsync();
}