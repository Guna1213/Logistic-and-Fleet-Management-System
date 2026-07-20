using System.ComponentModel.DataAnnotations;

namespace FleetManagementAPI.DTOs.Driver;

public class CreateDriverDto
{
    [Required]
    public int UserId { get; set; }

    [Required]
    [MaxLength(30)]
    public string LicenseNo { get; set; } = string.Empty;

    [Required]
    [Phone]
    public string Phone { get; set; } = string.Empty;

    public int? VehicleId { get; set; }
}