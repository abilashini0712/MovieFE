
using MovieTicketBookingSystem.Models;

namespace MovieTicketBookingSystem.Services
{
    public class CartItem
    {
        public SnackModel Snack { get; set; } = new();

        public int Quantity { get; set; } = 1;

        public decimal TotalPrice => Snack.Price * Quantity;
    }
}
