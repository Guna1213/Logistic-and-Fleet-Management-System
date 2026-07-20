using FleetManagementAPI.DTOs.Dashboard;

namespace FleetManagementAPI.Interfaces
{
    public interface IDashboardService
    {
        Task<DashboardSummaryDto> GetSummaryAsync();
    }
}