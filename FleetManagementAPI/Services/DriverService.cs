using FleetManagementAPI.DTOs.Driver;
using FleetManagementAPI.Interfaces;
using FleetManagementAPI.Models;

namespace FleetManagementAPI.Services;

public class DriverService : IDriverService
{
    private readonly IDriverRepository _driverRepository;

    public DriverService(IDriverRepository driverRepository)
    {
        _driverRepository = driverRepository;
    }

    public async Task<IEnumerable<DriverDto>> GetAllAsync()
    {
        var drivers = await _driverRepository.GetAllAsync();

        foreach (var d in drivers)
        {
            Console.WriteLine("--------------------------------");
            Console.WriteLine($"Driver Id : {d.Id}");
            Console.WriteLine($"User Id   : {d.UserId}");
            Console.WriteLine($"User Name : {d.User?.Name}");
        }

        return drivers.Select(d => new DriverDto
        {
            Id = d.Id,
            UserId = d.UserId,
            UserName = d.User?.Name ?? "",
            LicenseNo = d.LicenseNo,
            Phone = d.Phone,
            VehicleId = d.VehicleId
        });
    }

    public async Task<DriverDto?> GetByIdAsync(int id)
    {
        var driver = await _driverRepository.GetByIdAsync(id);

        if (driver == null)
            return null;

        return new DriverDto
        {
            Id = driver.Id,
            UserId = driver.UserId,
            UserName = driver.User?.Name ?? string.Empty,
            LicenseNo = driver.LicenseNo,
            Phone = driver.Phone,
            VehicleId = driver.VehicleId
        };
    }

    public async Task<DriverDto> CreateAsync(CreateDriverDto dto)
    {
        var driver = new Driver
        {
            UserId = dto.UserId,
            LicenseNo = dto.LicenseNo,
            Phone = dto.Phone,
            VehicleId = dto.VehicleId
        };

        await _driverRepository.AddAsync(driver);
        await _driverRepository.SaveAsync();

        driver = await _driverRepository.GetByIdAsync(driver.Id);

        return new DriverDto
        {
            Id = driver!.Id,
            UserId = driver.UserId,
            UserName = driver.User?.Name ?? string.Empty,
            LicenseNo = driver.LicenseNo,
            Phone = driver.Phone,
            VehicleId = driver.VehicleId
        };
    }

    public async Task<bool> UpdateAsync(int id, UpdateDriverDto dto)
    {
        var driver = await _driverRepository.GetByIdAsync(id);

        if (driver == null)
            return false;

        driver.LicenseNo = dto.LicenseNo;
        driver.Phone = dto.Phone;
        driver.VehicleId = dto.VehicleId;

        await _driverRepository.UpdateAsync(driver);
        await _driverRepository.SaveAsync();

        return true;
    }

    public async Task<bool> DeleteAsync(int id)
    {
        var driver = await _driverRepository.GetByIdAsync(id);

        if (driver == null)
            return false;

        await _driverRepository.DeleteAsync(driver);
        await _driverRepository.SaveAsync();

        return true;
    }
}