namespace FleetManagementAPI.DTOs.Analytics
{
    public class MonthlySummaryDto
    {
        public string Month { get; set; } = string.Empty;

        public decimal Value { get; set; }
    }
}