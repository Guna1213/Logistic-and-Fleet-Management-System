using System.ComponentModel.DataAnnotations;

namespace FleetManagementAPI.Models;

public class Delivery
{
    public int Id { get; set; }

    [Required]
    public string PickupAddress { get; set; } = string.Empty;

    [Required]
    public string DropAddress { get; set; } = string.Empty;

    public int VehicleId { get; set; }

    public int DriverId { get; set; }

    [Required]
    public string Status { get; set; } = "Pending";

    public DateTime ScheduledDate { get; set; }

    public DateTime? DeliveredDate { get; set; }

    // Navigation Properties
    public Vehicle? Vehicle { get; set; }

    public Driver? Driver { get; set; }
}