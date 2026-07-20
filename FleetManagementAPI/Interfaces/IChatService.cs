using FleetManagementAPI.DTOs.Chat;

namespace FleetManagementAPI.Interfaces;

public interface IChatService
{
    Task<ChatResponseDto> AskAsync(ChatRequestDto request);
}