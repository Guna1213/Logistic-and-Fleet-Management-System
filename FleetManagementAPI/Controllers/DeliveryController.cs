using FleetManagementAPI.DTOs.Delivery;
using FleetManagementAPI.Interfaces;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace FleetManagementAPI.Controllers;

[Route("api/[controller]")]
[ApiController]
[Authorize]
public class DeliveryController : ControllerBase
{
    private readonly IDeliveryService _deliveryService;

    public DeliveryController(IDeliveryService deliveryService)
    {
        _deliveryService = deliveryService;
    }

    // GET: api/Delivery
    [HttpGet]
    [Authorize(Roles = "Admin,Dispatcher,Driver")]
    public async Task<IActionResult> GetAllDeliveries()
    {
        var deliveries = await _deliveryService.GetAllAsync();
        return Ok(deliveries);
    }

    // GET: api/Delivery/5
    [HttpGet("{id}")]
    [Authorize(Roles = "Admin,Dispatcher,Driver")]
    public async Task<IActionResult> GetDeliveryById(int id)
    {
        var delivery = await _deliveryService.GetByIdAsync(id);

        if (delivery == null)
            return NotFound(new
            {
                message = "Delivery not found."
            });

        return Ok(delivery);
    }

    // POST: api/Delivery
    [HttpPost]
    [Authorize(Roles = "Admin,Dispatcher")]
    public async Task<IActionResult> CreateDelivery(CreateDeliveryDto dto)
    {
        try
        {
            var delivery = await _deliveryService.CreateAsync(dto);

            return CreatedAtAction(
                nameof(GetDeliveryById),
                new { id = delivery.Id },
                delivery);
        }
        catch (Exception ex)
        {
            return BadRequest(new
            {
                message = ex.Message
            });
        }
    }

    // PUT: api/Delivery/5
    [HttpPut("{id}")]
    [Authorize(Roles = "Admin,Dispatcher")]
    public async Task<IActionResult> UpdateDelivery(int id, UpdateDeliveryDto dto)
    {
        var updated = await _deliveryService.UpdateAsync(id, dto);

        if (!updated)
        {
            return NotFound(new
            {
                message = "Delivery not found."
            });
        }

        return Ok(new
        {
            message = "Delivery updated successfully."
        });
    }

    // DELETE: api/Delivery/5
    [HttpDelete("{id}")]
    [Authorize(Roles = "Admin")]
    public async Task<IActionResult> DeleteDelivery(int id)
    {
        var deleted = await _deliveryService.DeleteAsync(id);

        if (!deleted)
        {
            return NotFound(new
            {
                message = "Delivery not found."
            });
        }

        return Ok(new
        {
            message = "Delivery deleted successfully."
        });
    }
}