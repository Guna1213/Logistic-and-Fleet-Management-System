using FleetManagementAPI.Data;
using FleetManagementAPI.DTOs.Route;
using FleetManagementAPI.Interfaces;
using Microsoft.EntityFrameworkCore;
using System.Text;
using System.Text.Json;

namespace FleetManagementAPI.Services;

public class RouteService : IRouteService
{
    private readonly HttpClient _httpClient;
    private readonly AppDbContext _context;
    private readonly IGeocodingService _geocodingService;

    public RouteService(
        HttpClient httpClient,
        AppDbContext context,
        IGeocodingService geocodingService)
    {
        _httpClient = httpClient;
        _context = context;
        _geocodingService = geocodingService;
    }

    // ======================================================
    // STEP 1
    // Group Pending Deliveries by Vehicle
    // ======================================================

    public async Task<List<VehicleRouteResponseDto>> OptimizePendingDeliveriesAsync()
    {
        var deliveryGroups = await _context.Deliveries
    .Include(d => d.Vehicle)
    .Include(d => d.Driver)
        .ThenInclude(driver => driver.User)
    .Where(d => d.Status == "Pending")
    .GroupBy(d => new
    {
        d.VehicleId,
        d.DriverId
    })
    .ToListAsync();

        if (!deliveryGroups.Any())
            return new List<VehicleRouteResponseDto>();
        var results = new List<VehicleRouteResponseDto>();

        Console.WriteLine();
        Console.WriteLine("========== VEHICLE GROUPS ==========");

        foreach (var vehicleGroup in deliveryGroups)
        {
            Console.WriteLine();
            Console.WriteLine("--------------------------------");

            var firstDelivery = vehicleGroup.First();

            Console.WriteLine(
                $"Vehicle : {firstDelivery.Vehicle?.RegistrationNo}"
            );

            Console.WriteLine(
                $"Driver  : {firstDelivery.Driver?.User?.Name}"
            );

            var request = new RouteRequestDto();

            int id = 1;

            foreach (var delivery in vehicleGroup)
            {
                Console.WriteLine(
                    $"{delivery.PickupAddress} -> {delivery.DropAddress}"
                );

                // Pickup
                var pickup = await _geocodingService.GetCoordinatesAsync(
                    delivery.PickupAddress);

                if (pickup != null)
                {
                    request.Stops.Add(new RouteStopDto
                    {
                        Id = id++,
                        Name = $"Pickup - {delivery.PickupAddress}",
                        X = pickup.Latitude,
                        Y = pickup.Longitude,
                        DeliveryId = delivery.Id,
                        IsPickup = true
                    });
                }

                // Drop
                var drop = await _geocodingService.GetCoordinatesAsync(
                    delivery.DropAddress);

                if (drop != null)
                {
                    request.Stops.Add(new RouteStopDto
                    {
                        Id = id++,
                        Name = $"Drop - {delivery.DropAddress}",
                        X = drop.Latitude,
                        Y = drop.Longitude,
                        DeliveryId = delivery.Id,
                        IsPickup = false
                    });
                }
            }

            var route = await OptimizeRouteAsync(request);

            if (route != null)
            {
                double mileage = 8;
                double dieselPrice = 100;

                double fuel = route.TotalDistance / mileage;
                double cost = fuel * dieselPrice;
                double carbon = fuel * 2.68;

                results.Add(new VehicleRouteResponseDto

                {
                    AIRecommendation = new AIRecommendationDto
                    {
                        RouteEfficiency =
        route.TotalDistance < 200
            ? "Excellent"
            : route.TotalDistance < 500
                ? "Good"
                : "Average",

                        FuelSaving =
        route.TotalDistance < 200
            ? "15%"
            : route.TotalDistance < 500
                ? "10%"
                : "5%",

                        EtaImprovement =
        route.TotalDistance < 200
            ? "30 Minutes"
            : route.TotalDistance < 500
                ? "20 Minutes"
                : "10 Minutes",

                        SuggestedDeparture = "08:00 AM",

                        TrafficPrediction =
        route.TotalDistance < 200
            ? "Low"
            : route.TotalDistance < 500
                ? "Medium"
                : "High"
                    },


                    VehicleId = firstDelivery.VehicleId,
                    VehicleNo = firstDelivery.Vehicle?.RegistrationNo ?? "",
                    DriverId = firstDelivery.DriverId,
                    DriverName = firstDelivery.Driver?.User?.Name ?? "",
                    Route = route,

                    FuelRecommendation = new FuelRecommendationDto
                    {
                        FuelRequired = Math.Round(fuel, 2),
                        EstimatedFuelCost = Math.Round(cost, 2),
                        CarbonEmission = Math.Round(carbon, 2)
                    }
                });
            }

            Console.WriteLine("--------------------------------");
        }

        Console.WriteLine();
        Console.WriteLine("====================================");

        // Step 1 only
        // Python optimization will be added in Step 2
        return results;
    }

    // ======================================================
    // Existing Python Optimizer
    // DO NOT MODIFY
    // ======================================================

    public async Task<RouteResponseDto?> OptimizeRouteAsync(RouteRequestDto request)
    {
        var json = JsonSerializer.Serialize(
            request,
            new JsonSerializerOptions
            {
                PropertyNamingPolicy = JsonNamingPolicy.CamelCase
            });

        Console.WriteLine("===== JSON SENT TO PYTHON =====");
        Console.WriteLine(json);

        var content = new StringContent(
            json,
            Encoding.UTF8,
            "application/json");

        var response = await _httpClient.PostAsync(
            "http://127.0.0.1:5000/optimize-route",
            content);

        var responseBody = await response.Content.ReadAsStringAsync();

        Console.WriteLine("===== PYTHON RESPONSE =====");
        Console.WriteLine(responseBody);

        if (!response.IsSuccessStatusCode)
        {
            throw new Exception(responseBody);
        }

        return JsonSerializer.Deserialize<RouteResponseDto>(
            responseBody,
            new JsonSerializerOptions
            {
                PropertyNameCaseInsensitive = true
            });
    }
}