using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Security.Claims;
using System.Threading.Tasks;
using CricketPortal.API.Data;
using CricketPortal.API.Models;

namespace CricketPortal.API.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class NewsController : ControllerBase
    {
        private readonly CricketDbContext _context;

        public NewsController(CricketDbContext context)
        {
            _context = context;
        }

        [HttpGet]
        public async Task<ActionResult<IEnumerable<NewsArticle>>> GetNews()
        {
            var articles = await _context.NewsArticles
                .OrderByDescending(n => n.PublishedAt)
                .ToListAsync();
            return Ok(articles);
        }

        [HttpGet("{id}")]
        public async Task<ActionResult<NewsArticle>> GetNewsArticle(int id)
        {
            var article = await _context.NewsArticles.FindAsync(id);
            if (article == null)
            {
                return NotFound("Article not found.");
            }
            return Ok(article);
        }

        [HttpPost]
        [Authorize(Roles = "Editor,Administrator")]
        public async Task<ActionResult<NewsArticle>> PublishNews(NewsDto dto)
        {
            // Retrieve author username from token claims
            var author = User.FindFirst(ClaimTypes.Name)?.Value ?? "Editor";

            var article = new NewsArticle
            {
                Title = dto.Title,
                Content = dto.Content,
                Category = dto.Category,
                Author = author,
                ImageUrl = string.IsNullOrWhiteSpace(dto.ImageUrl)
                    ? "https://images.unsplash.com/photo-1540747737956-378724044432?w=500&auto=format&fit=crop&q=60" // Fallback image
                    : dto.ImageUrl,
                PublishedAt = DateTime.UtcNow
            };

            _context.NewsArticles.Add(article);
            await _context.SaveChangesAsync();

            return CreatedAtAction(nameof(GetNewsArticle), new { id = article.Id }, article);
        }
    }

    public class NewsDto
    {
        public string Title { get; set; } = string.Empty;
        public string Content { get; set; } = string.Empty;
        public string Category { get; set; } = string.Empty;
        public string? ImageUrl { get; set; }
    }
}
