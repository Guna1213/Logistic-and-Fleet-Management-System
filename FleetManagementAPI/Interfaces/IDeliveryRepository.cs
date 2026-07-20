using FleetManagementAPI.Models;

namespace FleetManagementAPI.Interfaces;

public interface IDeliveryRepository
{
    Task<IEnumerable<Delivery>> GetAllAsync();

    Task<Delivery?> GetByIdAsync(int id);

    Task AddAsync(Delivery delivery);

    Task UpdateAsync(Delivery delivery);

    Task DeleteAsync(Delivery delivery);

    Task SaveAsync();
}