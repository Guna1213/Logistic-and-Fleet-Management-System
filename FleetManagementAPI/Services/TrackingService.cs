using FleetManagementAPI.Data;
using FleetManagementAPI.DTOs.Tracking;
using FleetManagementAPI.Interfaces;
using Microsoft.EntityFrameworkCore;

namespace FleetManagementAPI.Services;

public class TrackingService : ITrackingService
{
    private readonly AppDbContext _context;
    private readonly IGeocodingService _geocodingService;

    public TrackingService(
        AppDbContext context,
        IGeocodingService geocodingService)
    {
        _context = context;
        _geocodingService = geocodingService;
    }

    public async Task<List<LiveTrackingDto>> GetLiveTrackingAsync()
    {
        var deliveries = await _context.Deliveries
            .Include(d => d.Vehicle)
            .Include(d => d.Driver)
                .ThenInclude(d => d.User)
            .Where(d => d.Status == "Pending")
            .ToListAsync();

        var tracking = new List<LiveTrackingDto>();

        var random = new Random();

        foreach (var delivery in deliveries)
        {
            var pickup = await _geocodingService.GetCoordinatesAsync(
                delivery.PickupAddress);

            if (pickup == null)
                continue;

            tracking.Add(new LiveTrackingDto
            {
                VehicleId = delivery.VehicleId,
                VehicleNo = delivery.Vehicle?.RegistrationNo ?? "",

                DriverId = delivery.DriverId,
                DriverName = delivery.Driver?.User?.Name ?? "",

                Latitude = pickup.Latitude,
                Longitude = pickup.Longitude,

                Speed = random.Next(35, 70),

                Status = "Moving",

                NextStop = delivery.DropAddress
            });
        }

        return tracking;
    }
}