namespace FleetManagementAPI.DTOs.Vehicle
{
    public class VehicleDto
    {
        public int Id { get; set; }

        public string RegistrationNo { get; set; } = string.Empty;

        public string VehicleType { get; set; } = string.Empty;

        public string Status { get; set; } = string.Empty;

        public string FuelType { get; set; } = string.Empty;

        public int Mileage { get; set; }

        public DateTime LastServiceDate { get; set; }
    }
}