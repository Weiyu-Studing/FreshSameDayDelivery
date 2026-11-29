namespace Backend.Models;

public class Order
{
    public int OrderId { get; set; }
    public int UserId { get; set; }
    public int AddressId { get; set; }
    public decimal TotalPrice { get; set; }
    public string OrderStatus { get; set; } = "Pending Payment";
    public DateTime OrderTime { get; set; } = DateTime.Now;

    public User? User { get; set; }
    public Address? Address { get; set; }
    public List<OrderItem> OrderItems { get; set; } = new();
}
