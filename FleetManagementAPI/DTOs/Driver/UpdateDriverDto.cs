using System.ComponentModel.DataAnnotations;

namespace FleetManagementAPI.DTOs.Driver;

public class UpdateDriverDto
{
    [Required]
    [MaxLength(30)]
    public string LicenseNo { get; set; } = string.Empty;

    [Required]
    [Phone]
    public string Phone { get; set; } = string.Empty;

    public int? VehicleId { get; set; }
}