using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using System.Collections.Generic;
using System.Linq;
using CricketPortal.API.Data;
using CricketPortal.API.Models;

namespace CricketPortal.API.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class MatchesController : ControllerBase
    {
        private readonly CricketDbContext _context;

        public MatchesController(CricketDbContext context)
        {
            _context = context;
        }

        [HttpGet]
        public ActionResult<IEnumerable<Match>> GetMatches()
        {
            var matches = _context.Matches
                .Include(m => m.Team1)
                .Include(m => m.Team2)
                .Include(m => m.Innings).ThenInclude(i => i.Scorecard)
                .ToList();
            return Ok(matches);
        }

        [HttpGet("{id}")]
        public ActionResult<Match> GetMatch(string id)
        {
            var match = _context.Matches
                .Include(m => m.Team1)
                .Include(m => m.Team2)
                .Include(m => m.Innings).ThenInclude(i => i.Scorecard).ThenInclude(s => s.Batsmen)
                .Include(m => m.Innings).ThenInclude(i => i.Scorecard).ThenInclude(s => s.Bowlers)
                .Include(m => m.Innings).ThenInclude(i => i.Scorecard).ThenInclude(s => s.FallOfWickets)
                .FirstOrDefault(m => m.Id == id);

            if (match == null) return NotFound();
            return Ok(match);
        }

        [HttpGet("{id}/scorecard")]
        public ActionResult<IEnumerable<Innings>> GetScorecard(string id)
        {
            var innings = _context.Innings
                .Where(i => i.MatchId == id)
                .Include(i => i.Scorecard).ThenInclude(s => s.Batsmen)
                .Include(i => i.Scorecard).ThenInclude(s => s.Bowlers)
                .Include(i => i.Scorecard).ThenInclude(s => s.FallOfWickets)
                .OrderBy(i => i.InningsNumber)
                .ToList();
            return Ok(innings);
        }

        [HttpGet("{id}/commentary")]
        public ActionResult<IEnumerable<CommentaryEntry>> GetCommentary(string id)
        {
            var commentary = _context.CommentaryEntries
                .Where(c => c.MatchId == id)
                .OrderByDescending(c => c.Over)
                .ToList();
            return Ok(commentary);
        }
    }
}
