using FleetManagementAPI.DTOs.Maintenance;
using FleetManagementAPI.Interfaces;
using FleetManagementAPI.Models;

namespace FleetManagementAPI.Services;

public class MaintenanceService : IMaintenanceService
{
    private readonly IMaintenanceRepository _repository;

    public MaintenanceService(IMaintenanceRepository repository)
    {
        _repository = repository;
    }

    public async Task<IEnumerable<MaintenanceDto>> GetAllAsync()
    {
        var logs = await _repository.GetAllAsync();

        return logs.Select(m => new MaintenanceDto
        {
            Id = m.Id,
            VehicleId = m.VehicleId,
            VehicleRegistrationNo = m.Vehicle?.RegistrationNo ?? "",
            ServiceType = m.ServiceType,
            ServiceDate = m.ServiceDate,
            Description = m.Description,
            Cost = m.Cost,
            NextDueDate = m.NextDueDate,
            Status = m.Status
        });
    }

    public async Task<MaintenanceDto?> GetByIdAsync(int id)
    {
        var log = await _repository.GetByIdAsync(id);

        if (log == null)
            return null;

        return new MaintenanceDto
        {
            Id = log.Id,
            VehicleId = log.VehicleId,
            VehicleRegistrationNo = log.Vehicle?.RegistrationNo ?? "",
            ServiceType = log.ServiceType,
            ServiceDate = log.ServiceDate,
            Description = log.Description,
            Cost = log.Cost,
            NextDueDate = log.NextDueDate,
            Status = log.Status
        };
    }

    public async Task<MaintenanceDto> CreateAsync(CreateMaintenanceDto dto)
    {
        var log = new MaintenanceLog
        {
            VehicleId = dto.VehicleId,
            ServiceType = dto.ServiceType,
            ServiceDate = dto.ServiceDate,
            Description = dto.Description,
            Cost = dto.Cost,
            NextDueDate = dto.NextDueDate,
            Status = dto.Status
        };

        await _repository.AddAsync(log);
        await _repository.SaveAsync();

        log = await _repository.GetByIdAsync(log.Id);

        return new MaintenanceDto
        {
            Id = log!.Id,
            VehicleId = log.VehicleId,
            VehicleRegistrationNo = log.Vehicle?.RegistrationNo ?? "",
            ServiceType = log.ServiceType,
            ServiceDate = log.ServiceDate,
            Description = log.Description,
            Cost = log.Cost,
            NextDueDate = log.NextDueDate,
            Status = log.Status
        };
    }

    public async Task<bool> UpdateAsync(int id, UpdateMaintenanceDto dto)
    {
        var log = await _repository.GetByIdAsync(id);

        if (log == null)
            return false;

        log.VehicleId = dto.VehicleId;
        log.ServiceType = dto.ServiceType;
        log.ServiceDate = dto.ServiceDate;
        log.Description = dto.Description;
        log.Cost = dto.Cost;
        log.NextDueDate = dto.NextDueDate;
        log.Status = dto.Status;

        await _repository.UpdateAsync(log);
        await _repository.SaveAsync();

        return true;
    }

    public async Task<bool> DeleteAsync(int id)
    {
        var log = await _repository.GetByIdAsync(id);

        if (log == null)
            return false;

        await _repository.DeleteAsync(log);
        await _repository.SaveAsync();

        return true;
    }
}