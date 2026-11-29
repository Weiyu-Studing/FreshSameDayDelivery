using Backend.Models;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using System.Security.Claims;

namespace Backend.Controllers;

[Route("api/[controller]")]
[ApiController]
[Authorize]
public class AddressController : ControllerBase
{
    private readonly AppDbContext _db;
    public AddressController(AppDbContext db) => _db = db;

    
    [HttpGet]
    public async Task<IActionResult> GetMyAddresses()
    {
        int userId = int.Parse(User.FindFirstValue(ClaimTypes.NameIdentifier)!);
        var list = await _db.Addresses.Where(a => a.UserId == userId).ToListAsync();
        return Ok(list);
    }

    
    [HttpPost]
    public async Task<IActionResult> Create(Address address)
    {
        int userId = int.Parse(User.FindFirstValue(ClaimTypes.NameIdentifier)!);
        address.UserId = userId;
        _db.Addresses.Add(address);
        await _db.SaveChangesAsync();
        return CreatedAtAction(nameof(GetMyAddresses), new { id = address.AddressId }, address);
    }

   
}
