using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Authorization;
using Microsoft.EntityFrameworkCore;
using System.Security.Claims;
using Backend;
using Backend.Models;



[Route("api/[controller]")]
[ApiController]
[Authorize]
public class OrderController : ControllerBase
{
    private readonly AppDbContext _db;
    public OrderController(AppDbContext db) => _db = db;

    [HttpPost]
    public async Task<IActionResult> CreateOrder([FromBody] int addressId)
    {
        int userId = int.Parse(User.FindFirstValue(ClaimTypes.NameIdentifier)!);
        var cartItems = await _db.CartItems
            .Where(c => c.UserId == userId)
            .Include(c => c.Product)
            .ToListAsync();
        if (!cartItems.Any()) return BadRequest("Cart is empty");

        decimal total = cartItems.Sum(x => x.Product!.Price * x.Quantity);

        var newOrder = new Order
        {
            UserId = userId,
            AddressId = addressId,
            TotalPrice = total,
            OrderStatus = "Pending Payment",
            OrderTime = DateTime.Now
        };
        _db.Orders.Add(newOrder);
        await _db.SaveChangesAsync();

        foreach (var cart in cartItems)
        {
            _db.OrderItems.Add(new OrderItem
            {
                OrderId = newOrder.OrderId,
                ProductId = cart.ProductId,
                Quantity = cart.Quantity,
                UnitPrice = cart.Product!.Price
            });
            cart.Product.Stock -= cart.Quantity;
        }

        _db.CartItems.RemoveRange(cartItems);
        await _db.SaveChangesAsync();
        return Ok(newOrder);
    }

    [HttpGet]
    public async Task<IActionResult> GetOrders()
    {
        int userId = int.Parse(User.FindFirstValue(ClaimTypes.NameIdentifier)!);
        bool isAdmin = User.IsInRole("Admin");
        var query = isAdmin ? _db.Orders.AsQueryable() : _db.Orders.Where(o => o.UserId == userId);
        var list = await query.Include(o => o.OrderItems).ThenInclude(oi => oi.Product).ToListAsync();
        return Ok(list);
    }

    [HttpPut("{orderId}/status")]
    [Authorize(Roles = "Admin")]
    public async Task<IActionResult> UpdateStatus(int orderId, [FromBody] string status)
    {
        var order = await _db.Orders.FindAsync(orderId);
        if (order == null) return NotFound();
        order.OrderStatus = status;
        await _db.SaveChangesAsync();
        return Ok(order);
    }
}
