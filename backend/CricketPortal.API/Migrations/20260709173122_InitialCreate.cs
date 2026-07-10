using System;
using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace CricketPortal.API.Migrations
{
    /// <inheritdoc />
    public partial class InitialCreate : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.CreateTable(
                name: "Teams",
                columns: table => new
                {
                    ShortName = table.Column<string>(type: "nvarchar(450)", nullable: false),
                    Name = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    LogoUrl = table.Column<string>(type: "nvarchar(max)", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_Teams", x => x.ShortName);
                });

            migrationBuilder.CreateTable(
                name: "Matches",
                columns: table => new
                {
                    Id = table.Column<string>(type: "nvarchar(450)", nullable: false),
                    Team1ShortName = table.Column<string>(type: "nvarchar(450)", nullable: false),
                    Team2ShortName = table.Column<string>(type: "nvarchar(450)", nullable: false),
                    TossWinner = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    TossDecision = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    SeriesName = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    Venue = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    MatchType = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    Status = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    StatusMessage = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    OversLimit = table.Column<int>(type: "int", nullable: false),
                    CurrentInningsIndex = table.Column<int>(type: "int", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_Matches", x => x.Id);
                    table.ForeignKey(
                        name: "FK_Matches_Teams_Team1ShortName",
                        column: x => x.Team1ShortName,
                        principalTable: "Teams",
                        principalColumn: "ShortName",
                        onDelete: ReferentialAction.Restrict);
                    table.ForeignKey(
                        name: "FK_Matches_Teams_Team2ShortName",
                        column: x => x.Team2ShortName,
                        principalTable: "Teams",
                        principalColumn: "ShortName",
                        onDelete: ReferentialAction.Restrict);
                });

            migrationBuilder.CreateTable(
                name: "CommentaryEntries",
                columns: table => new
                {
                    Id = table.Column<string>(type: "nvarchar(450)", nullable: false),
                    MatchId = table.Column<string>(type: "nvarchar(450)", nullable: false),
                    Over = table.Column<double>(type: "float", nullable: false),
                    Batsman = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    Bowler = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    Runs = table.Column<int>(type: "int", nullable: false),
                    IsWicket = table.Column<bool>(type: "bit", nullable: false),
                    WicketDetail = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    IsBoundary = table.Column<bool>(type: "bit", nullable: false),
                    BoundaryType = table.Column<int>(type: "int", nullable: false),
                    CommentaryText = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    Timestamp = table.Column<DateTime>(type: "datetime2", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_CommentaryEntries", x => x.Id);
                    table.ForeignKey(
                        name: "FK_CommentaryEntries_Matches_MatchId",
                        column: x => x.MatchId,
                        principalTable: "Matches",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Cascade);
                });

            migrationBuilder.CreateTable(
                name: "Innings",
                columns: table => new
                {
                    Id = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    MatchId = table.Column<string>(type: "nvarchar(450)", nullable: false),
                    InningsNumber = table.Column<int>(type: "int", nullable: false),
                    BattingTeamShortName = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    BowlingTeamShortName = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    Runs = table.Column<int>(type: "int", nullable: false),
                    Wickets = table.Column<int>(type: "int", nullable: false),
                    Overs = table.Column<double>(type: "float", nullable: false),
                    IsCompleted = table.Column<bool>(type: "bit", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_Innings", x => x.Id);
                    table.ForeignKey(
                        name: "FK_Innings_Matches_MatchId",
                        column: x => x.MatchId,
                        principalTable: "Matches",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Cascade);
                });

            migrationBuilder.CreateTable(
                name: "Scorecards",
                columns: table => new
                {
                    InningsId = table.Column<int>(type: "int", nullable: false),
                    ExtrasWides = table.Column<int>(type: "int", nullable: false),
                    ExtrasNoBalls = table.Column<int>(type: "int", nullable: false),
                    ExtrasLegByes = table.Column<int>(type: "int", nullable: false),
                    ExtrasByes = table.Column<int>(type: "int", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_Scorecards", x => x.InningsId);
                    table.ForeignKey(
                        name: "FK_Scorecards_Innings_InningsId",
                        column: x => x.InningsId,
                        principalTable: "Innings",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Cascade);
                });

            migrationBuilder.CreateTable(
                name: "BatsmanScores",
                columns: table => new
                {
                    Id = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    Name = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    Runs = table.Column<int>(type: "int", nullable: false),
                    Balls = table.Column<int>(type: "int", nullable: false),
                    Fours = table.Column<int>(type: "int", nullable: false),
                    Sixes = table.Column<int>(type: "int", nullable: false),
                    Dismissal = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    IsBatting = table.Column<bool>(type: "bit", nullable: false),
                    BattingOrder = table.Column<int>(type: "int", nullable: false),
                    ScorecardId = table.Column<int>(type: "int", nullable: true)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_BatsmanScores", x => x.Id);
                    table.ForeignKey(
                        name: "FK_BatsmanScores_Scorecards_ScorecardId",
                        column: x => x.ScorecardId,
                        principalTable: "Scorecards",
                        principalColumn: "InningsId",
                        onDelete: ReferentialAction.Cascade);
                });

            migrationBuilder.CreateTable(
                name: "BowlerScores",
                columns: table => new
                {
                    Id = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    Name = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    Overs = table.Column<double>(type: "float", nullable: false),
                    Maidens = table.Column<int>(type: "int", nullable: false),
                    Runs = table.Column<int>(type: "int", nullable: false),
                    Wickets = table.Column<int>(type: "int", nullable: false),
                    IsBowling = table.Column<bool>(type: "bit", nullable: false),
                    ScorecardId = table.Column<int>(type: "int", nullable: true)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_BowlerScores", x => x.Id);
                    table.ForeignKey(
                        name: "FK_BowlerScores_Scorecards_ScorecardId",
                        column: x => x.ScorecardId,
                        principalTable: "Scorecards",
                        principalColumn: "InningsId",
                        onDelete: ReferentialAction.Cascade);
                });

            migrationBuilder.CreateTable(
                name: "FallOfWickets",
                columns: table => new
                {
                    Id = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    WicketNumber = table.Column<int>(type: "int", nullable: false),
                    Score = table.Column<int>(type: "int", nullable: false),
                    Overs = table.Column<double>(type: "float", nullable: false),
                    BatsmanName = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    ScorecardId = table.Column<int>(type: "int", nullable: true)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_FallOfWickets", x => x.Id);
                    table.ForeignKey(
                        name: "FK_FallOfWickets_Scorecards_ScorecardId",
                        column: x => x.ScorecardId,
                        principalTable: "Scorecards",
                        principalColumn: "InningsId",
                        onDelete: ReferentialAction.Cascade);
                });

            migrationBuilder.CreateIndex(
                name: "IX_BatsmanScores_ScorecardId",
                table: "BatsmanScores",
                column: "ScorecardId");

            migrationBuilder.CreateIndex(
                name: "IX_BowlerScores_ScorecardId",
                table: "BowlerScores",
                column: "ScorecardId");

            migrationBuilder.CreateIndex(
                name: "IX_CommentaryEntries_MatchId",
                table: "CommentaryEntries",
                column: "MatchId");

            migrationBuilder.CreateIndex(
                name: "IX_FallOfWickets_ScorecardId",
                table: "FallOfWickets",
                column: "ScorecardId");

            migrationBuilder.CreateIndex(
                name: "IX_Innings_MatchId",
                table: "Innings",
                column: "MatchId");

            migrationBuilder.CreateIndex(
                name: "IX_Matches_Team1ShortName",
                table: "Matches",
                column: "Team1ShortName");

            migrationBuilder.CreateIndex(
                name: "IX_Matches_Team2ShortName",
                table: "Matches",
                column: "Team2ShortName");
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropTable(
                name: "BatsmanScores");

            migrationBuilder.DropTable(
                name: "BowlerScores");

            migrationBuilder.DropTable(
                name: "CommentaryEntries");

            migrationBuilder.DropTable(
                name: "FallOfWickets");

            migrationBuilder.DropTable(
                name: "Scorecards");

            migrationBuilder.DropTable(
                name: "Innings");

            migrationBuilder.DropTable(
                name: "Matches");

            migrationBuilder.DropTable(
                name: "Teams");
        }
    }
}
