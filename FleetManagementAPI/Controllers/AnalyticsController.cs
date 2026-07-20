using FleetManagementAPI.Interfaces;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace FleetManagementAPI.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    [Authorize]
    public class AnalyticsController : ControllerBase
    {
        private readonly IAnalyticsService _service;

        public AnalyticsController(IAnalyticsService service)
        {
            _service = service;
        }

        // ===========================
        // Dashboard Summary
        // ===========================
        [HttpGet("dashboard")]
        public async Task<IActionResult> Dashboard()
        {
            var result = await _service.GetDashboardSummaryAsync();
            return Ok(result);
        }

        // ===========================
        // Vehicle Status
        // ===========================
        [HttpGet("vehicle-status")]
        public async Task<IActionResult> VehicleStatus()
        {
            return Ok(await _service.GetVehicleStatusAsync());
        }

        // ===========================
        // Delivery Status
        // ===========================
        [HttpGet("delivery-status")]
        public async Task<IActionResult> DeliveryStatus()
        {
            return Ok(await _service.GetDeliveryStatusAsync());
        }

        // ===========================
        // Monthly Maintenance Cost
        // ===========================
        [HttpGet("maintenance-cost")]
        public async Task<IActionResult> MaintenanceCost()
        {
            return Ok(await _service.GetMonthlyMaintenanceCostAsync());
        }

        // ===========================
        // Monthly Deliveries
        // ===========================
        [HttpGet("monthly-deliveries")]
        public async Task<IActionResult> MonthlyDeliveries()
        {
            return Ok(await _service.GetMonthlyDeliveriesAsync());
        }
    }
}