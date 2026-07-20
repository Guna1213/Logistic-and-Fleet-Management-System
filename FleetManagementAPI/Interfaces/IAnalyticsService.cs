using FleetManagementAPI.DTOs.Analytics;
using FleetManagementAPI.DTOs.Dashboard;

namespace FleetManagementAPI.Interfaces;

public interface IAnalyticsService
{
    Task<DashboardSummaryDto> GetDashboardSummaryAsync();

    Task<IEnumerable<StatusCountDto>> GetVehicleStatusAsync();

    Task<IEnumerable<StatusCountDto>> GetDeliveryStatusAsync();

    Task<IEnumerable<MonthlySummaryDto>> GetMonthlyMaintenanceCostAsync();

    Task<IEnumerable<MonthlySummaryDto>> GetMonthlyDeliveriesAsync();
}