import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { MatchService } from '../../services/match.service';
import { Match, NewsArticle } from '../../models/cricket.models';
import { Subscription } from 'rxjs';
import { ScrapingPanelComponent } from '../scraping-panel/scraping-panel.component';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterModule, ScrapingPanelComponent],
  template: `
    <div class="dashboard-container py-4">
      <!-- Live Ticker Section -->
      <div class="container mb-5">
        <h4 class="mb-3 text-uppercase tracking-wider fw-bold text-muted d-flex align-items-center gap-2" style="font-size: 0.9rem;">
          <span class="live-dot" style="width: 8px; height: 8px;"></span> Live Matches
        </h4>
        <div class="ticker-wrapper">
          <div class="ticker-scroll">
            <div *ngFor="let match of getLiveMatches()" 
                 [routerLink]="['/match', match.id]" 
                 class="ticker-card card-premium p-3 cursor-pointer">
              <div class="d-flex justify-content-between align-items-center mb-2">
                <span class="series-tag text-truncate">{{ match.seriesName }}</span>
                <span class="badge-live"><span class="live-dot"></span> LIVE</span>
              </div>
              <div class="team-row mb-1">
                <img [src]="match.team1.logoUrl" class="team-flag me-2" alt="flag">
                <span class="team-name fw-semibold">{{ match.team1.shortName }}</span>
                <span class="team-score ms-auto" *ngIf="match.innings.length > 0">
                  {{ match.innings[0].runs }}/{{ match.innings[0].wickets }} 
                  <span class="overs text-muted">({{ match.innings[0].overs }})</span>
                </span>
              </div>
              <div class="team-row mb-2">
                <img [src]="match.team2.logoUrl" class="team-flag me-2" alt="flag">
                <span class="team-name fw-semibold" [class.text-highlight]="match.currentInningsIndex === 1">{{ match.team2.shortName }}</span>
                <span class="team-score ms-auto" *ngIf="match.innings.length > 1">
                  {{ match.innings[1].runs }}/{{ match.innings[1].wickets }} 
                  <span class="overs text-muted">({{ match.innings[1].overs }})</span>
                </span>
                <span class="team-score ms-auto text-muted" *ngIf="match.innings.length <= 1">Yet to Bat</span>
              </div>
              <div class="match-status text-truncate" [class.highlight]="match.status === 'Live'">
                {{ match.statusMessage }}
              </div>
            </div>
            <!-- If no live matches -->
            <div *ngIf="getLiveMatches().length === 0" class="card-premium p-4 text-center w-100 text-muted">
              No live matches active at the moment.
            </div>
          </div>
        </div>
      </div>

      <!-- Main Columns: Left (Matches List), Right (News & Standings) -->
      <div class="container">
        <div class="row g-4">
          <!-- Matches List -->
          <div class="col-lg-8">
            <h3 class="fw-bold mb-4 d-flex align-items-center gap-2">
              Match Schedule & Results
            </h3>

            <!-- Upcoming Matches -->
            <div class="mb-5">
              <h5 class="section-title text-muted mb-3">UPCOMING MATCHES</h5>
              <div class="d-flex flex-column gap-3">
                <div *ngFor="let match of getUpcomingMatches()" class="card-premium p-4">
                  <div class="row align-items-center">
                    <div class="col-md-8">
                      <div class="text-muted small mb-2">{{ match.seriesName }} • {{ match.venue }}</div>
                      <div class="d-flex align-items-center gap-4 my-2">
                        <div class="d-flex align-items-center">
                          <img [src]="match.team1.logoUrl" class="team-flag-large me-2" alt="flag">
                          <span class="fw-bold fs-5">{{ match.team1.name }}</span>
                        </div>
                        <span class="text-muted fw-bold">VS</span>
                        <div class="d-flex align-items-center">
                          <img [src]="match.team2.logoUrl" class="team-flag-large me-2" alt="flag">
                          <span class="fw-bold fs-5">{{ match.team2.name }}</span>
                        </div>
                      </div>
                    </div>
                    <div class="col-md-4 text-md-end mt-3 mt-md-0">
                      <span class="badge bg-dark border border-secondary text-light p-2 mb-2 d-inline-block">{{ match.matchType }}</span>
                      <div class="text-accent small fw-semibold">{{ match.statusMessage }}</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <!-- Completed Matches -->
            <div>
              <h5 class="section-title text-muted mb-3">RECENT RESULTS</h5>
              <div class="d-flex flex-column gap-3">
                <div *ngFor="let match of getCompletedMatches()" 
                     [routerLink]="['/match', match.id]"
                     class="card-premium p-4 cursor-pointer">
                  <div class="d-flex justify-content-between align-items-center mb-3">
                    <span class="text-muted small">{{ match.seriesName }} • {{ match.venue }}</span>
                    <span class="badge bg-secondary text-uppercase" style="font-size: 0.7rem;">Completed</span>
                  </div>
                  
                  <div class="row align-items-center">
                    <div class="col-md-8">
                      <!-- Team 1 -->
                      <div class="d-flex justify-content-between align-items-center mb-2">
                        <div class="d-flex align-items-center">
                          <img [src]="match.team1.logoUrl" class="team-flag me-2" alt="flag">
                          <span class="fw-semibold">{{ match.team1.name }}</span>
                        </div>
                        <span class="fw-bold" *ngIf="match.innings.length > 0">
                          {{ match.innings[0].runs }}/{{ match.innings[0].wickets }}
                          <span class="text-muted small fw-normal">({{ match.innings[0].overs }})</span>
                        </span>
                      </div>
                      <!-- Team 2 -->
                      <div class="d-flex justify-content-between align-items-center mb-2">
                        <div class="d-flex align-items-center">
                          <img [src]="match.team2.logoUrl" class="team-flag me-2" alt="flag">
                          <span class="fw-semibold">{{ match.team2.name }}</span>
                        </div>
                        <span class="fw-bold" *ngIf="match.innings.length > 1">
                          {{ match.innings[1].runs }}/{{ match.innings[1].wickets }}
                          <span class="text-muted small fw-normal">({{ match.innings[1].overs }})</span>
                        </span>
                      </div>
                    </div>
                    <div class="col-md-4 text-md-end border-start-md ps-md-4 mt-3 mt-md-0">
                      <div class="text-highlight fw-semibold small">{{ match.statusMessage }}</div>
                      <span class="btn btn-outline-info btn-sm mt-2">View Scorecard</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- Sidebar (Right) -->
          <div class="col-lg-4">
            <app-scraping-panel class="d-block mb-4"></app-scraping-panel>
            
            <div class="mb-4 card-premium p-4">
              <div class="d-flex justify-content-between align-items-center mb-3">
                <h5 class="fw-bold mb-0 text-primary">Cricinfo Spotlight</h5>
                <button *ngIf="canWriteNews()" 
                        routerLink="/news/publish" 
                        class="btn btn-xs btn-outline-primary py-1 px-2 fw-semibold" 
                        style="font-size: 0.72rem; border-radius: 4px;">
                  Write Article
                </button>
              </div>
              <hr class="bg-secondary">
              
              <div class="news-item mb-3 cursor-pointer" 
                   *ngFor="let article of newsArticles" 
                   [routerLink]="['/news', article.id]">
                <div class="text-accent small fw-bold text-uppercase">{{ article.category }}</div>
                <h6 class="fw-bold mb-1 text-lh-sm text-light-hover" style="font-size: 0.95rem;">{{ article.title }}</h6>
                <p class="text-muted small mb-0">{{ article.content.substring(0, 80) }}...</p>
              </div>
              
              <div class="text-center border-top border-secondary pt-3 mt-3">
                <a routerLink="/news" class="text-primary text-decoration-none small fw-semibold">View All News →</a>
              </div>
            </div>

            <div class="card-premium p-4">
              <h5 class="fw-bold mb-3 text-primary">T20 Series Standings</h5>
              <table class="table table-custom table-borderless table-sm mb-0">
                <thead>
                  <tr>
                    <th>Team</th>
                    <th class="text-center">P</th>
                    <th class="text-center">W</th>
                    <th class="text-center">L</th>
                    <th class="text-center">PTS</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td class="fw-semibold">IND</td>
                    <td class="text-center">2</td>
                    <td class="text-center">1</td>
                    <td class="text-center">1</td>
                    <td class="text-center text-primary">2</td>
                  </tr>
                  <tr>
                    <td class="fw-semibold">AUS</td>
                    <td class="text-center">2</td>
                    <td class="text-center">1</td>
                    <td class="text-center">1</td>
                    <td class="text-center text-primary">2</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .dashboard-container {
      background-color: var(--bg-main);
    }
    .ticker-wrapper {
      overflow: hidden;
      width: 100%;
    }
    .ticker-scroll {
      display: flex;
      gap: 1.25rem;
      overflow-x: auto;
      padding-bottom: 0.75rem;
      scroll-snap-type: x mandatory;
    }
    .ticker-card {
      min-width: 320px;
      max-width: 320px;
      flex-shrink: 0;
      scroll-snap-align: start;
      cursor: pointer;
    }
    .series-tag {
      font-size: 0.75rem;
      color: var(--text-muted);
      font-weight: 500;
      max-width: 180px;
    }
    .team-flag {
      width: 22px;
      height: 14px;
      object-fit: cover;
      border-radius: 2px;
      border: 1px solid rgba(255,255,255,0.1);
    }
    .team-flag-large {
      width: 36px;
      height: 24px;
      object-fit: cover;
      border-radius: 4px;
      border: 1px solid rgba(255,255,255,0.15);
    }
    .team-row {
      display: flex;
      align-items: center;
      font-size: 0.95rem;
    }
    .team-score {
      font-size: 0.95rem;
      font-weight: 700;
    }
    .overs {
      font-size: 0.75rem;
      font-weight: 500;
    }
    .match-status {
      font-size: 0.8rem;
      color: var(--text-muted);
      font-weight: 500;
      border-top: 1px solid var(--border-color);
      padding-top: 0.5rem;
      margin-top: 0.25rem;
    }
    .match-status.highlight {
      color: var(--accent);
      font-weight: 600;
    }
    .section-title {
      font-size: 0.8rem;
      font-weight: 700;
      letter-spacing: 0.08em;
    }
    .text-accent {
      color: var(--accent);
    }
    .cursor-pointer {
      cursor: pointer;
    }
    .border-start-md {
      border-left: none;
    }
    @media (min-width: 768px) {
      .border-start-md {
        border-left: 1px solid var(--border-color) !important;
      }
    }
    .news-item p {
      line-height: 1.4;
    }
  `]
})
export class DashboardComponent implements OnInit, OnDestroy {
  matches: Match[] = [];
  newsArticles: NewsArticle[] = [];
  private matchSub!: Subscription;
  private socketSub!: Subscription;

