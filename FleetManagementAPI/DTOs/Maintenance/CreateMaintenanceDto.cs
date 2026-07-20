using System.ComponentModel.DataAnnotations;

namespace FleetManagementAPI.DTOs.Maintenance;

public class CreateMaintenanceDto
{
    [Required]
    public int VehicleId { get; set; }

    [Required]
    public string ServiceType { get; set; } = string.Empty;

    [Required]
    public DateTime ServiceDate { get; set; }

    [Required]
    public string Description { get; set; } = string.Empty;

    [Required]
    public decimal Cost { get; set; }

    [Required]
    public DateTime NextDueDate { get; set; }

    [Required]
    public string Status { get; set; } = string.Empty;
}