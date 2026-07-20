using System.ComponentModel.DataAnnotations;

namespace FleetManagementAPI.Models;

public class Vehicle
{
    public int Id { get; set; }

    [Required]
    [MaxLength(20)]
    public string RegistrationNo { get; set; } = string.Empty;

    [Required]
    [MaxLength(50)]
    public string VehicleType { get; set; } = string.Empty;

    [Required]
    [MaxLength(20)]
    public string Status { get; set; } = "Active";

    [Required]
    [MaxLength(30)]
    public string FuelType { get; set; } = string.Empty;

    public int Mileage { get; set; }

    public DateTime LastServiceDate { get; set; }

    // Navigation Properties
    public ICollection<Driver> Drivers { get; set; } = new List<Driver>();

    public ICollection<Delivery> Deliveries { get; set; } = new List<Delivery>();

    public ICollection<MaintenanceLog> MaintenanceLogs { get; set; } = new List<MaintenanceLog>();
}