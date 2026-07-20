namespace FleetManagementAPI.DTOs.Dashboard;

public class DashboardSummaryDto
{
    public int TotalVehicles { get; set; }

    public int ActiveVehicles { get; set; }

    public int MaintenanceVehicles { get; set; }

    public int TotalDrivers { get; set; }

    public int TotalDeliveries { get; set; }

    public int PendingDeliveries { get; set; }

    public int InTransitDeliveries { get; set; }

    public int DeliveredDeliveries { get; set; }

    public int TotalMaintenanceLogs { get; set; }

    public decimal TotalMaintenanceCost { get; set; }
}