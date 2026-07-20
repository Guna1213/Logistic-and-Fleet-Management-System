using FleetManagementAPI.Data;
using FleetManagementAPI.DTOs.Dashboard;
using FleetManagementAPI.Interfaces;
using Microsoft.EntityFrameworkCore;

namespace FleetManagementAPI.Services
{
    public class DashboardService : IDashboardService
    {
        private readonly AppDbContext _context;

        public DashboardService(AppDbContext context)
        {
            _context = context;
        }

        public async Task<DashboardSummaryDto> GetSummaryAsync()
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

                TotalMaintenanceLogs = await _context.MaintenanceLogs.CountAsync()
            };
        }
    }
}