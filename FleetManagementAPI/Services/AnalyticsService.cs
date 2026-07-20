using FleetManagementAPI.Data;
using FleetManagementAPI.DTOs.Analytics;
using FleetManagementAPI.DTOs.Dashboard;
using FleetManagementAPI.Interfaces;
using Microsoft.EntityFrameworkCore;

namespace FleetManagementAPI.Services
{
    public class AnalyticsService : IAnalyticsService
    {
        private readonly AppDbContext _context;

        public AnalyticsService(AppDbContext context)
        {
            _context = context;
        }

        // ===========================
        // Dashboard Summary
        // ===========================
        public async Task<DashboardSummaryDto> GetDashboardSummaryAsync()
        {
            return new DashboardSummaryDto
            {
                TotalVehicles = await _context.Vehicles.CountAsync(),

                ActiveVehicles = await _context.Vehicles
                    .CountAsync(v => v.Status == "Active"),

                MaintenanceVehicles = await _context.Vehicles
                    .CountAsync(v => v.Status == "Maintenance"),

                TotalDrivers = await _context.Drivers.CountAsync(),

                TotalDeliveries = await _context.Deliveries.CountAsync(),

                PendingDeliveries = await _context.Deliveries
                    .CountAsync(d => d.Status == "Pending"),

                InTransitDeliveries = await _context.Deliveries
                    .CountAsync(d => d.Status == "In Transit"),

                DeliveredDeliveries = await _context.Deliveries
                    .CountAsync(d => d.Status == "Delivered"),

                TotalMaintenanceLogs = await _context.MaintenanceLogs.CountAsync(),

                TotalMaintenanceCost = await _context.MaintenanceLogs
                    .SumAsync(m => m.Cost)
            };
        }

        // ===========================
        // Vehicle Status Chart
        // ===========================
        public async Task<IEnumerable<StatusCountDto>> GetVehicleStatusAsync()
        {
            return await _context.Vehicles
                .GroupBy(v => v.Status)
                .Select(g => new StatusCountDto
                {
                    Status = g.Key,
                    Count = g.Count()
                })
                .ToListAsync();
        }

        // ===========================
        // Delivery Status Chart
        // ===========================
        public async Task<IEnumerable<StatusCountDto>> GetDeliveryStatusAsync()
        {
            return await _context.Deliveries
                .GroupBy(d => d.Status)
                .Select(g => new StatusCountDto
                {
                    Status = g.Key,
                    Count = g.Count()
                })
                .ToListAsync();
        }

        // ===========================
        // Monthly Maintenance Cost
        // ===========================
        public async Task<IEnumerable<MonthlySummaryDto>> GetMonthlyMaintenanceCostAsync()
        {
            return await _context.MaintenanceLogs
                .GroupBy(m => m.ServiceDate.Month)
                .Select(g => new MonthlySummaryDto
                {
                    Month = g.Key.ToString(),
                    Value = g.Sum(x => x.Cost)
                })
                .ToListAsync();
        }

        // ===========================
        // Monthly Deliveries
        // ===========================
        public async Task<IEnumerable<MonthlySummaryDto>> GetMonthlyDeliveriesAsync()
        {
            return await _context.Deliveries
                .GroupBy(d => d.ScheduledDate.Month)
                .Select(g => new MonthlySummaryDto
                {
                    Month = g.Key.ToString(),
                    Value = g.Count()
                })
                .ToListAsync();
        }
    }
}