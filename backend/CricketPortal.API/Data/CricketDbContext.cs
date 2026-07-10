using Microsoft.EntityFrameworkCore;
using CricketPortal.API.Models;

namespace CricketPortal.API.Data
{
    public class CricketDbContext : DbContext
    {
        public CricketDbContext(DbContextOptions<CricketDbContext> options) : base(options)
        {
        }

        public DbSet<Team> Teams { get; set; }
        public DbSet<Match> Matches { get; set; }
        public DbSet<Innings> Innings { get; set; }
        public DbSet<Scorecard> Scorecards { get; set; }
        public DbSet<BatsmanScore> BatsmanScores { get; set; }
        public DbSet<BowlerScore> BowlerScores { get; set; }
        public DbSet<FallOfWicket> FallOfWickets { get; set; }
        public DbSet<CommentaryEntry> CommentaryEntries { get; set; }
        
        // Scraping Tables
        public DbSet<ScrapeJob> ScrapeJobs { get; set; }
        public DbSet<ScrapeLog> ScrapeLogs { get; set; }
        public DbSet<ScrapeError> ScrapeErrors { get; set; }

        // User Account Tables
        public DbSet<User> Users { get; set; }

        // Player Modules Tables
        public DbSet<Player> Players { get; set; }
        public DbSet<PlayerStats> PlayerStats { get; set; }

        // News Tables
        public DbSet<NewsArticle> NewsArticles { get; set; }

        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            base.OnModelCreating(modelBuilder);

            // Team Mappings
            modelBuilder.Entity<Team>()
                .HasKey(t => t.ShortName);

            // Match Mappings
            modelBuilder.Entity<Match>()
                .HasKey(m => m.Id);

            // Configure Team relationships on Match
            modelBuilder.Entity<Match>()
                .HasOne(m => m.Team1)
                .WithMany()
                .HasForeignKey("Team1ShortName")
                .OnDelete(DeleteBehavior.Restrict);

            modelBuilder.Entity<Match>()
                .HasOne(m => m.Team2)
                .WithMany()
                .HasForeignKey("Team2ShortName")
                .OnDelete(DeleteBehavior.Restrict);

            // Innings Mappings
            modelBuilder.Entity<Innings>()
                .HasKey(i => i.Id);

            modelBuilder.Entity<Innings>()
                .HasOne<Match>()
                .WithMany(m => m.Innings)
                .HasForeignKey(i => i.MatchId)
                .OnDelete(DeleteBehavior.Cascade);

            // 1-to-1 Relationship between Innings and Scorecard
            modelBuilder.Entity<Innings>()
                .HasOne(i => i.Scorecard)
                .WithOne()
                .HasForeignKey<Scorecard>(s => s.InningsId)
                .OnDelete(DeleteBehavior.Cascade);

            // Scorecard Mappings
            modelBuilder.Entity<Scorecard>()
                .HasKey(s => s.InningsId);

            // Extras owned type flat columns inside Scorecard table
            modelBuilder.Entity<Scorecard>().OwnsOne(s => s.Extras, extras =>
            {
                extras.Property(e => e.Wides).HasColumnName("ExtrasWides");
                extras.Property(e => e.NoBalls).HasColumnName("ExtrasNoBalls");
                extras.Property(e => e.LegByes).HasColumnName("ExtrasLegByes");
                extras.Property(e => e.Byes).HasColumnName("ExtrasByes");
            });

            // Scorecard Collections configuration
            modelBuilder.Entity<Scorecard>()
                .HasMany(s => s.Batsmen)
                .WithOne()
                .HasForeignKey("ScorecardId")
                .OnDelete(DeleteBehavior.Cascade);

            modelBuilder.Entity<Scorecard>()
                .HasMany(s => s.Bowlers)
                .WithOne()
                .HasForeignKey("ScorecardId")
                .OnDelete(DeleteBehavior.Cascade);

            modelBuilder.Entity<Scorecard>()
                .HasMany(s => s.FallOfWickets)
                .WithOne()
                .HasForeignKey("ScorecardId")
                .OnDelete(DeleteBehavior.Cascade);

            // Commentary Mappings
            modelBuilder.Entity<CommentaryEntry>()
                .HasKey(c => c.Id);

            modelBuilder.Entity<CommentaryEntry>()
                .HasOne<Match>()
                .WithMany()
                .HasForeignKey(c => c.MatchId)
                .OnDelete(DeleteBehavior.Cascade);

            // Scraping Jobs Mappings
            modelBuilder.Entity<ScrapeJob>()
                .HasKey(j => j.Name);

            // User Mappings
            modelBuilder.Entity<User>()
                .HasKey(u => u.Id);
            modelBuilder.Entity<User>()
                .HasIndex(u => u.Username)
                .IsUnique();

            // Player Mappings
            modelBuilder.Entity<Player>()
                .HasKey(p => p.Id);
            modelBuilder.Entity<Player>()
                .HasOne<Team>()
                .WithMany()
                .HasForeignKey(p => p.TeamShortName)
                .OnDelete(DeleteBehavior.Restrict);

            // PlayerStats Mappings
            modelBuilder.Entity<PlayerStats>()
                .HasKey(ps => ps.Id);
            modelBuilder.Entity<PlayerStats>()
                .HasOne<Player>()
                .WithMany(p => p.Stats)
                .HasForeignKey(ps => ps.PlayerId)
                .OnDelete(DeleteBehavior.Cascade);

            // News Mappings
            modelBuilder.Entity<NewsArticle>()
                .HasKey(n => n.Id);
        }
    }
}
