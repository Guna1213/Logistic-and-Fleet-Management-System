using FleetManagementAPI.Data;
using FleetManagementAPI.DTOs.Chat;
using FleetManagementAPI.Interfaces;
using FleetManagementAPI.Models;
using Microsoft.EntityFrameworkCore;

namespace FleetManagementAPI.Services;

public class ChatService : IChatService
{
    private readonly AppDbContext _context;
    private readonly IChatIntentService _intentService;

    public ChatService(
        AppDbContext context,
        IChatIntentService intentService)
    {
        _context = context;
        _intentService = intentService;
    }

    public async Task<ChatResponseDto> AskAsync(ChatRequestDto request)
    {
        var intent =
            _intentService.DetectIntent(request.Message);

        string reply;

        switch (intent)
        {
            case ChatIntent.OperationalCost:

                reply =
            """
💰 Operational Cost Reduction

1. Optimize delivery routes.

2. Schedule preventive maintenance.

3. Reduce idle engine time.

4. Monitor fuel usage.

5. Improve driver performance.

6. Increase vehicle utilization.

Expected cost reduction: 15% - 25%.
""";

                break;
            case ChatIntent.RouteOptimization:

                reply =
            """
🛣 Route Optimization

• AI selects the shortest route.

• Avoids traffic congestion.

• Reduces fuel consumption.

• Improves delivery time.

Estimated ETA improvement: 20-30 minutes.
""";

                break;
            case ChatIntent.FuelRecommendation:

                reply =
            """
⛽ Fuel Saving Recommendations

• Use optimized routes.

• Avoid unnecessary idling.

• Maintain correct tyre pressure.

• Schedule vehicle maintenance regularly.

• Reduce overloading.

Estimated fuel savings: 10% - 20%.
""";

                break;
            case ChatIntent.VehicleCount:

                var vehicleCount =
                    await _context.Vehicles.CountAsync();

                reply =
                    $"There are {vehicleCount} vehicles in the fleet.";

                break;

            case ChatIntent.DriverCount:

                var driverCount =
                    await _context.Drivers.CountAsync();

                reply =
                    $"There are {driverCount} drivers available.";

                break;

            case ChatIntent.PendingDeliveries:

                var pending =
                    await _context.Deliveries
                        .CountAsync(x => x.Status == "Pending");

                reply =
                    $"There are {pending} pending deliveries.";

                break;

            case ChatIntent.CompletedDeliveries:

                var completed =
                    await _context.Deliveries
                        .CountAsync(x => x.Status == "Completed");

                reply =
                    $"There are {completed} completed deliveries.";

                break;

            case ChatIntent.MaintenanceVehicles:

                var maintenance =
                    await _context.MaintenanceLogs.CountAsync();

                reply =
                    $"{maintenance} vehicles currently have maintenance records.";

                break;

            case ChatIntent.DashboardSummary:

                var vehicles =
                    await _context.Vehicles.CountAsync();

                var drivers =
                    await _context.Drivers.CountAsync();

                var deliveries =
                    await _context.Deliveries.CountAsync();

                reply =
$"""
Fleet Summary

Vehicles : {vehicles}

Drivers : {drivers}

Deliveries : {deliveries}

System running normally.
""";

                break;

            default:

                reply =
                    "Sorry, I didn't understand your question.";

                break;
        }

        return new ChatResponseDto
        {
            Reply = reply
        };
    }
}