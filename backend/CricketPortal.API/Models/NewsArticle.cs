using System;

namespace CricketPortal.API.Models
{
    public class NewsArticle
    {
        public int Id { get; set; }
        public string Title { get; set; } = string.Empty;
        public string Content { get; set; } = string.Empty;
        public string Category { get; set; } = string.Empty; // "Match Report", "Series Preview", "Press Conference"
        public DateTime PublishedAt { get; set; } = DateTime.UtcNow;
        public string Author { get; set; } = string.Empty;
        public string ImageUrl { get; set; } = string.Empty;
    }
}
