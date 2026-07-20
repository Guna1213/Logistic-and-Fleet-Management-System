using FleetManagementAPI.DTOs.Driver;
using FleetManagementAPI.Interfaces;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace FleetManagementAPI.Controllers;

[Route("api/[controller]")]
[ApiController]
[Authorize]
public class DriverController : ControllerBase
{
    private readonly IDriverService _driverService;

    public DriverController(IDriverService driverService)
    {
        _driverService = driverService;
    }

    // GET: api/driver
    [HttpGet]
    [Authorize(Roles = "Admin,Dispatcher")]
    public async Task<IActionResult> GetAllDrivers()
    {
        var drivers = await _driverService.GetAllAsync();

        return Ok(new
        {
            success = true,
            message = "Drivers retrieved successfully.",
            count = drivers.Count(),
            data = drivers
        });
    }

    // GET: api/driver/5
    [HttpGet("{id}")]
    [Authorize(Roles = "Admin,Dispatcher")]
    public async Task<IActionResult> GetDriverById(int id)
    {
        var driver = await _driverService.GetByIdAsync(id);

        if (driver == null)
        {
            return NotFound(new
            {
                success = false,
                message = "Driver not found."
            });
        }

        return Ok(new
        {
            success = true,
            message = "Driver retrieved successfully.",
            data = driver
        });
    }

    // POST: api/driver
    [HttpPost]
    [Authorize(Roles = "Admin")]
    public async Task<IActionResult> CreateDriver(CreateDriverDto dto)
    {
        var driver = await _driverService.CreateAsync(dto);

        return Ok(new
        {
            success = true,
            message = "Driver created successfully.",
            data = driver
        });
    }

    // PUT: api/driver/5
    [HttpPut("{id}")]
    [Authorize(Roles = "Admin")]
    public async Task<IActionResult> UpdateDriver(int id, UpdateDriverDto dto)
    {
        var updated = await _driverService.UpdateAsync(id, dto);

        if (!updated)
        {
            return NotFound(new
            {
                success = false,
                message = "Driver not found."
            });
        }

        return Ok(new
        {
            success = true,
            message = "Driver updated successfully."
        });
    }

    // DELETE: api/driver/5
    [HttpDelete("{id}")]
    [Authorize(Roles = "Admin")]
    public async Task<IActionResult> DeleteDriver(int id)
    {
        var deleted = await _driverService.DeleteAsync(id);

        if (!deleted)
        {
            return NotFound(new
            {
                success = false,
                message = "Driver not found."
            });
        }

        return Ok(new
        {
            success = true,
            message = "Driver deleted successfully."
        });
    }
}