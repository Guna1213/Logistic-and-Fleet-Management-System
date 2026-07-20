namespace FleetManagementAPI.Models;
public enum ChatIntent
{
    Unknown,

    VehicleCount,
    AvailableVehicles,

    DriverCount,
    AvailableDrivers,

    PendingDeliveries,
    CompletedDeliveries,

    MaintenanceVehicles,

    DashboardSummary,

    FuelRecommendation,
    RouteOptimization,
    OperationalCost,
    BestDriver,
    DelayedDeliveries
}