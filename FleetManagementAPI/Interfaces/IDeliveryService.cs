using FleetManagementAPI.DTOs.Delivery;

namespace FleetManagementAPI.Interfaces;

public interface IDeliveryService
{
    Task<IEnumerable<DeliveryDto>> GetAllAsync();

    Task<DeliveryDto?> GetByIdAsync(int id);

    Task<DeliveryDto> CreateAsync(CreateDeliveryDto dto);

    Task<bool> UpdateAsync(int id, UpdateDeliveryDto dto);

    Task<bool> DeleteAsync(int id);
}