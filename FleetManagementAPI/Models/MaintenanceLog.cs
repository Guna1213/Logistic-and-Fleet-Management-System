using System.ComponentModel.DataAnnotations;

namespace FleetManagementAPI.Models;

public class MaintenanceLog
{
    public int Id { get; set; }

    public int VehicleId { get; set; }

    [Required]
    [MaxLength(100)]
    public string ServiceType { get; set; } = string.Empty;

    public DateTime ServiceDate { get; set; }

    [Required]
    public string Description { get; set; } = string.Empty;

    public decimal Cost { get; set; }

    public DateTime NextDueDate { get; set; }

    [Required]
    [MaxLength(30)]
    public string Status { get; set; } = string.Empty;

    // Navigation Property
    public Vehicle? Vehicle { get; set; }
}