import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { MatchService } from '../../services/match.service';
import { Match, Innings, CommentaryEntry, BatsmanScore, BowlerScore } from '../../models/cricket.models';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-match-center',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  template: `
    <div class="match-center-container py-4" *ngIf="match">
      
      <!-- Back to Dashboard Navigation -->
      <div class="container mb-3">
        <a routerLink="/" class="btn btn-sm btn-outline-secondary d-inline-flex align-items-center gap-1">
          ← Back to Dashboard
        </a>
      </div>

      <!-- Live Score Header Banner -->
      <div class="container mb-4">
        <div class="card-premium p-4 match-header-card">
          <div class="d-flex flex-wrap justify-content-between align-items-center mb-3">
            <span class="series-name fw-semibold text-accent">{{ match.seriesName }}</span>
            <span *ngIf="match.status === 'Live'" class="badge-live"><span class="live-dot"></span> LIVE</span>
            <span *ngIf="match.status === 'Completed'" class="badge bg-secondary text-uppercase py-1 px-2 fw-bold" style="font-size: 0.75rem;">Completed</span>
            <span *ngIf="match.status === 'Upcoming'" class="badge bg-dark border border-secondary text-light py-1 px-2 fw-bold" style="font-size: 0.75rem;">Upcoming</span>
          </div>

          <div class="row align-items-center g-4">
            <!-- Team 1 -->
            <div class="col-md-5 d-flex align-items-center justify-content-md-end text-md-end gap-3 flex-row-reverse flex-md-row">
              <div>
                <h2 class="fw-bold mb-0 team-display-name">{{ match.team1.name }}</h2>
                <div class="score-display mt-1" *ngIf="match.innings.length > 0">
                  {{ match.innings[0].runs }}/{{ match.innings[0].wickets }}
                  <span class="overs-display">({{ match.innings[0].overs }} ov)</span>
                </div>
              </div>
              <img [src]="match.team1.logoUrl" class="team-logo" alt="team1 logo">
            </div>

            <!-- VS Divider -->
            <div class="col-md-2 text-center">
              <span class="vs-badge">VS</span>
              <div class="text-muted small mt-2 fw-semibold">{{ match.matchType }} • {{ match.venue }}</div>
            </div>

            <!-- Team 2 -->
            <div class="col-md-5 d-flex align-items-center justify-content-md-start gap-3">
              <img [src]="match.team2.logoUrl" class="team-logo" alt="team2 logo">
              <div>
                <h2 class="fw-bold mb-0 team-display-name">{{ match.team2.name }}</h2>
                <div class="score-display mt-1" *ngIf="match.innings.length > 1">
                  {{ match.innings[1].runs }}/{{ match.innings[1].wickets }}
                  <span class="overs-display">({{ match.innings[1].overs }} ov)</span>
                </div>
                <div class="score-display mt-1 text-muted fs-5" *ngIf="match.innings.length <= 1">
                  Yet to Bat
                </div>
              </div>
            </div>
          </div>

          <!-- Match Status Message -->
          <div class="text-center mt-4 pt-3 border-top border-secondary">
            <h4 class="mb-0 status-message" [class.text-accent]="match.status === 'Live'">
              {{ match.statusMessage }}
            </h4>
          </div>
        </div>
      </div>

      <!-- Quick Stats Widget for Live Matches -->
      <div class="container mb-4" *ngIf="match.status === 'Live' && getCurrentInnings()">
        <div class="card-premium p-3 bg-dark-widget">
          <div class="row g-3 align-items-center">
            <!-- Active Batsmen -->
            <div class="col-lg-7 border-end-lg">
              <div class="row">
                <div class="col-6" *ngFor="let batsman of getActiveBatsmen()">
                  <div class="d-flex align-items-baseline gap-2">
                    <span class="fw-bold text-light">{{ batsman.name }}*</span>
                    <span class="fs-5 fw-extrabold text-primary">{{ batsman.runs }}</span>
                    <span class="text-muted small">({{ batsman.balls }}b)</span>
                  </div>
                  <div class="text-muted small mt-1">4s: {{ batsman.fours }} | 6s: {{ batsman.sixes }} | SR: {{ batsman.strikeRate }}</div>
                </div>
              </div>
            </div>

            <!-- Active Bowler -->
            <div class="col-lg-5 ps-lg-4">
              <div *ngIf="getActiveBowler()" class="d-flex justify-content-between align-items-center">
                <div>
                  <span class="text-muted small block">BOWLER</span>
                  <div class="fw-bold text-light mt-1">{{ getActiveBowler()?.name }}</div>
                </div>
                <div class="text-end">
                  <div class="fs-5 fw-bold text-primary">{{ getActiveBowler()?.wickets }}-{{ getActiveBowler()?.runs }}</div>
                  <div class="text-muted small">Overs: {{ getActiveBowler()?.overs }} | Econ: {{ getActiveBowler()?.economy }}</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Tabs Navigation -->
      <div class="container mb-4">
        <ul class="nav nav-tabs nav-tabs-custom" id="matchTabs" role="tablist">
          <li class="nav-item" role="presentation">
            <button class="nav-link" [class.active]="activeTab === 'commentary'" (click)="setTab('commentary')" type="button">
              Commentary
            </button>
          </li>
          <li class="nav-item" role="presentation">
            <button class="nav-link" [class.active]="activeTab === 'scorecard'" (click)="setTab('scorecard')" type="button">
              Full Scorecard
            </button>
          </li>
          <li class="nav-item" role="presentation">
            <button class="nav-link" [class.active]="activeTab === 'info'" (click)="setTab('info')" type="button">
              Match Info
            </button>
          </li>
        </ul>
      </div>

      <!-- Tab Contents -->
      <div class="container">
        <!-- TAB 1: COMMENTARY -->
        <div *ngIf="activeTab === 'commentary'">
          <!-- Last Overs Tracker Widget -->
          <div class="card-premium p-3 mb-4 d-flex align-items-center justify-content-between flex-wrap gap-3" *ngIf="match.status === 'Live'">
            <span class="fw-semibold text-muted small text-uppercase">Recent Balls:</span>
            <div class="over-tracker">
              <div *ngFor="let ball of getLastOversTracker()" 
                   class="over-tracker-ball" 
                   [class.w]="ball === 'W'" 
                   [class.b4]="ball === '4'" 
                   [class.b6]="ball === '6'">
                {{ ball }}
              </div>
            </div>
          </div>

          <!-- Commentary Search & Filter Controls -->
          <div class="card-premium p-3 mb-4">
            <div class="row align-items-center g-3">
              <div class="col-md-6">
                <input type="text" 
                       class="form-control bg-dark border-secondary text-white rounded-pill px-3" 
                       placeholder="Search commentary text (e.g. six, wicket, Kohli)..." 
                       [(ngModel)]="commentarySearchQuery"
                       style="font-size: 0.85rem;">
              </div>
              <div class="col-md-6 d-flex justify-content-md-end gap-2 flex-wrap">
                <button class="btn btn-xs py-1 px-3 rounded-pill fw-semibold" 
                        [class.btn-primary]="commentaryFilter === 'all'" 
                        [class.btn-outline-secondary]="commentaryFilter !== 'all'"
                        (click)="commentaryFilter = 'all'"
                        style="font-size: 0.75rem;">
                  All Balls
                </button>
                <button class="btn btn-xs py-1 px-3 rounded-pill fw-semibold" 
                        [class.btn-primary]="commentaryFilter === 'wickets'" 
                        [class.btn-outline-secondary]="commentaryFilter !== 'wickets'"
                        (click)="commentaryFilter = 'wickets'"
                        style="font-size: 0.75rem;">
                  Wickets Only
                </button>
                <button class="btn btn-xs py-1 px-3 rounded-pill fw-semibold" 
                        [class.btn-primary]="commentaryFilter === 'boundaries'" 
                        [class.btn-outline-secondary]="commentaryFilter !== 'boundaries'"
                        (click)="commentaryFilter = 'boundaries'"
                        style="font-size: 0.75rem;">
                  Boundaries Only
                </button>
              </div>
            </div>
          </div>

          <!-- Commentary Feed -->
          <div class="d-flex flex-column gap-3">
            <div *ngFor="let entry of getFilteredCommentaries()" class="card-premium p-3 commentary-entry-card">
              <div class="d-flex align-items-start gap-3">
                <div class="ball-value d-flex flex-column align-items-center">
                  <span class="fw-extrabold fs-5">{{ entry.over.toFixed(1) }}</span>
                  <div class="ball-outcome mt-1" 
                       [class.four]="entry.runs === 4 && entry.isBoundary" 
                       [class.six]="entry.runs === 6 && entry.isBoundary" 
                       [class.wicket]="entry.isWicket">
                    {{ entry.isWicket ? 'W' : entry.runs }}
                  </div>
                </div>
                <div class="flex-grow-1">
                  <div class="d-flex justify-content-between align-items-center mb-1">
                    <span class="fw-bold text-light">{{ entry.bowler }} to {{ entry.batsman }}</span>
                    <span class="text-muted small">{{ entry.timestamp | date:'HH:mm:ss' }}</span>
                  </div>
                  <p class="mb-0 text-muted-commentary" [class.text-white]="entry.isBoundary || entry.isWicket">
                    {{ entry.commentaryText }}
                  </p>
                </div>
              </div>
            </div>

            <!-- Empty commentary state -->
            <div *ngIf="getFilteredCommentaries().length === 0" class="card-premium p-5 text-center text-muted">
              No commentary entries match your search criteria.
            </div>
          </div>
        </div>

        <!-- TAB 2: SCORECARD -->
        <div *ngIf="activeTab === 'scorecard'">
          <div class="d-flex flex-column gap-5">
            <div *ngFor="let innings of match.innings" class="card-premium p-4">
              <div class="d-flex justify-content-between align-items-center mb-3 pb-2 border-bottom border-secondary">
                <h4 class="fw-bold mb-0 text-primary">{{ innings.inningsNumber === 1 ? match.team1.name : match.team2.name }} Innings</h4>
                <h4 class="fw-extrabold mb-0">
                  {{ innings.runs }}/{{ innings.wickets }} 
                  <span class="text-muted fs-6 font-monospace">({{ innings.overs }} Ov)</span>
                </h4>
              </div>

              <!-- Batting Table -->
              <div class="table-responsive mb-4">
                <table class="table table-custom mb-0">
                  <thead>
                    <tr>
                      <th style="width: 35%;">Batter</th>
                      <th>Dismissal</th>
                      <th class="text-end">R</th>
                      <th class="text-end">B</th>
                      <th class="text-end">4s</th>
                      <th class="text-end">6s</th>
                      <th class="text-end">SR</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr *ngFor="let batsman of getSortedBatsmen(innings)" [class.bg-batting-active]="batsman.isBatting">
                      <td class="fw-bold text-light">
                        <ng-container *ngIf="getPlayerIdByName(batsman.name) as pid; else plainBatsman">
                          <a [routerLink]="['/player', pid]" class="text-decoration-none player-link fw-bold">
                            {{ batsman.name }}
                          </a>
                        </ng-container>
                        <ng-template #plainBatsman>
                          {{ batsman.name }}
                        </ng-template>
                        <span class="text-primary font-monospace" *ngIf="batsman.isBatting">*</span>
                      </td>
                      <td class="text-muted small">{{ batsman.dismissal }}</td>
                      <td class="text-end fw-bold text-light">{{ batsman.runs }}</td>
                      <td class="text-end">{{ batsman.balls }}</td>
                      <td class="text-end">{{ batsman.fours }}</td>
                      <td class="text-end">{{ batsman.sixes }}</td>
                      <td class="text-end font-monospace">{{ batsman.strikeRate.toFixed(2) }}</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <!-- Extras & Total Summary -->
              <div class="row mb-4 g-3 bg-dark-widget p-3 rounded-3 border border-secondary mx-0">
                <div class="col-md-6">
                  <span class="fw-bold text-muted small text-uppercase">Extras: </span>
                  <span class="fw-bold text-light">
                    {{ innings.scorecard.extras.total }}
                  </span>
                  <span class="text-muted small ms-2">
                    (w {{ innings.scorecard.extras.wides }}, nb {{ innings.scorecard.extras.noBalls }}, lb {{ innings.scorecard.extras.legByes }}, b {{ innings.scorecard.extras.byes }})
                  </span>
                </div>
                <div class="col-md-6 text-md-end">
                  <span class="fw-bold text-muted small text-uppercase">Did Not Bat: </span>
                  <span class="text-muted small">{{ getDidNotBat(innings) }}</span>
                </div>
              </div>

              <!-- Bowling Table -->
              <div class="table-responsive mb-4">
                <table class="table table-custom mb-0">
                  <thead>
                    <tr>
                      <th style="width: 35%;">Bowler</th>
                      <th class="text-end">O</th>
                      <th class="text-end">M</th>
                      <th class="text-end">R</th>
                      <th class="text-end">W</th>
                      <th class="text-end">ECON</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr *ngFor="let bowler of innings.scorecard.bowlers" [class.bg-bowling-active]="bowler.isBowling">
                      <td class="fw-bold text-light">
                        <ng-container *ngIf="getPlayerIdByName(bowler.name) as pid; else plainBowler">
                          <a [routerLink]="['/player', pid]" class="text-decoration-none player-link fw-bold">
                            {{ bowler.name }}
                          </a>
                        </ng-container>
                        <ng-template #plainBowler>
                          {{ bowler.name }}
                        </ng-template>
                        <span class="text-primary font-monospace" *ngIf="bowler.isBowling">*</span>
                      </td>
                      <td class="text-end font-monospace">{{ bowler.overs.toFixed(1) }}</td>
                      <td class="text-end">{{ bowler.maidens }}</td>
                      <td class="text-end fw-bold text-light">{{ bowler.runs }}</td>
                      <td class="text-end fw-bold text-primary">{{ bowler.wickets }}</td>
                      <td class="text-end font-monospace">{{ bowler.economy.toFixed(2) }}</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <!-- Fall of Wickets -->
              <div *ngIf="innings.scorecard.fallOfWickets.length > 0">
                <h6 class="fw-bold text-muted text-uppercase mb-2" style="font-size: 0.8rem;">Fall of Wickets</h6>
                <div class="fow-container">
                  <span *ngFor="let fow of innings.scorecard.fallOfWickets; let last = last" class="text-muted small me-3">
                    <span class="fw-bold text-light">{{ fow.score }}-{{ fow.wicketNumber }}</span> 
                    ({{ fow.batsmanName }}, {{ fow.overs }} ov)<span *ngIf="!last">,</span>
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- TAB 3: MATCH INFO -->
        <div *ngIf="activeTab === 'info'" class="card-premium p-4">
          <h4 class="fw-bold mb-4 text-primary pb-2 border-bottom border-secondary">Match Information</h4>
          <div class="row g-4">
            <div class="col-md-6">
              <div class="mb-3">
                <span class="text-muted small block text-uppercase">Series</span>
                <div class="fw-semibold text-light mt-1">{{ match.seriesName }}</div>
              </div>
              <div class="mb-3">
                <span class="text-muted small block text-uppercase">Venue</span>
                <div class="fw-semibold text-light mt-1">{{ match.venue }}</div>
              </div>
              <div class="mb-3">
                <span class="text-muted small block text-uppercase">Match Type</span>
                <div class="fw-semibold text-light mt-1">{{ match.matchType }} ({{ match.oversLimit }} Overs Limit)</div>
              </div>
            </div>
            <div class="col-md-6">
              <div class="mb-3" *ngIf="match.tossWinner">
                <span class="text-muted small block text-uppercase">Toss</span>
                <div class="fw-semibold text-light mt-1">{{ match.tossWinner }} won the toss and elected to {{ match.tossDecision }}.</div>
              </div>
              <div class="mb-3">
                <span class="text-muted small block text-uppercase">Match Status</span>
                <div class="fw-semibold text-light mt-1">{{ match.status }} - {{ match.statusMessage }}</div>
              </div>
            </div>
          </div>

          <!-- Playing XI / Squads -->
          <div class="row mt-5 g-4" *ngIf="match.innings.length > 1">
            <div class="col-md-6">
              <h5 class="fw-bold text-primary mb-3">{{ match.team2.name }} Playing XI</h5>
              <ul class="list-group list-group-flush bg-transparent">
                <li *ngFor="let batsman of match.innings[1].scorecard.batsmen" 
                    class="list-group-item bg-transparent text-light border-secondary py-2 px-0">
                  {{ batsman.name }}
                </li>
              </ul>
            </div>
            <div class="col-md-6">
              <h5 class="fw-bold text-primary mb-3">{{ match.team1.name }} Playing XI</h5>
              <ul class="list-group list-group-flush bg-transparent">
                <li *ngFor="let batsman of match.innings[0].scorecard.batsmen" 
                    class="list-group-item bg-transparent text-light border-secondary py-2 px-0">
                  {{ batsman.name }}
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .match-center-container {
      background-color: var(--bg-main);
    }
    .match-header-card {
      background: linear-gradient(135deg, var(--bg-card) 0%, #151e30 100%);
    }
    .series-name {
      font-size: 0.9rem;
      letter-spacing: 0.05em;
      text-transform: uppercase;
    }
    .team-logo {
      width: 64px;
      height: 42px;
      object-fit: cover;
      border-radius: 4px;
      border: 1px solid rgba(255, 255, 255, 0.15);
      box-shadow: 0 4px 10px rgba(0, 0, 0, 0.3);
    }
    .team-display-name {
      font-size: 1.75rem;
      font-weight: 800;
      color: #fff;
    }
    .score-display {
      font-size: 1.5rem;
      font-weight: 800;
      color: var(--primary);
      font-family: 'Outfit', sans-serif;
    }
    .overs-display {
      font-size: 0.9rem;
      color: var(--text-muted);
      font-weight: 500;
      margin-left: 0.25rem;
    }
    .vs-badge {
      background-color: var(--border-color);
      border: 1px solid rgba(255, 255, 255, 0.1);
      padding: 0.35rem 0.75rem;
      border-radius: 20px;
      font-size: 0.85rem;
      font-weight: 700;
      color: var(--text-muted);
      letter-spacing: 0.05em;
    }
    .status-message {
      font-family: 'Outfit', sans-serif;
      font-weight: 700;
      font-size: 1.25rem;
    }
    .bg-dark-widget {
      background-color: rgba(18, 24, 36, 0.5);
      border: 1px solid var(--border-color);
      border-radius: 8px;
    }
    .block {
      display: block;
    }
    .fw-extrabold {
      font-weight: 800;
    }
    .bg-batting-active {
      background-color: rgba(var(--primary-rgb), 0.04) !important;
    }
    .bg-bowling-active {
      background-color: rgba(var(--primary-rgb), 0.04) !important;
    }
    .ball-value {
      min-width: 48px;
    }
    .text-muted-commentary {
      color: #cbd5e1;
      font-size: 0.95rem;
      line-height: 1.5;
    }
    .commentary-entry-card {
      transition: background-color 0.2s ease;
    }
    .commentary-entry-card:hover {
      background-color: rgba(255, 255, 255, 0.01);
    }
    @media (min-width: 992px) {
      .border-end-lg {
        border-right: 1px solid var(--border-color) !important;
      }
    }
    .fow-container {
      display: flex;
      flex-wrap: wrap;
      gap: 0.5rem;
    }
    a.player-link {
      color: var(--color-primary);
    }
    a.player-link:hover {
      text-decoration: underline !important;
    }
  `]
})
export class MatchCenterComponent implements OnInit, OnDestroy {
  matchId!: string;
  match?: Match;
  commentaries: CommentaryEntry[] = [];
  activeTab = 'commentary';

  commentarySearchQuery = '';
  commentaryFilter = 'all'; // 'all', 'wickets', 'boundaries'

  getPlayerIdByName(name: string): number | null {
    switch (name) {
      case 'Virat Kohli': return 1;
      case 'Hardik Pandya': return 2;
      case 'Pat Cummins': return 3;
      case 'Travis Head': return 4;
      default: return null;
    }
  }

  getFilteredCommentaries(): CommentaryEntry[] {
    let list = this.commentaries;

    // Apply text filter
    if (this.commentarySearchQuery && this.commentarySearchQuery.trim()) {
      const q = this.commentarySearchQuery.toLowerCase();
      list = list.filter(c => c.commentaryText.toLowerCase().includes(q) || 
                              c.batsman.toLowerCase().includes(q) || 
                              c.bowler.toLowerCase().includes(q));
    }

    // Apply category filter
    if (this.commentaryFilter === 'wickets') {
      list = list.filter(c => c.isWicket);
    } else if (this.commentaryFilter === 'boundaries') {
      list = list.filter(c => c.isBoundary || c.runs === 4 || c.runs === 6);
    }

    return list;
  }

  private routeSub!: Subscription;
  private matchSub!: Subscription;
  private commentarySub!: Subscription;
  
  private socketMatchSub!: Subscription;
  private socketCommSub!: Subscription;

  constructor(
    private route: ActivatedRoute,
    private matchService: MatchService
  ) {}

  ngOnInit() {
    this.routeSub = this.route.params.subscribe(params => {
      this.matchId = params['id'];
      
      // Cleanup previous group if any
      this.matchService.leaveMatchGroup(this.matchId);

      // Load data
      this.loadMatchDetails();
      this.loadCommentary();

      // SignalR Join Match Group
      this.matchService.joinMatchGroup(this.matchId);
    });

    // Subscribe to socket streams
    this.socketMatchSub = this.matchService.getMatchUpdates().subscribe({
      next: (updatedMatch) => {
        if (updatedMatch.id === this.matchId) {
          this.match = updatedMatch;
        }
      }
    });

    this.socketCommSub = this.matchService.getCommentaryUpdates().subscribe({
      next: (newCommentary) => {
        if (newCommentary.matchId === this.matchId) {
          // Prepend to display latest first
          this.commentaries.unshift(newCommentary);
          // Highlight ball updates if necessary (optional)
        }
      }
    });
  }

  loadMatchDetails() {
    this.matchSub = this.matchService.getMatch(this.matchId).subscribe({
      next: (data) => {
        this.match = data;
      },
      error: (err) => console.error('Error fetching match details:', err)
    });
  }

  loadCommentary() {
    this.commentarySub = this.matchService.getCommentary(this.matchId).subscribe({
      next: (data) => {
        this.commentaries = data;
      },
      error: (err) => console.error('Error fetching commentary:', err)
    });
  }

  setTab(tab: string) {
    this.activeTab = tab;
  }

  getCurrentInnings(): Innings | undefined {
    if (!this.match || this.match.currentInningsIndex < 0) return undefined;
    return this.match.innings[this.match.currentInningsIndex];
  }

  getActiveBatsmen(): BatsmanScore[] {
    const innings = this.getCurrentInnings();
    if (!innings) return [];
    return innings.scorecard.batsmen.filter(b => b.isBatting);
  }

  getActiveBowler(): BowlerScore | undefined {
    const innings = this.getCurrentInnings();
    if (!innings) return undefined;
    return innings.scorecard.bowlers.find(b => b.isBowling);
  }

  getSortedBatsmen(innings: Innings): BatsmanScore[] {
    // Return batsman scores who have batted (battingOrder > 0) sorted by batting order
    return [...innings.scorecard.batsmen]
      .filter(b => b.dismissal !== 'yet to bat')
      .sort((a, b) => a.battingOrder - b.battingOrder);
  }

  getDidNotBat(innings: Innings): string {
    const players = innings.scorecard.batsmen
      .filter(b => b.dismissal === 'yet to bat')
      .map(b => b.name);
    return players.length > 0 ? players.join(', ') : 'None';
  }

  getLastOversTracker(): string[] {
    // Generate a simple list of outcomes for the current over based on recent commentaries
    // Sourced from commentary entries belonging to the current completed/in-progress over.
    const last6 = this.commentaries.slice(0, 6).reverse();
    return last6.map(c => {
      if (c.isWicket) return 'W';
      if (c.runs === 4 && c.isBoundary) return '4';
      if (c.runs === 6 && c.isBoundary) return '6';
      return c.runs.toString();
    });
  }

  ngOnDestroy() {
    if (this.matchId) {
      this.matchService.leaveMatchGroup(this.matchId);
    }
    if (this.routeSub) this.routeSub.unsubscribe();
    if (this.matchSub) this.matchSub.unsubscribe();
    if (this.commentarySub) this.commentarySub.unsubscribe();
    if (this.socketMatchSub) this.socketMatchSub.unsubscribe();
    if (this.socketCommSub) this.socketCommSub.unsubscribe();
  }
}
