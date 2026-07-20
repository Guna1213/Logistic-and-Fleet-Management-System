namespace FleetManagementAPI.Models;

public class RouteStop
{
    public int Id { get; set; }

    public int DeliveryId { get; set; }

    public int SequenceNo { get; set; }

    public double Latitude { get; set; }

    public double Longitude { get; set; }

    public DateTime ETA { get; set; }
}