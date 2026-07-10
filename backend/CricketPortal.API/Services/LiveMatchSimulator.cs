using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading;
using System.Threading.Tasks;
using Microsoft.AspNetCore.SignalR;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.DependencyInjection;
using Microsoft.Extensions.Hosting;
using Microsoft.Extensions.Logging;
using CricketPortal.API.Data;
using CricketPortal.API.Hubs;
using CricketPortal.API.Models;

namespace CricketPortal.API.Services
{
    public class LiveMatchSimulator : BackgroundService
    {
        private readonly IHubContext<MatchHub> _hubContext;
        private readonly ILogger<LiveMatchSimulator> _logger;
        private readonly IServiceScopeFactory _scopeFactory;

        private readonly Random _random = new();
        private string _strikerName = string.Empty;
        private string _nonStrikerName = string.Empty;
        private string _currentBowlerName = string.Empty;
        private string _previousBowlerName = string.Empty;

        public LiveMatchSimulator(
            IHubContext<MatchHub> hubContext, 
            ILogger<LiveMatchSimulator> logger,
            IServiceScopeFactory scopeFactory)
        {
            _hubContext = hubContext;
            _logger = logger;
            _scopeFactory = scopeFactory;
        }

        protected override async Task ExecuteAsync(CancellationToken stoppingToken)
        {
            _logger.LogInformation("Live Match Simulator Service started.");

            // Wait a small buffer for migrations/seeding to complete in Program.cs
            await Task.Delay(2000, stoppingToken);

            while (!stoppingToken.IsCancellationRequested)
            {
                try
                {
                    using (var scope = _scopeFactory.CreateScope())
                    {
                        var context = scope.ServiceProvider.GetRequiredService<CricketDbContext>();

                        var liveMatch = context.Matches
                            .Include(m => m.Team1)
                            .Include(m => m.Team2)
                            .Include(m => m.Innings).ThenInclude(i => i.Scorecard).ThenInclude(s => s.Batsmen)
                            .Include(m => m.Innings).ThenInclude(i => i.Scorecard).ThenInclude(s => s.Bowlers)
                            .Include(m => m.Innings).ThenInclude(i => i.Scorecard).ThenInclude(s => s.FallOfWickets)
                            .FirstOrDefault(m => m.Id == "ind-aus-2026");

                        if (liveMatch != null)
                        {
                            if (liveMatch.Status == "Live")
                            {
                                await SimulateBall(liveMatch, context);
                            }
                            else if (liveMatch.Status == "Completed")
                            {
                                _logger.LogInformation("Live match completed. Resetting simulation database data in 60s...");
                                await Task.Delay(60000, stoppingToken);

                                ResetDatabaseData(context);
                                _logger.LogInformation("Live match database reset completed. Back to simulating!");

                                // Fetch updated liveMatch reference to broadcast fresh seeder data
                                var resetMatch = context.Matches
                                    .Include(m => m.Team1)
                                    .Include(m => m.Team2)
                                    .Include(m => m.Innings).ThenInclude(i => i.Scorecard)
                                    .FirstOrDefault(m => m.Id == "ind-aus-2026");
                                    
                                if (resetMatch != null)
                                {
                                    await _hubContext.Clients.All.SendAsync("MatchUpdate", resetMatch, stoppingToken);
                                }
                            }
                        }
                    }
                }
                catch (Exception ex)
                {
                    _logger.LogError(ex, "Error in LiveMatchSimulator cycle.");
                }

                // Simulate a ball every 5 seconds
                await Task.Delay(5000, stoppingToken);
            }
        }

