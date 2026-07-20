using FleetManagementAPI.DTOs.Route;
using FleetManagementAPI.Interfaces;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace FleetManagementAPI.Controllers;

[Route("api/[controller]")]
[ApiController]
[Authorize]
public class RouteController : ControllerBase
{
    private readonly IRouteService _routeService;

    public RouteController(IRouteService routeService)
    {
        _routeService = routeService;
    }

    [HttpPost("optimize")]
    public async Task<IActionResult> Optimize(RouteRequestDto request)
    {
        var result = await _routeService.OptimizeRouteAsync(request);

        if (result == null)
        {
            return BadRequest(new
            {
                message = "Unable to optimize route."
            });
        }

        return Ok(result);
    }
    [HttpGet("optimize-pending")]
    public async Task<IActionResult> OptimizePending()
    {
        var result = await _routeService.OptimizePendingDeliveriesAsync();

        if (result == null || !result.Any())
        {
            return NotFound(new
            {
                message = "No pending deliveries found."
            });
        }

        return Ok(result);
    }
}