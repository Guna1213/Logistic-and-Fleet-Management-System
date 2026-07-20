using System.ComponentModel.DataAnnotations;

namespace FleetManagementAPI.DTOs.Vehicle
{
    public class UpdateVehicleDto
    {
        [Required]
        [StringLength(20)]
        public string RegistrationNo { get; set; } = string.Empty;

        [Required]
        [StringLength(30)]
        public string VehicleType { get; set; } = string.Empty;

        [Required]
        [StringLength(20)]
        public string Status { get; set; } = string.Empty;

        [Required]
        [StringLength(20)]
        public string FuelType { get; set; } = string.Empty;

        [Range(0, int.MaxValue)]
        public int Mileage { get; set; }

        public DateTime LastServiceDate { get; set; }
    }
}