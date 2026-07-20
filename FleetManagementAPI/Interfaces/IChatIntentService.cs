using FleetManagementAPI.Models;

namespace FleetManagementAPI.Interfaces;

public interface IChatIntentService
{
    ChatIntent DetectIntent(string message);
}