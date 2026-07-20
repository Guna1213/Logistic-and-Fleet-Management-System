namespace FleetManagementAPI.DTOs.Tracking;

public class LiveTrackingDto
{
    public int VehicleId { get; set; }

    public string VehicleNo { get; set; } = string.Empty;

    public int DriverId { get; set; }

    public string DriverName { get; set; } = string.Empty;

    public double Latitude { get; set; }

    public double Longitude { get; set; }

    public double Speed { get; set; }

    public string Status { get; set; } = string.Empty;

    public string NextStop { get; set; } = string.Empty;
}