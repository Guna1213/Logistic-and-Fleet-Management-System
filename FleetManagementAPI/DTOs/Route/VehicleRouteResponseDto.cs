namespace FleetManagementAPI.DTOs.Route;

public class VehicleRouteResponseDto
{
    public int VehicleId { get; set; }

    public string VehicleNo { get; set; } = string.Empty;

    public int DriverId { get; set; }

    public string DriverName { get; set; } = string.Empty;

    public RouteResponseDto? Route { get; set; }
    public FuelRecommendationDto FuelRecommendation { get; set; }
    = new();
    public AIRecommendationDto AIRecommendation { get; set; }
    = new();

}