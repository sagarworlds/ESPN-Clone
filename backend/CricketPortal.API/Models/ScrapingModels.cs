using System;

namespace CricketPortal.API.Models
{
    public class ScrapeJob
    {
        public string Name { get; set; } = string.Empty; // Primary Key, e.g., "Live Scores"
        public string CronExpression { get; set; } = string.Empty; // cron definition, e.g., "*/1 * * * *"
        public bool IsActive { get; set; } = true;
        public DateTime? LastRunTime { get; set; }
        public DateTime? NextRunTime { get; set; }
    }

    public class ScrapeLog
    {
        public int Id { get; set; }
        public string JobName { get; set; } = string.Empty;
        public bool Success { get; set; }
        public long DurationMs { get; set; }
        public string Message { get; set; } = string.Empty;
        public DateTime Timestamp { get; set; } = DateTime.UtcNow;
    }

    public class ScrapeError
    {
        public int Id { get; set; }
        public string JobName { get; set; } = string.Empty;
        public string ErrorMessage { get; set; } = string.Empty;
        public string StackTrace { get; set; } = string.Empty;
        public DateTime Timestamp { get; set; } = DateTime.UtcNow;
    }
}
