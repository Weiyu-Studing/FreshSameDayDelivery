using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Authorization;
using Microsoft.EntityFrameworkCore;
using System.Security.Claims;
using Backend;
using Backend.Models;


[Route("api/[controller]")]
[ApiController]
[Authorize]
public class CartItemController : ControllerBase
{
    private readonly AppDbContext _db;
    public CartItemController(AppDbContext db) => _db = db;

    [HttpGet]
    public async Task<IActionResult> GetMyCart()
    {
        int uid = int.Parse(User.FindFirstValue(ClaimTypes.NameIdentifier)!);
        var cart = await _db.CartItems
            .Where(c => c.UserId == uid)
            .Include(c => c.Product)
            .ToListAsync();
        return Ok(cart);
    }

    [HttpPost]
    public async Task<IActionResult> AddToCart(CartItem dto)
    {
        int uid = int.Parse(User.FindFirstValue(ClaimTypes.NameIdentifier)!);
        var exist = await _db.CartItems.FirstOrDefaultAsync(c => c.UserId == uid && c.ProductId == dto.ProductId);
        if (exist != null)
        {
            exist.Quantity += dto.Quantity;
        }
        else
        {
            dto.UserId = uid;
            _db.CartItems.Add(dto);
        }
        await _db.SaveChangesAsync();
        return Ok();
    }

}
