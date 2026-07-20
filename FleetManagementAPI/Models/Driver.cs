using System.ComponentModel.DataAnnotations;

namespace FleetManagementAPI.Models;

public class Driver
{
    public int Id { get; set; }

    public int UserId { get; set; }

    [Required]
    [MaxLength(30)]
    public string LicenseNo { get; set; } = string.Empty;

    [Required]
    [Phone]
    public string Phone { get; set; } = string.Empty;

    public int? VehicleId { get; set; }

    // Navigation Properties
    public User? User { get; set; }

    public Vehicle? Vehicle { get; set; }

    public ICollection<Delivery> Deliveries { get; set; } = new List<Delivery>();
}