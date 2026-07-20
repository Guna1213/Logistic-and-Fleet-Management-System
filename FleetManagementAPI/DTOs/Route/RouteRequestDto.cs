namespace FleetManagementAPI.DTOs.Route;

public class RouteRequestDto
{
    public List<RouteStopDto> Stops { get; set; } = new();
}