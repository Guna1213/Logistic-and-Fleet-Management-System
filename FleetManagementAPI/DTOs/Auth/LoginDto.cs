using System.ComponentModel;

namespace FleetManagementAPI.DTOs.Auth
{
    public class LoginDto
    {
        [DefaultValue("gunadhanabal2006@gmail.com")]
        public string Email { get; set; } = "gunadhanabal2006@gmail.com";

        [DefaultValue("Guna@2006")]
        public string Password { get; set; } = "Guna@2006";
    }
}