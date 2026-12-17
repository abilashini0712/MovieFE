namespace MovieTicketBookingSystem.Models
{
    public class CartItemResponse
    {
        public int Id { get; set; }

        public int UserId { get; set; }

        public int SnackId { get; set; }

        public int Quantity { get; set; }

        public SnackModel? Snack { get; set; }

        public decimal TotalPrice =>
            (Snack?.Price ?? 0) * Quantity;
    }
}