        private async Task SimulateBall(Match match, CricketDbContext context)
        {
            var innings = match.Innings.FirstOrDefault(i => i.InningsNumber == 2); // India batting
            if (innings == null) return;

            int target = match.Innings.First(i => i.InningsNumber == 1).Runs + 1; // 183
            int maxOvers = match.OversLimit; // 20

            // 1. Recover / Initialize active players from Database
            var activeBatsmen = innings.Scorecard.Batsmen.Where(b => b.IsBatting).ToList();
            if (activeBatsmen.Count == 0) return;

            if (string.IsNullOrEmpty(_strikerName) || !activeBatsmen.Any(b => b.Name == _strikerName))
            {
                _strikerName = activeBatsmen[0].Name;
                _nonStrikerName = activeBatsmen.Count > 1 ? activeBatsmen[1].Name : string.Empty;
            }

            var bowler = innings.Scorecard.Bowlers.FirstOrDefault(b => b.IsBowling);
            if (bowler == null)
            {
                bowler = innings.Scorecard.Bowlers.FirstOrDefault();
                if (bowler != null) bowler.IsBowling = true;
            }
            _currentBowlerName = bowler?.Name ?? "Pat Cummins";

            if (string.IsNullOrEmpty(_previousBowlerName))
            {
                _previousBowlerName = innings.Scorecard.Bowlers.FirstOrDefault(b => b.Name != _currentBowlerName)?.Name ?? "Adam Zampa";
            }

            // Convert current overs to ball count to update
            int totalBallsSimulated = ConvertOversToBalls(innings.Overs);

            // 2. Generate Ball Outcome
            int randVal = _random.Next(100);
            int runs = 0;
            bool isWicket = false;
            bool isBoundary = false;
            int boundaryType = 0;
            string wicketDetail = string.Empty;
            string commentaryText = string.Empty;

            if (randVal < 35) // Dot ball (0 runs)
            {
                runs = 0;
                var dotTexts = new[]
                {
                    "Good length delivery, defended back to the bowler.",
                    "Beaten! Play and a miss outside off stump.",
                    "Tapped to short mid-wicket, Virat wanted a run but Hardik sends him back.",
                    "Fuller delivery, driven straight to extra cover.",
                    "Yorker length, dug out well by the batsman."
                };
                commentaryText = dotTexts[_random.Next(dotTexts.Length)];
            }
            else if (randVal < 75) // Single run
            {
                runs = 1;
                var singleTexts = new[]
                {
                    "Guided down to third man for a comfortable single.",
                    "Tapped gently to mid-off and they scurry across for one.",
                    "Flicked off the pads down to deep square leg for a run.",
                    "Drifting onto the pads, tucked away to fine leg for a single.",
                    "Short ball, pushed off the back foot to sweeper cover for one."
                };
                commentaryText = singleTexts[_random.Next(singleTexts.Length)];
            }
            else if (randVal < 82) // 2 runs
            {
                runs = 2;
                var doubleTexts = new[]
                {
                    "Driven through extra cover. Good running ensures they get two runs.",
                    "Clipped off the hips, hit fine enough to double back for the second.",
                    "Lofted over mid-wicket, not timed well but drops safely. They pick up two."
                };
                commentaryText = doubleTexts[_random.Next(doubleTexts.Length)];
            }
            else if (randVal < 90) // 4 runs (Boundary)
            {
                runs = 4;
                isBoundary = true;
                boundaryType = 4;
                var fourTexts = new[]
                {
                    "FOUR! Superb shot! Drifts onto the pads and flicked away past fine leg for a boundary.",
                    "FOUR! Slashed through point, the fielder runs but has no chance. Beautiful timing!",
                    "FOUR! Back foot punch! Punched through cover and it races away to the fence.",
                    "FOUR! In the slot and smacked straight back past the bowler! High class!"
                };
                commentaryText = fourTexts[_random.Next(fourTexts.Length)];
            }
            else if (randVal < 96) // 6 runs (Maximum)
            {
                runs = 6;
                isBoundary = true;
                boundaryType = 6;
                var sixTexts = new[]
                {
                    "SIX! Massive hit! Cummins pitches it short and it is pulled high and deep into the stands!",
                    "SIX! Struck cleanly over mid-wicket for a maximum! Incredible power!",
                    "SIX! Down on one knee and slog sweeps it way back into the crowd! Stand and deliver!",
                    "SIX! Lofted over long-off. High, handsome and maximum!"
                };
                commentaryText = sixTexts[_random.Next(sixTexts.Length)];
            }
            else // Wicket (4% probability)
            {
                isWicket = true;
                var wicketOutcomes = new[]
                {
                    ("caught", "c Maxwell b {bowler}", "OUT! Caught at long-on! He went for the big shot but failed to clear the boundary. Maxwell makes no mistake."),
                    ("bowled", "b {bowler}", "OUT! Clean bowled! An absolute peach of a delivery, pitches on leg, straightens and hits the off stump. Batsman is stunned!"),
                    ("lbw", "lbw b {bowler}", "OUT! Loud appeal for LBW and the umpire raises the finger! He reviews it but tracking shows three reds. Batsman must walk.")
                };
                var chosenWicket = wicketOutcomes[_random.Next(wicketOutcomes.Length)];
                wicketDetail = chosenWicket.Item2.Replace("{bowler}", _currentBowlerName);
                commentaryText = chosenWicket.Item3;
            }

            // Update ball counts
            totalBallsSimulated++;
            int completedOvers = totalBallsSimulated / 6;
            int ballsInOver = totalBallsSimulated % 6;
            double nextOverValue = completedOvers + (ballsInOver / 10.0);

            // Update Innings
            innings.Overs = nextOverValue;
            if (isWicket)
            {
                innings.Wickets++;
            }
            else
            {
                innings.Runs += runs;
            }

            // Update Batsman Stats
            var striker = innings.Scorecard.Batsmen.FirstOrDefault(b => b.Name == _strikerName);
            if (striker != null)
            {
                striker.Balls++;
                if (isWicket)
                {
                    striker.Dismissal = wicketDetail;
                    striker.IsBatting = false;
                }
                else
                {
                    striker.Runs += runs;
                    if (runs == 4) striker.Fours++;
                    if (runs == 6) striker.Sixes++;
                }
            }

            // Update Bowler Stats
            if (bowler != null)
            {
                double currentOvers = bowler.Overs;
                int bCompOvers = (int)currentOvers;
                int bBalls = (int)Math.Round((currentOvers - bCompOvers) * 10) + 1;
                if (bBalls >= 6)
                {
                    bCompOvers++;
                    bBalls = 0;
                }
                bowler.Overs = bCompOvers + (bBalls / 10.0);

                if (isWicket)
                {
                    bowler.Wickets++;
                }
                else
                {
                    bowler.Runs += runs;
                }
            }

            // Fall of Wickets
            if (isWicket)
            {
                innings.Scorecard.FallOfWickets.Add(new FallOfWicket
                {
                    WicketNumber = innings.Wickets,
                    Score = innings.Runs,
                    Overs = nextOverValue,
                    BatsmanName = _strikerName
                });

                // Bring in new batsman if wickets < 10
                if (innings.Wickets < 10)
                {
                    var nextBatsman = innings.Scorecard.Batsmen.FirstOrDefault(b => !b.IsBatting && b.Dismissal == "yet to bat");
                    if (nextBatsman != null)
                    {
                        nextBatsman.IsBatting = true;
                        nextBatsman.Dismissal = "not out";
                        _strikerName = nextBatsman.Name;
                    }
                }
            }

            // 3. Check Ending Conditions
            int runsNeeded = target - innings.Runs;
            int ballsRemaining = (maxOvers * 6) - totalBallsSimulated;

            if (innings.Runs >= target)
            {
                match.Status = "Completed";
                match.StatusMessage = $"India won by {10 - innings.Wickets} wickets!";
                innings.IsCompleted = true;
                if (striker != null && !isWicket) striker.IsBatting = false;
                var nonStriker = innings.Scorecard.Batsmen.FirstOrDefault(b => b.Name == _nonStrikerName);
                if (nonStriker != null) nonStriker.IsBatting = false;
            }
            else if (innings.Wickets >= 10)
            {
                match.Status = "Completed";
                match.StatusMessage = $"Australia won by {target - 1 - innings.Runs} runs!";
                innings.IsCompleted = true;
            }
            else if (ballsRemaining <= 0)
            {
                match.Status = "Completed";
                if (innings.Runs == target - 1)
                {
                    match.StatusMessage = "Match Tied!";
                }
                else
                {
                    match.StatusMessage = $"Australia won by {target - 1 - innings.Runs} runs!";
                }
                innings.IsCompleted = true;
                if (striker != null) striker.IsBatting = false;
                var nonStriker = innings.Scorecard.Batsmen.FirstOrDefault(b => b.Name == _nonStrikerName);
                if (nonStriker != null) nonStriker.IsBatting = false;
            }
            else
            {
                match.StatusMessage = $"India need {runsNeeded} runs from {ballsRemaining} balls";
            }

            // Strike rotation on odd runs
            if (!isWicket && (runs == 1 || runs == 3))
            {
                var temp = _strikerName;
                _strikerName = _nonStrikerName;
                _nonStrikerName = temp;
            }

            // Over completion checks
            if (ballsInOver == 0 && match.Status == "Live")
            {
                // End of Over strike rotation
                var temp = _strikerName;
                _strikerName = _nonStrikerName;
                _nonStrikerName = temp;

                // Switch Bowlers
                if (bowler != null) bowler.IsBowling = false;

                var availableBowlerNames = innings.Scorecard.Bowlers.Select(b => b.Name).ToList();
                string nextBowlerName = availableBowlerNames.FirstOrDefault(name => name != _currentBowlerName && name != _previousBowlerName) ?? _previousBowlerName;

                _previousBowlerName = _currentBowlerName;
                _currentBowlerName = nextBowlerName;

                var newBowler = innings.Scorecard.Bowlers.FirstOrDefault(b => b.Name == _currentBowlerName);
                if (newBowler != null) newBowler.IsBowling = true;

                commentaryText += $" [End of Over. Bowler change: {_currentBowlerName} comes into the attack.]";
            }

            // Save to DB
            var commentaryEntry = new CommentaryEntry
            {
                Id = Guid.NewGuid().ToString(),
                MatchId = match.Id,
                Over = nextOverValue,
                Batsman = isWicket ? _strikerName : (runs == 1 || runs == 3 ? _nonStrikerName : _strikerName),
                Bowler = _currentBowlerName,
                Runs = runs,
                IsWicket = isWicket,
                WicketDetail = wicketDetail,
                IsBoundary = isBoundary,
                BoundaryType = boundaryType,
                CommentaryText = commentaryText,
                Timestamp = DateTime.UtcNow
            };

            context.CommentaryEntries.Add(commentaryEntry);
            context.SaveChanges();

            // Broadcast Updates via SignalR
            await _hubContext.Clients.All.SendAsync("MatchUpdate", match);
            await _hubContext.Clients.Group(match.Id).SendAsync("CommentaryUpdate", commentaryEntry);

            _logger.LogInformation("Simulated ball {Ball}: score={Runs}/{Wickets} in {Overs} overs (DB Updated)", nextOverValue, innings.Runs, innings.Wickets, nextOverValue);
        }

        private void ResetDatabaseData(CricketDbContext context)
        {
            try
            {
                context.CommentaryEntries.ExecuteDelete();
                context.FallOfWickets.ExecuteDelete();
                context.BatsmanScores.ExecuteDelete();
                context.BowlerScores.ExecuteDelete();
                context.Scorecards.ExecuteDelete();
                context.Innings.ExecuteDelete();
                context.Matches.ExecuteDelete();
                context.Teams.ExecuteDelete();
                context.SaveChanges();

                DbInitializer.Initialize(context);
                
                _strikerName = string.Empty;
                _nonStrikerName = string.Empty;
                _currentBowlerName = string.Empty;
                _previousBowlerName = string.Empty;
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "Error resetting database data in seeder.");
            }
        }

        private static int ConvertOversToBalls(double overs)
        {
            int completedOvers = (int)overs;
            int ballsInCurrentOver = (int)Math.Round((overs - completedOvers) * 10);
            return (completedOvers * 6) + ballsInCurrentOver;
        }
    }
}
