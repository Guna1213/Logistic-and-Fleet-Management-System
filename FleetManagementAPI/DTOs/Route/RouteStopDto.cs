namespace FleetManagementAPI.DTOs.Route;

public class RouteStopDto
{
    public int Id { get; set; }

    public string Name { get; set; } = string.Empty;

    public double X { get; set; }

    public double Y { get; set; }

    // NEW
    public int DeliveryId { get; set; }

    // NEW
    public bool IsPickup { get; set; }
}