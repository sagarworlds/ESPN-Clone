using System;
using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace CricketPortal.API.Migrations
{
    /// <inheritdoc />
    public partial class AddPlayersSchema : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.CreateTable(
                name: "Players",
                columns: table => new
                {
                    Id = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    FullName = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    BirthDate = table.Column<DateTime>(type: "datetime2", nullable: false),
                    BirthPlace = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    BattingStyle = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    BowlingStyle = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    PlayerRole = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    BioDescription = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    ImageUrl = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    TeamShortName = table.Column<string>(type: "nvarchar(450)", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_Players", x => x.Id);
                    table.ForeignKey(
                        name: "FK_Players_Teams_TeamShortName",
                        column: x => x.TeamShortName,
                        principalTable: "Teams",
                        principalColumn: "ShortName",
                        onDelete: ReferentialAction.Restrict);
                });

            migrationBuilder.CreateTable(
                name: "PlayerStats",
                columns: table => new
                {
                    Id = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    PlayerId = table.Column<int>(type: "int", nullable: false),
                    MatchFormat = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    Matches = table.Column<int>(type: "int", nullable: false),
                    Innings = table.Column<int>(type: "int", nullable: false),
                    Runs = table.Column<int>(type: "int", nullable: false),
                    HighestScore = table.Column<int>(type: "int", nullable: false),
                    HighestScoreNotOut = table.Column<bool>(type: "bit", nullable: false),
                    Average = table.Column<double>(type: "float", nullable: false),
                    StrikeRate = table.Column<double>(type: "float", nullable: false),
                    Hundreds = table.Column<int>(type: "int", nullable: false),
                    Fifties = table.Column<int>(type: "int", nullable: false),
                    Fours = table.Column<int>(type: "int", nullable: false),
                    Sixes = table.Column<int>(type: "int", nullable: false),
                    Wickets = table.Column<int>(type: "int", nullable: false),
                    BestBowlingWickets = table.Column<int>(type: "int", nullable: false),
                    BestBowlingRuns = table.Column<int>(type: "int", nullable: false),
                    BowlingAverage = table.Column<double>(type: "float", nullable: false),
                    Economy = table.Column<double>(type: "float", nullable: false),
                    BowlingStrikeRate = table.Column<double>(type: "float", nullable: false),
                    FiveWickets = table.Column<int>(type: "int", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_PlayerStats", x => x.Id);
                    table.ForeignKey(
                        name: "FK_PlayerStats_Players_PlayerId",
                        column: x => x.PlayerId,
                        principalTable: "Players",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Cascade);
                });

            migrationBuilder.CreateIndex(
                name: "IX_Players_TeamShortName",
                table: "Players",
                column: "TeamShortName");

            migrationBuilder.CreateIndex(
                name: "IX_PlayerStats_PlayerId",
                table: "PlayerStats",
                column: "PlayerId");
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropTable(
                name: "PlayerStats");

            migrationBuilder.DropTable(
                name: "Players");
        }
    }
}
