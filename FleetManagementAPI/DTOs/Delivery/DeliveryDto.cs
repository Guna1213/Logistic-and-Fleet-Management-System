namespace FleetManagementAPI.DTOs.Delivery;

public class DeliveryDto
{
    public int Id { get; set; }

    public string PickupAddress { get; set; } = string.Empty;

    public string DropAddress { get; set; } = string.Empty;

    public int VehicleId { get; set; }

    public string VehicleRegistrationNo { get; set; } = string.Empty;

    public int DriverId { get; set; }

    public string DriverName { get; set; } = string.Empty;

    public string Status { get; set; } = string.Empty;

    public DateTime ScheduledDate { get; set; }

    public DateTime? DeliveredDate { get; set; }
}