using System;
using System.Net.Http;
using System.Threading.Tasks;
using System.Xml.Linq;
using System.Linq;
using Microsoft.Extensions.Logging;
using Microsoft.EntityFrameworkCore;
using CricketPortal.API.Data;
using CricketPortal.API.Models;

namespace CricketPortal.API.Services.Scraping
{
    public class CricinfoRssMatchProvider : IMatchScraper
    {
        private readonly CricketDbContext _context;
        private readonly HttpClient _httpClient;
        private readonly ILogger<CricinfoRssMatchProvider> _logger;

        public CricinfoRssMatchProvider(CricketDbContext context, HttpClient httpClient, ILogger<CricinfoRssMatchProvider> logger)
        {
            _context = context;
            _httpClient = httpClient;
            _logger = logger;
        }

        public async Task<int> ScrapeLiveScoresAsync()
        {
            string url = "http://static.espncricinfo.com/rss/livescores.xml";
            int matchesUpdated = 0;

            try
            {
                // Set custom User-Agent to avoid blocking
                using (var request = new HttpRequestMessage(HttpMethod.Get, url))
                {
                    request.Headers.Add("User-Agent", "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36");
                    
                    var response = await _httpClient.SendAsync(request);
                    response.EnsureSuccessStatusCode();

                    var xmlContent = await response.Content.ReadAsStringAsync();
                    var doc = XDocument.Parse(xmlContent);
                    
                    var items = doc.Descendants("item").ToList();
                    _logger.LogInformation("Scraped Cricinfo Live RSS: {Count} matches in XML stream.", items.Count);

                    foreach (var item in items)
                    {
                        string title = item.Element("title")?.Value ?? string.Empty;
                        string desc = item.Element("description")?.Value ?? string.Empty;

                        // Normalize and match against our database match
                        if (title.Contains("India") && title.Contains("Australia"))
                        {
                            var match = await _context.Matches
                                .Include(m => m.Innings)
                                .FirstOrDefaultAsync(m => m.Id == "ind-aus-2026");

                            if (match != null && match.Status == "Live")
                            {
                                // Parse descriptor, e.g. "India 135/3 (15.0 ov) - India need 48 runs in 30 balls"
                                if (!string.IsNullOrEmpty(desc))
                                {
                                    int dashIndex = desc.IndexOf(" - ");
                                    if (dashIndex != -1)
                                    {
                                        string statusMsg = desc.Substring(dashIndex + 3).Trim();
                                        match.StatusMessage = $"[Scraped Live Feed] {statusMsg}";
                                    }
                                    else
                                    {
                                        match.StatusMessage = $"[Scraped Live Feed] {desc}";
                                    }
                                    matchesUpdated++;
                                }
                            }
                        }
                    }

                    if (matchesUpdated > 0)
                    {
                        await _context.SaveChangesAsync();
                    }
                }
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "Failed to parse live scores from ESPN Cricinfo RSS feed.");
                throw; // Propagate exception to scheduler loggers
            }

            return matchesUpdated;
        }
    }
}
