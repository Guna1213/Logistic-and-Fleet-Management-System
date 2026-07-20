namespace FleetManagementAPI.DTOs.Route;

public class RouteResponseDto
{
    public List<RouteStopDto> OptimizedRoute { get; set; } = new();

    public double TotalDistance { get; set; }

    public string EstimatedTime { get; set; } = string.Empty;

    public List<List<double>> RoadCoordinates { get; set; } = new();
}