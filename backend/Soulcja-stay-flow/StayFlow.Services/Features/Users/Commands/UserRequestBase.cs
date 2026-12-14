
using System.ComponentModel.DataAnnotations;

namespace StayFlow.Services.Features.Users.Commands
{
    public abstract class UserRequestBase
    {
        [Required(ErrorMessage = "Imię wymagane")]
        [MaxLength(100)]
        public string FirstName { get; set; } = null!;

        [Required(ErrorMessage = "Nazwisko wymagane")]
        [MaxLength(100)]
        public string LastName { get; set; } = null!;

        public long? HotelId { get; set; }

        [MinLength(1, ErrorMessage = "Co najmniej jedna rola")]
        public List<string> Roles { get; set; } = [];
    }
}
