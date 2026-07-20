using FleetManagementAPI.DTOs.Route;

namespace FleetManagementAPI.Interfaces;

public interface IRouteService
{
    Task<RouteResponseDto?> OptimizeRouteAsync(RouteRequestDto request);

    Task<List<VehicleRouteResponseDto>> OptimizePendingDeliveriesAsync();
}