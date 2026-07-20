using FleetManagementAPI.DTOs.Auth;

namespace FleetManagementAPI.Interfaces;

public interface IAuthService
{
    Task RegisterAsync(RegisterDto dto);

    Task<LoginResponseDto?> LoginAsync(LoginDto dto);
}