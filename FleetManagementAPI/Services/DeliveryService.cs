using FleetManagementAPI.DTOs.Delivery;
using FleetManagementAPI.Interfaces;
using FleetManagementAPI.Models;

namespace FleetManagementAPI.Services;

public class DeliveryService : IDeliveryService
{
    private readonly IDeliveryRepository _deliveryRepository;
    private readonly IDriverRepository _driverRepository;
    private readonly IVehicleRepository _vehicleRepository;

    public DeliveryService(
        IDeliveryRepository deliveryRepository,
        IDriverRepository driverRepository,
        IVehicleRepository vehicleRepository)
    {
        _deliveryRepository = deliveryRepository;
        _driverRepository = driverRepository;
        _vehicleRepository = vehicleRepository;
    }

    public async Task<IEnumerable<DeliveryDto>> GetAllAsync()
    {
        var deliveries = await _deliveryRepository.GetAllAsync();

        return deliveries.Select(d => new DeliveryDto
        {
            Id = d.Id,
            PickupAddress = d.PickupAddress,
            DropAddress = d.DropAddress,
            VehicleId = d.VehicleId,
            VehicleRegistrationNo = d.Vehicle?.RegistrationNo ?? "",
            DriverId = d.DriverId,
            DriverName = d.Driver?.User?.Name ?? "",
            Status = d.Status,
            ScheduledDate = d.ScheduledDate,
            DeliveredDate = d.DeliveredDate
        });
    }

    public async Task<DeliveryDto?> GetByIdAsync(int id)
    {
        var delivery = await _deliveryRepository.GetByIdAsync(id);

        if (delivery == null)
            return null;

        return new DeliveryDto
        {
            Id = delivery.Id,
            PickupAddress = delivery.PickupAddress,
            DropAddress = delivery.DropAddress,
            VehicleId = delivery.VehicleId,
            VehicleRegistrationNo = delivery.Vehicle?.RegistrationNo ?? "",
            DriverId = delivery.DriverId,
            DriverName = delivery.Driver?.User?.Name ?? "",
            Status = delivery.Status,
            ScheduledDate = delivery.ScheduledDate,
            DeliveredDate = delivery.DeliveredDate
        };
    }

    public async Task<DeliveryDto> CreateAsync(CreateDeliveryDto dto)
    {
        // Validate Driver
        var driver = await _driverRepository.GetByIdAsync(dto.DriverId);

        if (driver == null)
            throw new Exception("Driver not found.");

        // Validate Vehicle
        var vehicle = await _vehicleRepository.GetByIdAsync(dto.VehicleId);

        if (vehicle == null)
            throw new Exception("Vehicle not found.");

        // Ensure the driver is assigned to the selected vehicle
        if (driver.VehicleId != dto.VehicleId)
        {
            throw new Exception("Selected driver is not assigned to the selected vehicle.");
        }

        var delivery = new Delivery
        {
            PickupAddress = dto.PickupAddress,
            DropAddress = dto.DropAddress,
            VehicleId = dto.VehicleId,
            DriverId = dto.DriverId,
            Status = "Pending",
            ScheduledDate = dto.ScheduledDate
        };

        await _deliveryRepository.AddAsync(delivery);
        await _deliveryRepository.SaveAsync();

        return await GetByIdAsync(delivery.Id)
               ?? throw new Exception("Failed to create delivery.");
    }

    public async Task<bool> UpdateAsync(int id, UpdateDeliveryDto dto)
    {
        var delivery = await _deliveryRepository.GetByIdAsync(id);

        if (delivery == null)
            return false;

        delivery.PickupAddress = dto.PickupAddress;
        delivery.DropAddress = dto.DropAddress;
        delivery.VehicleId = dto.VehicleId;
        delivery.DriverId = dto.DriverId;
        delivery.Status = dto.Status;
        if (dto.Status == "Delivered")
        {
            delivery.DeliveredDate = DateTime.UtcNow;
        }
        delivery.ScheduledDate = dto.ScheduledDate;
        delivery.DeliveredDate = dto.DeliveredDate;

        await _deliveryRepository.UpdateAsync(delivery);
        await _deliveryRepository.SaveAsync();

        return true;
    }

    public async Task<bool> DeleteAsync(int id)
    {
        var delivery = await _deliveryRepository.GetByIdAsync(id);

        if (delivery == null)
            return false;

        await _deliveryRepository.DeleteAsync(delivery);
        await _deliveryRepository.SaveAsync();

        return true;
    }
}