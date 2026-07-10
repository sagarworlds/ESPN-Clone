using System;
using System.Collections.Generic;

namespace CricketPortal.API.Models
{
    public class Team
    {
        public string ShortName { get; set; } = string.Empty; // Primary Key
        public string Name { get; set; } = string.Empty;
        public string LogoUrl { get; set; } = string.Empty;
    }

    public class BatsmanScore
    {
        public int Id { get; set; } // Primary Key
        public string Name { get; set; } = string.Empty;
        public int Runs { get; set; }
        public int Balls { get; set; }
        public int Fours { get; set; }
        public int Sixes { get; set; }
        public string Dismissal { get; set; } = "not out";
        public bool IsBatting { get; set; }
        public int BattingOrder { get; set; }
        public double StrikeRate => Balls > 0 ? Math.Round((double)Runs / Balls * 100, 2) : 0;
    }

    public class BowlerScore
    {
        public int Id { get; set; } // Primary Key
        public string Name { get; set; } = string.Empty;
        public double Overs { get; set; }
        public int Maidens { get; set; }
        public int Runs { get; set; }
        public int Wickets { get; set; }
        public bool IsBowling { get; set; }
        public double Economy => Overs > 0 ? Math.Round((double)Runs / ConvertOversToBalls(Overs) * 6, 2) : 0;

        private static int ConvertOversToBalls(double overs)
        {
            int completedOvers = (int)overs;
            int ballsInCurrentOver = (int)Math.Round((overs - completedOvers) * 10);
            return (completedOvers * 6) + ballsInCurrentOver;
        }
    }

    public class Extras
    {
        public int Wides { get; set; }
        public int NoBalls { get; set; }
        public int LegByes { get; set; }
        public int Byes { get; set; }
        public int Total => Wides + NoBalls + LegByes + Byes;
    }

    public class FallOfWicket
    {
        public int Id { get; set; } // Primary Key
        public int WicketNumber { get; set; }
        public int Score { get; set; }
        public double Overs { get; set; }
        public string BatsmanName { get; set; } = string.Empty;
    }

    public class Scorecard
    {
        public int InningsId { get; set; } // Primary Key & Foreign Key to Innings
        public List<BatsmanScore> Batsmen { get; set; } = new();
        public List<BowlerScore> Bowlers { get; set; } = new();
        public Extras Extras { get; set; } = new();
        public List<FallOfWicket> FallOfWickets { get; set; } = new();
    }

    public class Innings
    {
        public int Id { get; set; } // Primary Key
        public string MatchId { get; set; } = string.Empty; // Foreign Key to Match
        public int InningsNumber { get; set; }
        public string BattingTeamShortName { get; set; } = string.Empty;
        public string BowlingTeamShortName { get; set; } = string.Empty;
        public int Runs { get; set; }
        public int Wickets { get; set; }
        public double Overs { get; set; }
        public bool IsCompleted { get; set; }
        public Scorecard Scorecard { get; set; } = new();
    }

    public class Match
    {
        public string Id { get; set; } = string.Empty; // Primary Key
        public Team Team1 { get; set; } = new();
        public Team Team2 { get; set; } = new();
        public string TossWinner { get; set; } = string.Empty;
        public string TossDecision { get; set; } = string.Empty; // "bat" or "bowl"
        public string SeriesName { get; set; } = string.Empty;
        public string Venue { get; set; } = string.Empty;
        public string MatchType { get; set; } = "T20"; // "Test", "ODI", "T20"
        public string Status { get; set; } = "Upcoming"; // "Live", "Upcoming", "Completed"
        public string StatusMessage { get; set; } = string.Empty;
        public int OversLimit { get; set; } = 20;
        public List<Innings> Innings { get; set; } = new();
        public int CurrentInningsIndex { get; set; } = -1;
    }

    public class CommentaryEntry
    {
        public string Id { get; set; } = string.Empty; // Primary Key
        public string MatchId { get; set; } = string.Empty; // Foreign Key to Match
        public double Over { get; set; }
        public string Batsman { get; set; } = string.Empty;
        public string Bowler { get; set; } = string.Empty;
        public int Runs { get; set; }
        public bool IsWicket { get; set; }
        public string WicketDetail { get; set; } = string.Empty;
        public bool IsBoundary { get; set; }
        public int BoundaryType { get; set; } // 4 or 6
        public string CommentaryText { get; set; } = string.Empty;
        public DateTime Timestamp { get; set; } = DateTime.UtcNow;
    }
}
