import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { MatchService } from '../../services/match.service';
import { Player, PlayerStats } from '../../models/cricket.models';

@Component({
  selector: 'app-player-detail',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <div class="player-detail-container py-5" *ngIf="player">
      <div class="container">
        
        <!-- Back Button -->
        <a routerLink="/players" class="btn btn-outline-secondary btn-sm mb-4 rounded-pill px-3 d-inline-flex align-items-center gap-1">
          ← Back to Catalog
        </a>

        <!-- Player Header Profile Card -->
        <div class="card-premium p-4 mb-4 header-profile-card">
          <div class="row align-items-center g-4">
            <!-- Profile Pic -->
            <div class="col-12 col-md-3 text-center text-md-start">
              <div class="profile-pic-container d-inline-block p-1 rounded-circle border border-primary border-3 bg-dark">
                <img [src]="player.imageUrl" 
                     class="img-fluid rounded-circle" 
                     [alt]="player.fullName"
                     style="width: 140px; height: 140px; object-fit: cover;">
              </div>
            </div>

            <!-- Profile Info -->
            <div class="col-12 col-md-6 text-center text-md-start">
              <div class="d-flex align-items-center justify-content-center justify-content-md-start gap-2 mb-2">
                <span class="badge bg-primary text-uppercase px-3 py-1 font-monospace" style="font-size: 0.75rem;">
                  {{ player.teamShortName }}
                </span>
                <span class="text-muted">•</span>
                <span class="text-accent small fw-bold text-uppercase">{{ player.playerRole }}</span>
              </div>
              <h2 class="fw-bold text-light mb-2">{{ player.fullName }}</h2>
              <p class="text-muted mb-0 small">Batting Style: <span class="text-white-50">{{ player.battingStyle }}</span></p>
              <p class="text-muted mb-0 small">Bowling Style: <span class="text-white-50">{{ player.bowlingStyle || 'N/A' }}</span></p>
            </div>

            <!-- Core Quick Stats -->
            <div class="col-12 col-md-3 border-start-md ps-md-4 text-center text-md-start">
              <div class="quick-stat-box">
                <div class="text-muted small">Primary Role</div>
                <div class="fs-4 fw-bold text-primary mb-2">{{ player.playerRole }}</div>
                <div class="text-muted small">Birth Place</div>
                <div class="text-white-50 small">{{ player.birthPlace }}</div>
              </div>
            </div>
          </div>
        </div>

        <!-- Navigation Tabs -->
        <div class="d-flex border-bottom border-secondary mb-4 gap-2">
          <button class="tab-btn px-4 py-2 fw-semibold" 
                  [class.active]="activeTab === 'stats'" 
                  (click)="activeTab = 'stats'">
            Career Statistics
          </button>
          <button class="tab-btn px-4 py-2 fw-semibold" 
                  [class.active]="activeTab === 'bio'" 
                  (click)="activeTab = 'bio'">
            Biography & Bio
          </button>
          <button class="tab-btn px-4 py-2 fw-semibold" 
                  [class.active]="activeTab === 'timeline'" 
                  (click)="activeTab = 'timeline'">
            Timeline Milestones
          </button>
        </div>

        <!-- Tab Contents -->
        <!-- 1. Stats Tab -->
        <div *ngIf="activeTab === 'stats'" class="tab-pane-content">
          <!-- Batting Stats Card -->
          <div class="card-premium p-4 mb-4">
            <h5 class="fw-bold text-primary mb-3 d-flex align-items-center gap-2">
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-heptagon-fill" viewBox="0 0 16 16">
                <path fill-rule="evenodd" d="M8 0a.5.5 0 0 1 .38.176l4.647 5.577a.5.5 0 0 1 .12.324v6.185a.5.5 0 0 1-.12.325l-4.648 5.577A.5.5 0 0 1 8 18l-4.647-5.577a.5.5 0 0 1-.12-.325V6.077a.5.5 0 0 1 .12-.324L7.62.176A.5.5 0 0 1 8 0z"/>
              </svg>
              Batting Statistics
            </h5>
            <div class="table-responsive">
              <table class="table table-custom table-borderless table-striped-custom mb-0">
                <thead>
                  <tr>
                    <th>Format</th>
                    <th class="text-center">Matches</th>
                    <th class="text-center">Innings</th>
                    <th class="text-center">Runs</th>
                    <th class="text-center">HS</th>
                    <th class="text-center">Average</th>
                    <th class="text-center">SR</th>
                    <th class="text-center">100s</th>
                    <th class="text-center">50s</th>
                    <th class="text-center">4s</th>
                    <th class="text-center">6s</th>
                  </tr>
                </thead>
                <tbody>
                  <tr *ngFor="let stat of player.stats">
                    <td class="fw-bold text-light">{{ stat.matchFormat }}</td>
                    <td class="text-center">{{ stat.matches }}</td>
                    <td class="text-center">{{ stat.innings }}</td>
                    <td class="text-center fw-bold text-accent">{{ stat.runs }}</td>
                    <td class="text-center">{{ stat.highestScore }}{{ stat.highestScoreNotOut ? '*' : '' }}</td>
                    <td class="text-center text-primary fw-bold">{{ stat.average | number:'1.2-2' }}</td>
                    <td class="text-center">{{ stat.strikeRate | number:'1.2-2' }}</td>
                    <td class="text-center text-success fw-bold">{{ stat.hundreds }}</td>
                    <td class="text-center text-light">{{ stat.fifties }}</td>
                    <td class="text-center">{{ stat.fours }}</td>
                    <td class="text-center">{{ stat.sixes }}</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          <!-- Bowling Stats Card -->
          <div class="card-premium p-4" *ngIf="hasBowlingStats()">
            <h5 class="fw-bold text-primary mb-3 d-flex align-items-center gap-2">
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-circle-fill" viewBox="0 0 16 16">
                <circle cx="8" cy="8" r="8"/>
              </svg>
              Bowling Statistics
            </h5>
            <div class="table-responsive">
              <table class="table table-custom table-borderless table-striped-custom mb-0">
                <thead>
                  <tr>
                    <th>Format</th>
                    <th class="text-center">Matches</th>
                    <th class="text-center">Wickets</th>
                    <th class="text-center">BBI</th>
                    <th class="text-center">Average</th>
                    <th class="text-center">Economy</th>
                    <th class="text-center">SR</th>
                    <th class="text-center">5W</th>
                  </tr>
                </thead>
                <tbody>
                  <tr *ngFor="let stat of getBowlingStatsOnly()">
                    <td class="fw-bold text-light">{{ stat.matchFormat }}</td>
                    <td class="text-center">{{ stat.matches }}</td>
                    <td class="text-center fw-bold text-accent">{{ stat.wickets }}</td>
                    <td class="text-center">{{ stat.bestBowlingWickets }}/{{ stat.bestBowlingRuns }}</td>
                    <td class="text-center text-primary fw-bold">{{ stat.bowlingAverage | number:'1.2-2' }}</td>
                    <td class="text-center fw-semibold">{{ stat.economy | number:'1.2-2' }}</td>
                    <td class="text-center">{{ stat.bowlingStrikeRate | number:'1.2-2' }}</td>
                    <td class="text-center text-success fw-bold">{{ stat.fiveWickets }}</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>

        <!-- 2. Biography Tab -->
        <div *ngIf="activeTab === 'bio'" class="tab-pane-content">
          <div class="row g-4">
            <!-- Details -->
            <div class="col-lg-4">
              <div class="card-premium p-4 h-100">
                <h5 class="fw-bold text-primary mb-3">Personal Details</h5>
                <hr class="bg-secondary mb-4">
                
                <div class="d-flex flex-column gap-3">
                  <div>
                    <span class="text-muted small d-block">Full Name</span>
                    <span class="text-light fw-semibold">{{ player.fullName }}</span>
                  </div>
                  <div>
                    <span class="text-muted small d-block">Born</span>
                    <span class="text-light fw-semibold">{{ player.birthDate | date:'longDate' }}</span>
                  </div>
                  <div>
                    <span class="text-muted small d-block">Birth Place</span>
                    <span class="text-light fw-semibold">{{ player.birthPlace }}</span>
                  </div>
                  <div>
                    <span class="text-muted small d-block">Age</span>
                    <span class="text-light fw-semibold">{{ calculateAge(player.birthDate) }} years</span>
                  </div>
                  <div>
                    <span class="text-muted small d-block">Batting Style</span>
                    <span class="text-light fw-semibold">{{ player.battingStyle }}</span>
                  </div>
                  <div>
                    <span class="text-muted small d-block">Bowling Style</span>
                    <span class="text-light fw-semibold">{{ player.bowlingStyle || 'N/A' }}</span>
                  </div>
                </div>
              </div>
            </div>

            <!-- Profile Narrative -->
            <div class="col-lg-8">
              <div class="card-premium p-4 h-100">
                <h5 class="fw-bold text-primary mb-3">Player Biography</h5>
                <hr class="bg-secondary mb-4">
                <p class="text-light leading-relaxed text-justify" style="font-size: 0.95rem; line-height: 1.7;">
                  {{ player.bioDescription }}
                </p>
                <p class="text-muted small mt-4">
                  *Biography is maintained and scrapers synchronize career updates from public profiles periodically.
                </p>
              </div>
            </div>
          </div>
        </div>

        <!-- 3. Timeline Tab -->
        <div *ngIf="activeTab === 'timeline'" class="tab-pane-content">
          <div class="card-premium p-4">
            <h5 class="fw-bold text-primary mb-4">Career Milestones</h5>
            
            <div class="timeline-wrapper ps-4 border-start border-secondary position-relative">
              <div class="timeline-item mb-4 position-relative" *ngFor="let milestone of getMilestones()">
                <span class="timeline-bullet bg-primary rounded-circle position-absolute start-0 translate-middle" style="width: 12px; height: 12px; left: -25px !important; top: 10px;"></span>
                <div class="ps-2">
                  <span class="badge bg-secondary mb-2 font-monospace">{{ milestone.year }}</span>
                  <h6 class="fw-bold text-light mb-1">{{ milestone.title }}</h6>
                  <p class="text-muted small mb-0">{{ milestone.description }}</p>
                </div>
              </div>
            </div>

          </div>
        </div>

      </div>
    </div>
  `,
  styles: [`
    .player-detail-container {
      background-color: var(--bg-main);
      min-height: 90vh;
    }
    .header-profile-card {
      background: linear-gradient(135deg, var(--bg-card) 0%, rgba(10, 24, 47, 0.9) 100%);
    }
    .border-start-md {
      @media (min-width: 768px) {
        border-left: 1px solid rgba(255,255,255,0.1) !important;
      }
    }
    .tab-btn {
      background: transparent;
      border: none;
      color: #64748b;
      font-size: 0.95rem;
      border-bottom: 2px solid transparent;
      transition: all 0.2s ease;
    }
    .tab-btn:hover, .tab-btn.active {
      color: var(--color-primary);
    }
    .tab-btn.active {
      border-bottom-color: var(--color-primary);
    }
    .table-striped-custom tbody tr:nth-of-type(odd) {
      background-color: rgba(255, 255, 255, 0.02);
    }
    .timeline-wrapper {
      margin-left: 10px;
    }
  `]
})
export class PlayerDetailComponent implements OnInit {
  player: Player | null = null;
  activeTab = 'stats';

  constructor(
    private route: ActivatedRoute,
    private matchService: MatchService
  ) {}

  ngOnInit() {
    this.route.paramMap.subscribe(params => {
      const idStr = params.get('id');
      if (idStr) {
        const id = parseInt(idStr, 10);
        this.matchService.getPlayer(id).subscribe({
          next: (data) => {
            this.player = data;
          },
          error: (err) => console.error('Error loading player details:', err)
        });
      }
    });
  }

  hasBowlingStats(): boolean {
    if (!this.player) return false;
    return this.player.stats.some(s => s.wickets > 0);
  }

  getBowlingStatsOnly(): PlayerStats[] {
    if (!this.player) return [];
    return this.player.stats.filter(s => s.wickets > 0);
  }

  calculateAge(birthDateStr: string): number {
    const today = new Date();
    const birthDate = new Date(birthDateStr);
    let age = today.getFullYear() - birthDate.getFullYear();
    const m = today.getMonth() - birthDate.getMonth();
    if (m < 0 || (m === 0 && today.getDate() < birthDate.getDate())) {
      age--;
    }
    return age;
  }

  getMilestones() {
    if (!this.player) return [];
    
    if (this.player.fullName.includes("Kohli")) {
      return [
        { year: '2008', title: 'International Debut', description: 'Made his ODI debut for India against Sri Lanka in Dambulla.' },
        { year: '2011', title: 'World Cup Winner', description: 'Won the ICC Cricket World Cup with India, scoring a century in the opening game.' },
        { year: '2014', title: 'Test Captaincy', description: 'Appointed Test captain of the Indian National Team after MS Dhoni retired.' },
        { year: '2023', title: '50th ODI Century', description: 'Broke Sachin Tendulkar historic record by scoring his 50th ODI hundred at the World Cup semi-final.' }
      ];
    } else if (this.player.fullName.includes("Cummins")) {
      return [
        { year: '2011', title: 'Test Debut & Wickets', description: 'Debuted at Johannesburg taking 6 wickets, earning player of the match.' },
        { year: '2021', title: 'Appointed Test Captain', description: 'Named the 47th captain of the Australian Test cricket team.' },
        { year: '2023', title: 'World Test & ODI Champion', description: 'Captain of Australia team winning the WTC final and World Cup double victories.' }
      ];
    } else if (this.player.fullName.includes("Head")) {
      return [
        { year: '2016', title: 'International Debut', description: 'Debuted in T20I and ODI cricket representing Australia.' },
        { year: '2023', title: 'World Cup Hero', description: 'Scored match-winning hundreds in WTC final and World Cup final against India.' }
      ];
    } else {
      return [
        { year: '2016', title: 'IPL & India Debut', description: 'Rose to fame with Mumbai Indians, debuting in T20I and ODI lists.' },
        { year: '2022', title: 'IPL Captaincy Trophy', description: 'Led debutants Gujarat Titans to the IPL championship title.' }
      ];
    }
  }
}
