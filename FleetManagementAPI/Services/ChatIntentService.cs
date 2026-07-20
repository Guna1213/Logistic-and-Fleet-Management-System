using FleetManagementAPI.Interfaces;
using FleetManagementAPI.Models;

namespace FleetManagementAPI.Services;

public class ChatIntentService : IChatIntentService
{
    public ChatIntent DetectIntent(string message)
    {
        message = message.ToLower();

        // Vehicle
        if (message.Contains("vehicle") ||
            message.Contains("truck") ||
            message.Contains("fleet"))
        {
            if (message.Contains("available") ||
                message.Contains("count") ||
                message.Contains("how many"))
                return ChatIntent.VehicleCount;
        }

        // Driver
        if (message.Contains("driver"))
            return ChatIntent.DriverCount;

        // Pending Delivery
        if (message.Contains("pending"))
            return ChatIntent.PendingDeliveries;

        // Completed Delivery
        if (message.Contains("completed"))
            return ChatIntent.CompletedDeliveries;

        // Maintenance
        if (message.Contains("maintenance") ||
            message.Contains("repair") ||
            message.Contains("service"))
            return ChatIntent.MaintenanceVehicles;

        // Dashboard Summary
        if (message.Contains("summary") ||
            message.Contains("dashboard") ||
            message.Contains("report") ||
            message.Contains("status"))
            return ChatIntent.DashboardSummary;
        // Fuel Recommendation
        if (message.Contains("fuel") ||
            message.Contains("diesel") ||
            message.Contains("petrol") ||
            message.Contains("fuel consumption"))
        {
            return ChatIntent.FuelRecommendation;
        }

        // Route Optimization
        if (message.Contains("route") ||
            message.Contains("optimization") ||
            message.Contains("shortest path"))
        {
            return ChatIntent.RouteOptimization;
        }

        // Operational Cost
        if (message.Contains("cost") ||
            message.Contains("expense") ||
            message.Contains("operational"))
        {
            return ChatIntent.OperationalCost;
        }

        return ChatIntent.Unknown;
    }
}