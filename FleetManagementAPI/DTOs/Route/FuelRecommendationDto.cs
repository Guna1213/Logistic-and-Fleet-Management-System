namespace FleetManagementAPI.DTOs.Route;

public class FuelRecommendationDto
{
    public double FuelRequired { get; set; }

    public double EstimatedFuelCost { get; set; }

    public double CarbonEmission { get; set; }
}