using FleetManagementAPI.DTOs.Vehicle;
using FleetManagementAPI.Interfaces;
using FleetManagementAPI.Models;

namespace FleetManagementAPI.Services
{
    public class VehicleService : IVehicleService
    {
        private readonly IVehicleRepository _vehicleRepository;

        public VehicleService(IVehicleRepository vehicleRepository)
        {
            _vehicleRepository = vehicleRepository;
        }

        public async Task<IEnumerable<VehicleDto>> GetAllAsync()
        {
            var vehicles = await _vehicleRepository.GetAllAsync();

            return vehicles.Select(v => new VehicleDto
            {
                Id = v.Id,
                RegistrationNo = v.RegistrationNo,
                VehicleType = v.VehicleType,
                Status = v.Status,
                FuelType = v.FuelType,
                Mileage = v.Mileage,
                LastServiceDate = v.LastServiceDate
            });
        }

        public async Task<VehicleDto?> GetByIdAsync(int id)
        {
            var vehicle = await _vehicleRepository.GetByIdAsync(id);

            if (vehicle == null)
                return null;

            return new VehicleDto
            {
                Id = vehicle.Id,
                RegistrationNo = vehicle.RegistrationNo,
                VehicleType = vehicle.VehicleType,
                Status = vehicle.Status,
                FuelType = vehicle.FuelType,
                Mileage = vehicle.Mileage,
                LastServiceDate = vehicle.LastServiceDate
            };
        }

        public async Task<VehicleDto> CreateAsync(CreateVehicleDto dto)
        {
            var vehicle = new Vehicle
            {
                RegistrationNo = dto.RegistrationNo,
                VehicleType = dto.VehicleType,
                Status = "Active",      // Default status
                FuelType = dto.FuelType,
                Mileage = dto.Mileage,
                LastServiceDate = dto.LastServiceDate
            };

            var createdVehicle = await _vehicleRepository.AddAsync(vehicle);

            return new VehicleDto
            {
                Id = createdVehicle.Id,
                RegistrationNo = createdVehicle.RegistrationNo,
                VehicleType = createdVehicle.VehicleType,
                Status = createdVehicle.Status,
                FuelType = createdVehicle.FuelType,
                Mileage = createdVehicle.Mileage,
                LastServiceDate = createdVehicle.LastServiceDate
            };
        }

        public async Task<bool> UpdateAsync(int id, UpdateVehicleDto dto)
        {
            var vehicle = await _vehicleRepository.GetByIdAsync(id);

            if (vehicle == null)
                return false;

            vehicle.RegistrationNo = dto.RegistrationNo;
            vehicle.VehicleType = dto.VehicleType;
            vehicle.Status = dto.Status;
            vehicle.FuelType = dto.FuelType;
            vehicle.Mileage = dto.Mileage;
            vehicle.LastServiceDate = dto.LastServiceDate;

            await _vehicleRepository.UpdateAsync(vehicle);

            return true;
        }

        public async Task<bool> DeleteAsync(int id)
        {
            var vehicle = await _vehicleRepository.GetByIdAsync(id);

            if (vehicle == null)
                return false;

            await _vehicleRepository.DeleteAsync(vehicle);

            return true;
        }
    }
}