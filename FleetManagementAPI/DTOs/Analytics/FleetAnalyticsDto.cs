namespace FleetManagementAPI.DTOs.Analytics;

public class FleetAnalyticsDto
{
    public int TotalVehicles { get; set; }

    public int TotalDrivers { get; set; }

    public int TotalDeliveries { get; set; }

    public int PendingDeliveries { get; set; }

    public int DeliveredDeliveries { get; set; }

    public double TotalFuelRequired { get; set; }

    public double TotalFuelCost { get; set; }

    public double TotalCarbonEmission { get; set; }
}