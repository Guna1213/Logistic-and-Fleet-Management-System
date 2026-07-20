using System.ComponentModel.DataAnnotations;

namespace FleetManagementAPI.DTOs.Delivery;

public class UpdateDeliveryDto
{
    [Required]
    public string PickupAddress { get; set; } = string.Empty;

    [Required]
    public string DropAddress { get; set; } = string.Empty;

    [Required]
    public int VehicleId { get; set; }

    [Required]
    public int DriverId { get; set; }

    [Required]
    public string Status { get; set; } = string.Empty;

    [Required]
    public DateTime ScheduledDate { get; set; }

    public DateTime? DeliveredDate { get; set; }
}