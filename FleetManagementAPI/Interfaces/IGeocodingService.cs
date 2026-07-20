using FleetManagementAPI.DTOs.Route;

namespace FleetManagementAPI.Interfaces;

public interface IGeocodingService
{
    Task<GeoLocationDto?> GetCoordinatesAsync(string address);
}