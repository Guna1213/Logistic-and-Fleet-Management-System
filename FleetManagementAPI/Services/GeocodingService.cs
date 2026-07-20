using System.Text.Json;
using FleetManagementAPI.DTOs.Route;
using FleetManagementAPI.Interfaces;

namespace FleetManagementAPI.Services;

public class GeocodingService : IGeocodingService
{
    private readonly HttpClient _httpClient;

    public GeocodingService(HttpClient httpClient)
    {
        _httpClient = httpClient;

        _httpClient.DefaultRequestHeaders.UserAgent.ParseAdd(
            "FleetManagementAPI/1.0");
    }

    public async Task<GeoLocationDto?> GetCoordinatesAsync(string address)
    {
        var url =
            $"https://nominatim.openstreetmap.org/search?q={Uri.EscapeDataString(address + ", India")}&format=json&limit=1";

        try
        {
            Console.WriteLine($"Geocoding URL: {url}");

            var response = await _httpClient.GetAsync(url);

            if (!response.IsSuccessStatusCode)
            {
                Console.WriteLine($"HTTP Error: {response.StatusCode}");
                return null;
            }

            var json = await response.Content.ReadAsStringAsync();

            Console.WriteLine($"Nominatim Response: {json}");

            var result = JsonSerializer.Deserialize<List<NominatimResult>>(
                json,
                new JsonSerializerOptions
                {
                    PropertyNameCaseInsensitive = true
                });

            if (result == null || result.Count == 0)
            {
                Console.WriteLine($"No coordinates found for {address}");
                return null;
            }

            return new GeoLocationDto
            {
                Latitude = double.Parse(result[0].Lat),
                Longitude = double.Parse(result[0].Lon)
            };
        }
        catch (Exception ex)
        {
            Console.WriteLine("========== GEOCODING ERROR ==========");
            Console.WriteLine(ex.ToString());
            Console.WriteLine("=====================================");
            throw;
        }
    }

    private class NominatimResult
    {
        public string Lat { get; set; } = string.Empty;

        public string Lon { get; set; } = string.Empty;
    }
}