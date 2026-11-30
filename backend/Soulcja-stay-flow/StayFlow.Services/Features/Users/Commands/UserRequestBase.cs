using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;
using System.Text;

namespace StayFlow.Services.Features.Users.Commands
{
    public abstract class UserRequestBase
    {
        [Required(ErrorMessage ="Email jest wymagany")]
        [MaxLength(254)]
        [EmailAddress]
        public string Email { get; set; } = null!;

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
