using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Authorization;
using Microsoft.EntityFrameworkCore;
using Backend;
using Backend.Models;
using Backend.Services;

[Route("api/[controller]")]
[ApiController]
public class CategoriesController : ControllerBase
{
    private readonly AppDbContext _db;
    private readonly CategoryService _categoryService;

    
    public CategoriesController(AppDbContext db, CategoryService categoryService)
    {
        _db = db;
        _categoryService = categoryService;
    }

    [HttpGet]
    [AllowAnonymous]
    public async Task<ActionResult<IEnumerable<Category>>> GetCategories()
    {
        return await _db.Categories.ToListAsync();
    }

    [HttpGet("{id}")]
    [AllowAnonymous]
    public async Task<ActionResult<Category>> GetCategory(int id)
    {
        var cat = await _db.Categories.FindAsync(id);
        if (cat == null) return NotFound();
        return cat;
    }

    
    [HttpPost]
    [Authorize(Roles = "Admin")]
    public async Task<ActionResult<Category>> PostCategory(Category category)
    {
        if (!ModelState.IsValid)
        {
            return BadRequest(ModelState);
        }
        _db.Categories.Add(category);
        await _db.SaveChangesAsync();
        return CreatedAtAction(nameof(GetCategory), new { id = category.CategoryId }, category);
    }

    
    [HttpPut("{id}")]
    [Authorize(Roles = "Admin")]
    public async Task<IActionResult> PutCategory(int id, Category category)
    {
        if (id != category.CategoryId) return BadRequest();
        if (!ModelState.IsValid)
        {
            return BadRequest(ModelState);
        }
        _db.Entry(category).State = EntityState.Modified;
        try
        {
            await _db.SaveChangesAsync();
        }
        catch
        {
            if (!CategoryExists(id)) return NotFound();
            throw;
        }
        return NoContent();
    }

   
    [HttpDelete("{id}")]
    [Authorize(Roles = "Admin")]
    public async Task<IActionResult> DeleteCategory(int id)
    {
        bool canDelete = await _categoryService.CanDeleteCategory(id);
        if (!canDelete)
            return BadRequest("Cannot delete, category contains products");

        var c = await _db.Categories.FindAsync(id);
        if (c == null) return NotFound();

        _db.Categories.Remove(c);
        await _db.SaveChangesAsync();
        return NoContent();
    }

    private bool CategoryExists(int id) => _db.Categories.Any(x => x.CategoryId == id);
}