  constructor(
    private matchService: MatchService,
    public authService: AuthService
  ) {}

  ngOnInit() {
    // 1. Fetch initial match data
    this.matchSub = this.matchService.getMatches().subscribe({
      next: (data) => {
        this.matches = data;
      },
      error: (err) => console.error('Error fetching initial matches:', err)
    });

    // 2. Subscribe to SignalR real-time updates
    this.socketSub = this.matchService.getMatchUpdates().subscribe({
      next: (updatedMatch) => {
        const index = this.matches.findIndex(m => m.id === updatedMatch.id);
        if (index !== -1) {
          this.matches[index] = updatedMatch;
        }
      }
    });

    // 3. Load Spotlight news articles
    this.matchService.getNews().subscribe({
      next: (data) => {
        this.newsArticles = data.slice(0, 3);
      },
      error: (err) => console.error('Error fetching spotlight news:', err)
    });
  }

  canWriteNews(): boolean {
    const role = this.authService.userRole;
    return role === 'Editor' || role === 'Administrator';
  }

  getLiveMatches(): Match[] {
    return this.matches.filter(m => m.status === 'Live');
  }

  getUpcomingMatches(): Match[] {
    return this.matches.filter(m => m.status === 'Upcoming');
  }

  getCompletedMatches(): Match[] {
    return this.matches.filter(m => m.status === 'Completed');
  }

  ngOnDestroy() {
    if (this.matchSub) this.matchSub.unsubscribe();
    if (this.socketSub) this.socketSub.unsubscribe();
  }
}
