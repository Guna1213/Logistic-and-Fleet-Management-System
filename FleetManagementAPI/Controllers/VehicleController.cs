using FleetManagementAPI.DTOs.Vehicle;
using FleetManagementAPI.Interfaces;
using Microsoft.AspNetCore.Mvc;

namespace FleetManagementAPI.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class VehicleController : ControllerBase
    {
        private readonly IVehicleService _vehicleService;

        public VehicleController(IVehicleService vehicleService)
        {
            _vehicleService = vehicleService;
        }

        // GET: api/vehicle
        [HttpGet]
        public async Task<IActionResult> GetAll()
        {
            var vehicles = await _vehicleService.GetAllAsync();

            return Ok(new
            {
                Success = true,
                Message = "Vehicles retrieved successfully.",
                Count = vehicles.Count(),
                Data = vehicles
            });
        }

        // GET: api/vehicle/1
        [HttpGet("{id}")]
        public async Task<IActionResult> GetById(int id)
        {
            var vehicle = await _vehicleService.GetByIdAsync(id);

            if (vehicle == null)
            {
                return NotFound(new
                {
                    Success = false,
                    Message = $"Vehicle with ID {id} not found."
                });
            }

            return Ok(new
            {
                Success = true,
                Message = "Vehicle retrieved successfully.",
                Data = vehicle
            });
        }

        // POST: api/vehicle
        [HttpPost]
        public async Task<IActionResult> Create([FromBody] CreateVehicleDto dto)
        {
            if (!ModelState.IsValid)
            {
                return BadRequest(new
                {
                    Success = false,
                    Message = "Invalid vehicle data.",
                    Errors = ModelState
                });
            }

            var vehicle = await _vehicleService.CreateAsync(dto);

            return Ok(new
            {
                Success = true,
                Message = "Vehicle created successfully.",
                Data = vehicle
            });
        }

        // PUT: api/vehicle/1
        [HttpPut("{id}")]
        public async Task<IActionResult> Update(int id, [FromBody] UpdateVehicleDto dto)
        {
            if (!ModelState.IsValid)
            {
                return BadRequest(new
                {
                    Success = false,
                    Message = "Invalid vehicle data.",
                    Errors = ModelState
                });
            }

            var updated = await _vehicleService.UpdateAsync(id, dto);

            if (!updated)
            {
                return NotFound(new
                {
                    Success = false,
                    Message = $"Vehicle with ID {id} not found."
                });
            }

            return Ok(new
            {
                Success = true,
                Message = "Vehicle updated successfully."
            });
        }

        // DELETE: api/vehicle/1
        [HttpDelete("{id}")]
        public async Task<IActionResult> Delete(int id)
        {
            var deleted = await _vehicleService.DeleteAsync(id);

            if (!deleted)
            {
                return NotFound(new
                {
                    Success = false,
                    Message = $"Vehicle with ID {id} not found."
                });
            }

            return Ok(new
            {
                Success = true,
                Message = "Vehicle deleted successfully."
            });
        }
    }
}