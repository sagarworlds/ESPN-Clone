using System;
using System.Collections.Generic;
using System.Linq;
using Microsoft.EntityFrameworkCore;
using CricketPortal.API.Models;
using CricketPortal.API.Services;

namespace CricketPortal.API.Data
{
    public static class DbInitializer
    {
        public static void Initialize(CricketDbContext context)
        {
            // Apply migrations automatically
            context.Database.Migrate();

            // Look for any matches. If database already has matches, don't seed matches.
            if (!context.Matches.Any())
            {
                // Seed Teams
                var ind = new Team { Name = "India", ShortName = "IND", LogoUrl = "https://flagcdn.com/w80/in.png" };
                var aus = new Team { Name = "Australia", ShortName = "AUS", LogoUrl = "https://flagcdn.com/w80/au.png" };
                var eng = new Team { Name = "England", ShortName = "ENG", LogoUrl = "https://flagcdn.com/w80/gb.png" };
                var nz = new Team { Name = "New Zealand", ShortName = "NZ", LogoUrl = "https://flagcdn.com/w80/nz.png" };
                var rsa = new Team { Name = "South Africa", ShortName = "RSA", LogoUrl = "https://flagcdn.com/w80/za.png" };
                var pak = new Team { Name = "Pakistan", ShortName = "PAK", LogoUrl = "https://flagcdn.com/w80/pk.png" };

                context.Teams.AddRange(ind, aus, eng, nz, rsa, pak);
                context.SaveChanges();

                // Seed Matches
                var liveMatch = new Match
                {
                    Id = "ind-aus-2026",
                    Team1 = aus,
                    Team2 = ind,
                    TossWinner = "India",
                    TossDecision = "bowl",
                    SeriesName = "India tour of Australia, 2026 - T20 Series",
                    Venue = "Melbourne Cricket Ground, Melbourne",
                    MatchType = "T20",
                    Status = "Live",
                    StatusMessage = "India need 48 runs in 30 balls",
                    OversLimit = 20,
                    CurrentInningsIndex = 1
                };

                var innings1 = new Innings
                {
                    InningsNumber = 1,
                    BattingTeamShortName = "AUS",
                    BowlingTeamShortName = "IND",
                    Runs = 182,
                    Wickets = 6,
                    Overs = 20.0,
                    IsCompleted = true
                };

                innings1.Scorecard.Batsmen = new List<BatsmanScore>
                {
                    new() { Name = "Travis Head", Runs = 45, Balls = 28, Fours = 5, Sixes = 2, Dismissal = "c Rahul b Bumrah", IsBatting = false, BattingOrder = 1 },
                    new() { Name = "David Warner", Runs = 34, Balls = 20, Fours = 4, Sixes = 1, Dismissal = "b Siraj", IsBatting = false, BattingOrder = 2 },
                    new() { Name = "Mitchell Marsh", Runs = 12, Balls = 10, Fours = 1, Sixes = 0, Dismissal = "c Kohli b Patel", IsBatting = false, BattingOrder = 3 },
                    new() { Name = "Glenn Maxwell", Runs = 55, Balls = 30, Fours = 3, Sixes = 4, Dismissal = "c Jadeja b Bumrah", IsBatting = false, BattingOrder = 4 },
                    new() { Name = "Marcus Stoinis", Runs = 18, Balls = 15, Fours = 1, Sixes = 1, Dismissal = "not out", IsBatting = false, BattingOrder = 5 },
                    new() { Name = "Matthew Wade", Runs = 8, Balls = 9, Fours = 0, Sixes = 0, Dismissal = "run out (Jadeja)", IsBatting = false, BattingOrder = 6 },
                    new() { Name = "Pat Cummins", Runs = 4, Balls = 8, Fours = 0, Sixes = 0, Dismissal = "c Pandya b Arshdeep", IsBatting = false, BattingOrder = 7 },
                    new() { Name = "Mitchell Starc", Runs = 1, Balls = 1, Fours = 0, Sixes = 0, Dismissal = "not out", IsBatting = false, BattingOrder = 8 }
                };

                innings1.Scorecard.Bowlers = new List<BowlerScore>
                {
                    new() { Name = "Jasprit Bumrah", Overs = 4.0, Maidens = 0, Runs = 28, Wickets = 2 },
                    new() { Name = "Mohammed Siraj", Overs = 4.0, Maidens = 0, Runs = 42, Wickets = 1 },
                    new() { Name = "Arshdeep Singh", Overs = 4.0, Maidens = 0, Runs = 35, Wickets = 1 },
                    new() { Name = "Axar Patel", Overs = 4.0, Maidens = 0, Runs = 31, Wickets = 1 },
                    new() { Name = "Ravindra Jadeja", Overs = 4.0, Maidens = 0, Runs = 41, Wickets = 0 }
                };

                innings1.Scorecard.Extras = new Extras { Wides = 3, NoBalls = 1, LegByes = 1, Byes = 0 };

                innings1.Scorecard.FallOfWickets = new List<FallOfWicket>
                {
                    new() { WicketNumber = 1, Score = 55, Overs = 6.2, BatsmanName = "David Warner" },
                    new() { WicketNumber = 2, Score = 78, Overs = 8.5, BatsmanName = "Mitchell Marsh" },
                    new() { WicketNumber = 3, Score = 110, Overs = 12.1, BatsmanName = "Travis Head" },
                    new() { WicketNumber = 4, Score = 160, Overs = 17.3, BatsmanName = "Glenn Maxwell" },
                    new() { WicketNumber = 5, Score = 175, Overs = 18.9, BatsmanName = "Matthew Wade" },
                    new() { WicketNumber = 6, Score = 181, Overs = 19.5, BatsmanName = "Pat Cummins" }
                };

                var innings2 = new Innings
                {
                    InningsNumber = 2,
                    BattingTeamShortName = "IND",
                    BowlingTeamShortName = "AUS",
                    Runs = 135,
                    Wickets = 3,
                    Overs = 15.0,
                    IsCompleted = false
                };

                innings2.Scorecard.Batsmen = new List<BatsmanScore>
                {
                    new() { Name = "Yashasvi Jaiswal", Runs = 15, Balls = 12, Fours = 2, Sixes = 0, Dismissal = "c Starc b Hazlewood", IsBatting = false, BattingOrder = 1 },
                    new() { Name = "Rohit Sharma", Runs = 30, Balls = 22, Fours = 3, Sixes = 1, Dismissal = "c Head b Cummins", IsBatting = false, BattingOrder = 2 },
                    new() { Name = "Virat Kohli", Runs = 52, Balls = 35, Fours = 4, Sixes = 1, Dismissal = "not out", IsBatting = true, BattingOrder = 3 },
                    new() { Name = "Suryakumar Yadav", Runs = 12, Balls = 10, Fours = 1, Sixes = 0, Dismissal = "lbw b Zampa", IsBatting = false, BattingOrder = 4 },
                    new() { Name = "Hardik Pandya", Runs = 18, Balls = 11, Fours = 1, Sixes = 1, Dismissal = "not out", IsBatting = true, BattingOrder = 5 },
                    new() { Name = "Rishabh Pant", Runs = 0, Balls = 0, Fours = 0, Sixes = 0, Dismissal = "yet to bat", IsBatting = false, BattingOrder = 6 },
                    new() { Name = "Ravindra Jadeja", Runs = 0, Balls = 0, Fours = 0, Sixes = 0, Dismissal = "yet to bat", IsBatting = false, BattingOrder = 7 },
                    new() { Name = "Axar Patel", Runs = 0, Balls = 0, Fours = 0, Sixes = 0, Dismissal = "yet to bat", IsBatting = false, BattingOrder = 8 },
                    new() { Name = "Jasprit Bumrah", Runs = 0, Balls = 0, Fours = 0, Sixes = 0, Dismissal = "yet to bat", IsBatting = false, BattingOrder = 9 },
                    new() { Name = "Arshdeep Singh", Runs = 0, Balls = 0, Fours = 0, Sixes = 0, Dismissal = "yet to bat", IsBatting = false, BattingOrder = 10 },
                    new() { Name = "Mohammed Siraj", Runs = 0, Balls = 0, Fours = 0, Sixes = 0, Dismissal = "yet to bat", IsBatting = false, BattingOrder = 11 }
                };

                innings2.Scorecard.Bowlers = new List<BowlerScore>
                {
                    new() { Name = "Mitchell Starc", Overs = 3.0, Maidens = 0, Runs = 28, Wickets = 0, IsBowling = false },
                    new() { Name = "Josh Hazlewood", Overs = 3.0, Maidens = 0, Runs = 25, Wickets = 1, IsBowling = false },
                    new() { Name = "Pat Cummins", Overs = 3.0, Maidens = 0, Runs = 32, Wickets = 1, IsBowling = true },
                    new() { Name = "Adam Zampa", Overs = 4.0, Maidens = 0, Runs = 30, Wickets = 1, IsBowling = false },
                    new() { Name = "Glenn Maxwell", Overs = 2.0, Maidens = 0, Runs = 18, Wickets = 0, IsBowling = false }
                };

                innings2.Scorecard.Extras = new Extras { Wides = 5, NoBalls = 1, LegByes = 2, Byes = 0 };

                innings2.Scorecard.FallOfWickets = new List<FallOfWicket>
                {
                    new() { WicketNumber = 1, Score = 35, Overs = 4.2, BatsmanName = "Yashasvi Jaiswal" },
                    new() { WicketNumber = 2, Score = 82, Overs = 9.4, BatsmanName = "Rohit Sharma" },
                    new() { WicketNumber = 3, Score = 112, Overs = 12.5, BatsmanName = "Suryakumar Yadav" }
                };

                liveMatch.Innings.Add(innings1);
                liveMatch.Innings.Add(innings2);

                var upcomingMatch = new Match
                {
                    Id = "eng-nz-2026",
                    Team1 = eng,
                    Team2 = nz,
                    SeriesName = "New Zealand tour of England, 2026",
                    Venue = "Lord's, London",
                    MatchType = "ODI",
                    Status = "Upcoming",
                    StatusMessage = "Match starts July 15 at 15:00 Local Time",
                    OversLimit = 50
                };

                var completedMatch = new Match
                {
                    Id = "rsa-pak-2026",
                    Team1 = pak,
                    Team2 = rsa,
                    TossWinner = "South Africa",
                    TossDecision = "bowl",
                    SeriesName = "Pakistan tour of South Africa, 2026",
                    Venue = "SuperSport Park, Centurion",
                    MatchType = "T20",
                    Status = "Completed",
                    StatusMessage = "South Africa won by 6 wickets",
                    OversLimit = 20,
                    CurrentInningsIndex = 1
                };

                var completedInnings1 = new Innings
                {
                    InningsNumber = 1,
                    BattingTeamShortName = "PAK",
                    BowlingTeamShortName = "RSA",
                    Runs = 165,
                    Wickets = 8,
                    Overs = 20.0,
                    IsCompleted = true
                };
                completedInnings1.Scorecard.Batsmen = new List<BatsmanScore>
                {
                    new() { Name = "Babar Azam", Runs = 62, Balls = 45, Fours = 6, Sixes = 1, Dismissal = "c de Kock b Rabada", BattingOrder = 1 },
                    new() { Name = "Mohammad Rizwan", Runs = 18, Balls = 14, Fours = 2, Sixes = 0, Dismissal = "b Jansen", BattingOrder = 2 },
                    new() { Name = "Fakhar Zaman", Runs = 35, Balls = 25, Fours = 3, Sixes = 1, Dismissal = "c Miller b Coetzee", BattingOrder = 3 }
                };
                completedInnings1.Scorecard.Bowlers = new List<BowlerScore>
                {
                    new() { Name = "Kagiso Rabada", Overs = 4.0, Runs = 28, Wickets = 3 },
                    new() { Name = "Marco Jansen", Overs = 4.0, Runs = 35, Wickets = 2 },
                    new() { Name = "Gerald Coetzee", Overs = 4.0, Runs = 30, Wickets = 1 }
                };
                completedInnings1.Scorecard.Extras = new Extras { Wides = 4, NoBalls = 1 };

                var completedInnings2 = new Innings
                {
                    InningsNumber = 2,
                    BattingTeamShortName = "RSA",
                    BowlingTeamShortName = "PAK",
                    Runs = 169,
                    Wickets = 4,
                    Overs = 18.4,
                    IsCompleted = true
                };
                completedInnings2.Scorecard.Batsmen = new List<BatsmanScore>
                {
                    new() { Name = "Quinton de Kock", Runs = 42, Balls = 28, Fours = 4, Sixes = 2, Dismissal = "c Shaheen b Rauf", BattingOrder = 1 },
                    new() { Name = "Reeza Hendricks", Runs = 55, Balls = 38, Fours = 6, Sixes = 1, Dismissal = "b Shadab", BattingOrder = 2 },
                    new() { Name = "Aiden Markram", Runs = 31, Balls = 20, Fours = 2, Sixes = 1, Dismissal = "not out", BattingOrder = 3 },
                    new() { Name = "David Miller", Runs = 22, Balls = 15, Fours = 1, Sixes = 1, Dismissal = "not out", BattingOrder = 4 }
                };
                completedInnings2.Scorecard.Bowlers = new List<BowlerScore>
                {
                    new() { Name = "Shaheen Afridi", Overs = 4.0, Runs = 32, Wickets = 1 },
                    new() { Name = "Haris Rauf", Overs = 3.4, Runs = 40, Wickets = 1 },
                    new() { Name = "Shadab Khan", Overs = 4.0, Runs = 26, Wickets = 1 }
                };
                completedInnings2.Scorecard.Extras = new Extras { Wides = 3 };

                completedMatch.Innings.Add(completedInnings1);
                completedMatch.Innings.Add(completedInnings2);

                context.Matches.AddRange(liveMatch, upcomingMatch, completedMatch);
                context.SaveChanges();

                // Seed initial commentaries
                var commentaries = new List<CommentaryEntry>
                {
                    new() { Id = Guid.NewGuid().ToString(), MatchId = "ind-aus-2026", Over = 15.0, Batsman = "Virat Kohli", Bowler = "Pat Cummins", Runs = 1, CommentaryText = "Single to end the over. Guided down to third man for a quick run. Safe cricket.", Timestamp = DateTime.UtcNow.AddMinutes(-1) },
                    new() { Id = Guid.NewGuid().ToString(), MatchId = "ind-aus-2026", Over = 14.5, Batsman = "Hardik Pandya", Bowler = "Pat Cummins", Runs = 6, IsBoundary = true, BoundaryType = 6, CommentaryText = "SIX! That's a monster! Cummins pitches it short and Hardik gets into position early, pulling it high and deep over deep square leg.", Timestamp = DateTime.UtcNow.AddMinutes(-1.5) },
                    new() { Id = Guid.NewGuid().ToString(), MatchId = "ind-aus-2026", Over = 14.4, Batsman = "Hardik Pandya", Bowler = "Pat Cummins", Runs = 0, CommentaryText = "Good length, angled in, defended towards mid-on. No run.", Timestamp = DateTime.UtcNow.AddMinutes(-2) }
                };

                context.CommentaryEntries.AddRange(commentaries);
                context.SaveChanges();
            }

            // Seed Scraping Jobs
            if (!context.ScrapeJobs.Any())
            {
                var scrapingJobs = new List<ScrapeJob>
                {
                    new() { Name = "Live Scores", CronExpression = "*/1 * * * *", IsActive = true, NextRunTime = DateTime.UtcNow },
                    new() { Name = "Live Commentary", CronExpression = "*/2 * * * *", IsActive = true, NextRunTime = DateTime.UtcNow.AddMinutes(2) },
                    new() { Name = "News Scraper", CronExpression = "0 * * * *", IsActive = true, NextRunTime = DateTime.UtcNow.AddHours(1) }
                };

                context.ScrapeJobs.AddRange(scrapingJobs);
                context.SaveChanges();
            }

            // Seed Default Users
            if (!context.Users.Any())
            {
                var users = new List<User>
                {
                    new() { Username = "admin", Email = "admin@cricinfo.com", PasswordHash = PasswordHasher.HashPassword("adminPassword123"), Role = "Administrator" },
                    new() { Username = "editor", Email = "editor@cricinfo.com", PasswordHash = PasswordHasher.HashPassword("editorPassword123"), Role = "Editor" },
                    new() { Username = "user", Email = "user@cricinfo.com", PasswordHash = PasswordHasher.HashPassword("userPassword123"), Role = "RegisteredUser" }
                };

                context.Users.AddRange(users);
                context.SaveChanges();
            }

            // Seed Players & Stats
            if (!context.Players.Any())
            {
                var players = new List<Player>
                {
                    new()
                    {
                        FullName = "Virat Kohli",
                        BirthDate = new DateTime(1988, 11, 5),
                        BirthPlace = "Delhi, India",
                        BattingStyle = "Right-hand bat",
                        BowlingStyle = "Right-arm medium",
                        PlayerRole = "Batsman",
                        BioDescription = "Virat Kohli is an Indian international cricketer and former captain of the Indian national team. Widely regarded as one of the greatest batsmen in the history of the sport, he plays as a right-handed batsman for RCB in the IPL and Delhi in domestic cricket.",
                        ImageUrl = "https://api.dicebear.com/7.x/adventurer/svg?seed=Virat",
                        TeamShortName = "IND",
                        Stats = new List<PlayerStats>
                        {
                            new() { MatchFormat = "Test", Matches = 113, Innings = 191, Runs = 8848, HighestScore = 254, HighestScoreNotOut = true, Average = 49.15, StrikeRate = 55.56, Hundreds = 29, Fifties = 30, Fours = 992, Sixes = 26 },
                            new() { MatchFormat = "ODI", Matches = 292, Innings = 283, Runs = 13848, HighestScore = 183, HighestScoreNotOut = false, Average = 58.67, StrikeRate = 93.54, Hundreds = 50, Fifties = 72, Fours = 1294, Sixes = 151 },
                            new() { MatchFormat = "T20", Matches = 125, Innings = 117, Runs = 4188, HighestScore = 122, HighestScoreNotOut = true, Average = 48.69, StrikeRate = 137.04, Hundreds = 1, Fifties = 37, Fours = 361, Sixes = 117 }
                        }
                    },
                    new()
                    {
                        FullName = "Hardik Pandya",
                        BirthDate = new DateTime(1993, 10, 11),
                        BirthPlace = "Choryasi, Gujarat, India",
                        BattingStyle = "Right-hand bat",
                        BowlingStyle = "Right-arm fast-medium",
                        PlayerRole = "Allrounder",
                        BioDescription = "Hardik Himanshu Pandya is an Indian international cricketer who plays for the Indian national cricket team. An all-rounder who bats right-handed and bowls right-arm fast-medium, he has captained IPL franchises and led India in limited-overs formats.",
                        ImageUrl = "https://api.dicebear.com/7.x/adventurer/svg?seed=Hardik",
                        TeamShortName = "IND",
                        Stats = new List<PlayerStats>
                        {
                            new() { MatchFormat = "ODI", Matches = 86, Innings = 61, Runs = 1769, HighestScore = 92, HighestScoreNotOut = true, Average = 34.01, StrikeRate = 110.35, Hundreds = 0, Fifties = 11, Fours = 131, Sixes = 75, Wickets = 84, BestBowlingWickets = 4, BestBowlingRuns = 24, BowlingAverage = 35.60, Economy = 5.56, BowlingStrikeRate = 38.30 },
                            new() { MatchFormat = "T20", Matches = 100, Innings = 72, Runs = 1438, HighestScore = 71, HighestScoreNotOut = true, Average = 25.43, StrikeRate = 139.55, Hundreds = 0, Fifties = 4, Fours = 105, Sixes = 68, Wickets = 86, BestBowlingWickets = 4, BestBowlingRuns = 16, BowlingAverage = 25.64, Economy = 8.12, BowlingStrikeRate = 18.90 }
                        }
                    },
                    new()
                    {
                        FullName = "Pat Cummins",
                        BirthDate = new DateTime(1993, 5, 8),
                        BirthPlace = "Westmead, NSW, Australia",
                        BattingStyle = "Right-hand bat",
                        BowlingStyle = "Right-arm fast",
                        PlayerRole = "Bowler",
                        BioDescription = "Patrick James Cummins is an Australian international cricketer who captains the Australian national cricket team in Test and ODI formats. Regarded as one of the premier fast bowlers in modern cricket, Cummins led Australia to victories in the 2023 World Test Championship and World Cup.",
                        ImageUrl = "https://api.dicebear.com/7.x/adventurer/svg?seed=Pat",
                        TeamShortName = "AUS",
                        Stats = new List<PlayerStats>
                        {
                            new() { MatchFormat = "Test", Matches = 62, Innings = 90, Runs = 1250, HighestScore = 63, HighestScoreNotOut = false, Average = 15.62, StrikeRate = 42.10, Hundreds = 0, Fifties = 2, Wickets = 269, BestBowlingWickets = 6, BestBowlingRuns = 23, BowlingAverage = 22.50, Economy = 3.10, BowlingStrikeRate = 43.50, FiveWickets = 12 },
                            new() { MatchFormat = "ODI", Matches = 88, Innings = 50, Runs = 450, HighestScore = 36, HighestScoreNotOut = false, Average = 11.20, StrikeRate = 72.40, Hundreds = 0, Fifties = 0, Wickets = 141, BestBowlingWickets = 5, BestBowlingRuns = 70, BowlingAverage = 28.67, Economy = 5.21, BowlingStrikeRate = 32.90, FiveWickets = 1 },
                            new() { MatchFormat = "T20", Matches = 55, Innings = 20, Runs = 150, HighestScore = 21, HighestScoreNotOut = false, Average = 9.30, StrikeRate = 124.00, Hundreds = 0, Fifties = 0, Wickets = 62, BestBowlingWickets = 3, BestBowlingRuns = 15, BowlingAverage = 24.54, Economy = 7.42, BowlingStrikeRate = 19.80, FiveWickets = 0 }
                        }
                    },
                    new()
                    {
                        FullName = "Travis Head",
                        BirthDate = new DateTime(1993, 12, 18),
                        BirthPlace = "Adelaide, SA, Australia",
                        BattingStyle = "Left-hand bat",
                        BowlingStyle = "Right-arm offbreak",
                        PlayerRole = "Batsman",
                        BioDescription = "Travis Richard Head is an Australian international cricketer. He is a left-handed top-order batsman who is known for his aggressive style of play. He was key in Australia's World Cup 2023 and WTC final victories, scoring match-winning hundreds in both.",
                        ImageUrl = "https://api.dicebear.com/7.x/adventurer/svg?seed=Travis",
                        TeamShortName = "AUS",
                        Stats = new List<PlayerStats>
                        {
                            new() { MatchFormat = "Test", Matches = 49, Innings = 80, Runs = 3173, HighestScore = 175, HighestScoreNotOut = false, Average = 41.75, StrikeRate = 80.12, Hundreds = 7, Fifties = 16, Fours = 384, Sixes = 28 },
                            new() { MatchFormat = "ODI", Matches = 65, Innings = 61, Runs = 2458, HighestScore = 152, HighestScoreNotOut = false, Average = 43.12, StrikeRate = 104.22, Hundreds = 6, Fifties = 15, Fours = 274, Sixes = 49 },
                            new() { MatchFormat = "T20", Matches = 30, Innings = 28, Runs = 750, HighestScore = 91, HighestScoreNotOut = false, Average = 28.57, StrikeRate = 148.12, Hundreds = 0, Fifties = 4, Fours = 84, Sixes = 32 }
                        }
                    }
                };

                context.Players.AddRange(players);
                context.SaveChanges();
            }

            // Seed News Articles
            if (!context.NewsArticles.Any())
            {
                var articles = new List<NewsArticle>
                {
                    new()
                    {
                        Title = "Kohli registers 50th half-century in Australia series",
                        Content = "Virat Kohli anchored India's chase at the MCG, bringing up his 50th half-century in style. Facing a formidable Australian attack, Kohli combined patience with aggression to guide India to safety. His innings was filled with gorgeous cover drives and flick shots, keeping the scorers busy and the MCG crowd captivated. Head Coach Gautam Gambhir praised Kohli's maturity under pressure, saying, 'Virat knows how to construct an innings at crucial junctures. This was a classic test of character.'",
                        Category = "Featured",
                        Author = "Siddharth Monga",
                        ImageUrl = "https://images.unsplash.com/photo-1540747737956-378724044432?w=500&auto=format&fit=crop&q=60",
                        PublishedAt = DateTime.UtcNow.AddHours(-2)
                    },
                    new()
                    {
                        Title = "Starc hints at bowling changes for Melbourne T20",
                        Content = "Mitchell Starc has indicated that Australia might rotate their fast bowlers for the upcoming T20 clash in Melbourne. With back-to-back matches scheduled, keeping the pacers fresh is a top priority. Starc noted that Pat Cummins and Josh Hazlewood have bowled long spells and could be rested, making way for Sean Abbott and Spencer Johnson. 'We have a deep squad and it's essential we manage workloads,' Starc told reporters at the MCG.",
                        Category = "Match Preview",
                        Author = "Alex Malcolm",
                        ImageUrl = "https://images.unsplash.com/photo-1531415074968-036ba1b575da?w=500&auto=format&fit=crop&q=60",
                        PublishedAt = DateTime.UtcNow.AddHours(-5)
                    },
                    new()
                    {
                        Title = "MCG curator prepares balanced deck for final showdown",
                        Content = "The head curator of the Melbourne Cricket Ground has promised a pitch that offers an equal contest between bat and ball. Speaking to media, he highlighted that the pitch has a light grass covering to assist pacers early on, but will flatten out to allow free-flowing strokeplay as the match progresses. 'We want a deck that challenges both batsmen and bowlers. Spinners might get purchase on Day 3 or later during the longer format, but for the T20, it'll stay true,' he added.",
                        Category = "Pitch Report",
                        Author = "Andrew McGlashan",
                        ImageUrl = "https://images.unsplash.com/photo-1508098682722-e99c43a406b2?w=500&auto=format&fit=crop&q=60",
                        PublishedAt = DateTime.UtcNow.AddDays(-1)
                    }
                };

                context.NewsArticles.AddRange(articles);
                context.SaveChanges();
            }
        }
    }
}
