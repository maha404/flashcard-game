using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using FlashCardApi.Models;
using System.IO.Compression;

namespace FlashCardApi.Controllers;

[Route("api/[controller]")]
[ApiController]
public class FlashCardController : ControllerBase
{
    private readonly FlashCardContext _context;

    public FlashCardController(FlashCardContext context)
    {
        _context = context;
    }

    // GET: api/FlashCard
    [HttpGet]
    public async Task<ActionResult<IEnumerable<FlashCard>>> GetFlashCards()
    {
        return await _context.FlashCards.ToListAsync();
    }

    // GET: api/FlashCard/5
    [HttpGet("{id}")]
    public async Task<ActionResult<FlashCard>> GetFlashCard(int id)
    {
        var flashCard = await _context.FlashCards.FindAsync(id);

        if (flashCard == null)
        {
            return NotFound();
        }

        return flashCard;
    }

    [HttpGet("category/{category}")]
    public async Task<ActionResult<IEnumerable<FlashCard>>> GetFlashCardsByCategory(string category)
    {
        var flashCards = await _context.FlashCards
            .Where(fc => fc.Category == category)
            .ToListAsync();

        if (flashCards == null || flashCards.Count == 0)
        {
            return NotFound();
        }

        return flashCards;
    }

    [HttpGet("selectedCategories")]
    public async Task<ActionResult<object>> GetCategoriesSummary()
    {
        var categoriesSummary = await _context.FlashCards
            .GroupBy(fc => fc.Category)
            .Select(g => new
            {
                category = g.Key,
                count = g.Count()
            })
            .ToListAsync();

        if (categoriesSummary == null || categoriesSummary.Count == 0)
        {
            return NotFound();
        }

        return Ok(categoriesSummary);
    }

    [HttpGet("hideMasterd/{category}")]
    public async Task<ActionResult<IEnumerable<FlashCard>>> GetFlashCardsHidingMastered(string category)
    {
        var flashCards = await _context.FlashCards
            .Where(fc => fc.Category == category)
            .Where(fc => fc.KnownCount < 5)
            .ToListAsync();

        if (flashCards == null || flashCards.Count == 0)
        {
            return NotFound();
        }

        return flashCards;
    }

    [HttpGet("shuffle")]
    public async Task<ActionResult<IEnumerable<FlashCard>>> GetShuffledFlashCards()
    {
        var flashCards = await _context.FlashCards.ToListAsync();

        if (flashCards == null || flashCards.Count == 0)
        {
            return NotFound();
        }

        var rng = new Random();
        var shuffledFlashCards = flashCards.OrderBy(_ => rng.Next()).ToList();

        return shuffledFlashCards;
    }

    [HttpGet("totalCount")]
    public async Task<ActionResult<int>> GetTotalFlashCardCount()
    {
        var totalCount = await _context.FlashCards.CountAsync();
        return Ok(totalCount);
    }

    [HttpGet("masterdCount")]
    public async Task<ActionResult<int>> GetMasteredFlashCardCount()
    {
        var masteredCount = await _context.FlashCards.CountAsync(fc => fc.KnownCount >= 5);
        return Ok(masteredCount);
    }

    [HttpGet("inProgressCount")]
    public async Task<ActionResult<int>> GetInProgressFlashCardCount()
    {
        var inProgressCount = await _context.FlashCards.CountAsync(fc => fc.KnownCount > 0 && fc.KnownCount < 5);
        return Ok(inProgressCount);
    }

    [HttpGet("notStartedCount")]
    public async Task<ActionResult<int>> GetNotStartedFlashCardCount()
    {
        var notStartedCount = await _context.FlashCards.CountAsync(fc => fc.KnownCount == 0);
        return Ok(notStartedCount);
    }

    // PUT: api/FlashCard/5
    [HttpPut("{id}")]
    public async Task<IActionResult> PutFlashCard(int id, FlashCard flashCard)
    {
        if (id != flashCard.Id)
        {
            return BadRequest();
        }

        _context.Entry(flashCard).State = EntityState.Modified;

        try
        {
            await _context.SaveChangesAsync();
        }
        catch (DbUpdateConcurrencyException)
        {
            if (!FlashCardExists(id))
            {
                return NotFound();
            }
            else
            {
                throw;
            }
        }

        return NoContent();
    }

    // POST: api/FlashCard
    [HttpPost]
    public async Task<ActionResult<FlashCard>> PostFlashCard(FlashCard flashCard)
    {
        _context.FlashCards.Add(flashCard);
        await _context.SaveChangesAsync();

        return CreatedAtAction("GetFlashCard", new { id = flashCard.Id }, flashCard);
    }

    [HttpPut("incrementKnownCount/{id}")]
    public async Task<IActionResult> IncrementKnownCount(int id)
    {
        var flashCard = await _context.FlashCards.FindAsync(id);
        if (flashCard == null)
        {
            return NotFound();
        }

        flashCard.KnownCount += 1;
        _context.Entry(flashCard).State = EntityState.Modified;

        try
        {
            await _context.SaveChangesAsync();
        }
        catch (DbUpdateConcurrencyException)
        {
            if (!FlashCardExists(id))
            {
                return NotFound();
            }
            else
            {
                throw;
            }
        }

        return NoContent();
    }

    [HttpPut("resetKnownCount/{id}")]
    public async Task<IActionResult> ResetKnownCount(int id)
    {
        var flashCard = await _context.FlashCards.FindAsync(id);
        if (flashCard == null)
        {
            return NotFound();
        }

        flashCard.KnownCount = 0;
        _context.Entry(flashCard).State = EntityState.Modified;

        try
        {
            await _context.SaveChangesAsync();
        }
        catch (DbUpdateConcurrencyException)
        {
            if (!FlashCardExists(id))
            {
                return NotFound();
            }
            else
            {
                throw;
            }
        }

        return NoContent();
    }

    // DELETE: api/FlashCard/5
    [HttpDelete("{id}")]
    public async Task<IActionResult> DeleteFlashCard(int id)
    {
        var flashCard = await _context.FlashCards.FindAsync(id);
        if (flashCard == null)
        {
            return NotFound();
        }

        _context.FlashCards.Remove(flashCard);
        await _context.SaveChangesAsync();

        return NoContent();
    }

    private bool FlashCardExists(int id)
    {
        return _context.FlashCards.Any(e => e.Id == id);
    }
}
