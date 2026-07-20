using System.ComponentModel.DataAnnotations;

namespace FleetManagementAPI.Models;

public class User
{
    public int Id { get; set; }

    [Required]
    [MaxLength(100)]
    public string Name { get; set; } = string.Empty;

    [Required]
    [EmailAddress]
    [MaxLength(150)]
    public string Email { get; set; } = string.Empty;

    [Required]
    public string PasswordHash { get; set; } = string.Empty;

    [Required]
    [MaxLength(20)]
    public string Role { get; set; } = "Driver";

    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;

    // Navigation Property
    public Driver? Driver { get; set; }
}