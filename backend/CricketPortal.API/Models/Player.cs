using System;
using System.Collections.Generic;

namespace CricketPortal.API.Models
{
    public class Player
    {
        public int Id { get; set; }
        public string FullName { get; set; } = string.Empty;
        public DateTime BirthDate { get; set; }
        public string BirthPlace { get; set; } = string.Empty;
        public string BattingStyle { get; set; } = string.Empty;
        public string BowlingStyle { get; set; } = string.Empty;
        public string PlayerRole { get; set; } = string.Empty; // e.g., "Batsman", "Allrounder", "Bowler"
        public string BioDescription { get; set; } = string.Empty;
        public string ImageUrl { get; set; } = string.Empty;
        public string TeamShortName { get; set; } = string.Empty; // Foreign Key to Team (ShortName)
        
        public List<PlayerStats> Stats { get; set; } = new();
    }

    public class PlayerStats
    {
        public int Id { get; set; }
        public int PlayerId { get; set; }
        public string MatchFormat { get; set; } = string.Empty; // "Test", "ODI", "T20"
        
        // Batting Stats
        public int Matches { get; set; }
        public int Innings { get; set; }
        public int Runs { get; set; }
        public int HighestScore { get; set; }
        public bool HighestScoreNotOut { get; set; }
        public double Average { get; set; }
        public double StrikeRate { get; set; }
        public int Hundreds { get; set; }
        public int Fifties { get; set; }
        public int Fours { get; set; }
        public int Sixes { get; set; }

        // Bowling Stats
        public int Wickets { get; set; }
        public int BestBowlingWickets { get; set; }
        public int BestBowlingRuns { get; set; }
        public double BowlingAverage { get; set; }
        public double Economy { get; set; }
        public double BowlingStrikeRate { get; set; }
        public int FiveWickets { get; set; }
    }
}
