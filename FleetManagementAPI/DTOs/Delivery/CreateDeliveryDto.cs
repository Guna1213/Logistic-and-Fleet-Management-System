using System.ComponentModel.DataAnnotations;

namespace FleetManagementAPI.DTOs.Delivery;

public class CreateDeliveryDto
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
    public DateTime ScheduledDate { get; set; }
}