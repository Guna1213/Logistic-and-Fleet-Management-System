namespace FleetManagementAPI.DTOs.Driver;

public class DriverDto
{
    public int Id { get; set; }

    public int UserId { get; set; }

    public string UserName { get; set; } = string.Empty;

    public string LicenseNo { get; set; } = string.Empty;

    public string Phone { get; set; } = string.Empty;

    public int? VehicleId { get; set; }
}