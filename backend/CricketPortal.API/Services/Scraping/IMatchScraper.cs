using System.Threading.Tasks;

namespace CricketPortal.API.Services.Scraping
{
    public interface IMatchScraper
    {
        Task<int> ScrapeLiveScoresAsync();
    }
}
