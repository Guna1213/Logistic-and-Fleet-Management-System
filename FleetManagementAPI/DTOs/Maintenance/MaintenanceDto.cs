namespace FleetManagementAPI.DTOs.Maintenance;

public class MaintenanceDto
{
    public int Id { get; set; }

    public int VehicleId { get; set; }

    public string VehicleRegistrationNo { get; set; } = string.Empty;

    public string ServiceType { get; set; } = string.Empty;

    public DateTime ServiceDate { get; set; }

    public string Description { get; set; } = string.Empty;

    public decimal Cost { get; set; }

    public DateTime NextDueDate { get; set; }

    public string Status { get; set; } = string.Empty;
}