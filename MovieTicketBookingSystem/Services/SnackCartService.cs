
using MovieTicketBookingSystem.Models;

namespace MovieTicketBookingSystem.Services
{
    public class SnackCartService
    {
        private readonly List<CartItem> _items = new();

        public IReadOnlyList<CartItem> Items => _items;

        public int ItemCount => _items.Sum(x => x.Quantity);

        public decimal Subtotal =>
            _items.Sum(x => x.Snack.Price * x.Quantity);

        public decimal Shipping => 0;

        public decimal Tax => 0;

        public decimal GrandTotal => Subtotal + Shipping + Tax;

        public event Action? OnChange;

        // Add snack to cart
        public void AddSnack(SnackModel snack)
        {
            var existingItem = _items.FirstOrDefault(
                x => x.Snack.Id == snack.Id);

            if (existingItem != null)
            {
                existingItem.Quantity++;
            }
            else
            {
                _items.Add(new CartItem
                {
                    Snack = snack,
                    Quantity = 1
                });
            }

            NotifyStateChanged();
        }

        // Increase quantity
        public void IncreaseQuantity(int snackId)
        {
            var item = _items.FirstOrDefault(
                x => x.Snack.Id == snackId);

            if (item != null)
                item.Quantity++;

            NotifyStateChanged();
        }

        // Decrease quantity
        public void DecreaseQuantity(int snackId)
        {
            var item = _items.FirstOrDefault(
                x => x.Snack.Id == snackId);

            if (item != null && item.Quantity > 1)
                item.Quantity--;

            NotifyStateChanged();
        }

        // Remove one snack
        public void RemoveSnack(int snackId)
        {
            var item = _items.FirstOrDefault(
                x => x.Snack.Id == snackId);

            if (item != null)
                _items.Remove(item);

            NotifyStateChanged();
        }

        // Clear entire cart
        public void ClearCart()
        {
            _items.Clear();

            NotifyStateChanged();
        }

        private void NotifyStateChanged()
        {
            OnChange?.Invoke();
        }
    }
}
