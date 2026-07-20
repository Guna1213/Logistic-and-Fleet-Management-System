using FleetManagementAPI.Interfaces;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace FleetManagementAPI.Controllers;

[Route("api/[controller]")]
[ApiController]
[Authorize]
public class TrackingController : ControllerBase
{
    private readonly ITrackingService _trackingService;

    public TrackingController(
        ITrackingService trackingService)
    {
        _trackingService = trackingService;
    }

    [HttpGet("live")]
    public async Task<IActionResult> Live()
    {
        var result = await _trackingService.GetLiveTrackingAsync();

        return Ok(result);
    }
}