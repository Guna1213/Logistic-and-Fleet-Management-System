using FleetManagementAPI.DTOs.Tracking;

namespace FleetManagementAPI.Interfaces;

public interface ITrackingService
{
    Task<List<LiveTrackingDto>> GetLiveTrackingAsync();
}