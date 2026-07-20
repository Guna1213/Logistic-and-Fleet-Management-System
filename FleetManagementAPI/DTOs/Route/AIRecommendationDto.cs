namespace FleetManagementAPI.DTOs.Route;

public class AIRecommendationDto
{
    public string RouteEfficiency { get; set; } = string.Empty;

    public string FuelSaving { get; set; } = string.Empty;

    public string EtaImprovement { get; set; } = string.Empty;

    public string SuggestedDeparture { get; set; } = string.Empty;

    public string TrafficPrediction { get; set; } = string.Empty;
}