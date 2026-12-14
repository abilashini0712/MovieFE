namespace MovieTicketBookingSystem.Models
{
    // Same shape as the backend SnackModel so JSON maps correctly
    public class SnackModel
    {
        public int Id { get; set; }
        public string Name { get; set; } = string.Empty;
        public decimal Price { get; set; }
        public byte[]? Image { get; set; }
    }
}