import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatchService } from '../../services/match.service';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-scraping-panel',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="scraping-panel-card card-premium p-4">
      <div class="d-flex justify-content-between align-items-center mb-3">
        <h5 class="fw-bold mb-0 text-primary d-flex align-items-center gap-2">
          <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="currentColor" class="bi bi-cpu" viewBox="0 0 16 16">
            <path d="M5 0a.5.5 0 0 1 .5.5V2h1V.5a.5.5 0 0 1 1 0V2h1V.5a.5.5 0 0 1 1 0V2h1V.5a.5.5 0 0 1 1 0V2h.5a.5.5 0 0 1 .5.5v.5h1.5a.5.5 0 0 1 0 1H14v1h1.5a.5.5 0 0 1 0 1H14v1h1.5a.5.5 0 0 1 0 1H14v1h1.5a.5.5 0 0 1 0 1H14v.5a.5.5 0 0 1-.5.5H12v1.5a.5.5 0 0 1-1 0V14h-1v1.5a.5.5 0 0 1-1 0V14h-1v1.5a.5.5 0 0 1-1 0V14h-1v1.5a.5.5 0 0 1-1 0V14h-.5a.5.5 0 0 1-.5-.5V12H.5a.5.5 0 0 1 0-1H2v-1H.5a.5.5 0 0 1 0-1H2V7H.5a.5.5 0 0 1 0-1H2V5H.5a.5.5 0 0 1 0-1H2v-.5a.5.5 0 0 1 .5-.5H3V.5A.5.5 0 0 1 3.5 0zM2 13h12V3H2v10z"/>
            <path d="M5 5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v4a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V5zm1 0v4h4V5H6z"/>
          </svg>
          ESPN Cricinfo Crawler
        </h5>
        <span class="badge bg-success-soft text-success border border-success border-opacity-25 py-1 px-2 fw-semibold" style="font-size: 0.7rem;">Active Scheduler</span>
      </div>
      <p class="text-muted small mb-4">Crawler jobs scrape, parse, and synchronize live matches and commentary.</p>

      <!-- Scraping Jobs list -->
      <div class="mb-4">
        <h6 class="fw-bold text-uppercase text-muted mb-3" style="font-size: 0.8rem; letter-spacing: 0.05em;">Crawler Status</h6>
        <div class="d-flex flex-column gap-3">
          <div *ngFor="let job of jobs" class="job-card p-3 rounded border border-secondary bg-dark-widget">
            <div class="d-flex justify-content-between align-items-center">
              <div>
                <span class="fw-bold text-light">{{ job.name }}</span>
                <div class="text-muted small mt-1">
                  Cron: <code class="text-accent">{{ job.cronExpression }}</code>
                </div>
              </div>
              
              <!-- Authorize check -->
              <button *ngIf="canRunCrawler()" 
                      class="btn btn-outline-primary btn-xs py-1 px-2 fw-semibold" 
                      [disabled]="runningJobs[job.name]" 
                      (click)="triggerManualScrape(job.name)">
                <span *ngIf="!runningJobs[job.name]">Run Now</span>
                <span *ngIf="runningJobs[job.name]" class="spinner-border spinner-border-sm me-1" role="status" aria-hidden="true"></span>
              </button>

              <span *ngIf="!canRunCrawler()" class="text-muted small d-inline-flex align-items-center gap-1 border border-secondary rounded px-2 py-1 bg-dark" style="font-size: 0.75rem;" title="Editor role required">
                <svg xmlns="http://www.w3.org/2000/svg" width="10" height="10" fill="currentColor" class="bi bi-lock-fill text-muted" viewBox="0 0 16 16">
                  <path d="M8 1a2 2 0 0 1 2 2v4H6V3a2 2 0 0 1 2-2zm3 6V3a3 3 0 0 0-6 0v4a2 2 0 0 0-2 2v5a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2z"/>
                </svg>
                Locked
              </span>
            </div>
            <div class="mt-2 text-muted small border-top border-secondary pt-2 d-flex justify-content-between">
              <span>Last: {{ formatTime(job.lastRunTime) }}</span>
              <span>Next: {{ formatTime(job.nextRunTime) }}</span>
            </div>
          </div>
        </div>
      </div>

      <!-- Execution logs -->
      <div>
        <h6 class="fw-bold text-uppercase text-muted mb-3 d-flex justify-content-between" style="font-size: 0.8rem; letter-spacing: 0.05em;">
          <span>Recent Execution Logs</span>
          <a href="javascript:void(0)" class="text-decoration-none text-primary" (click)="loadLogs()">Refresh</a>
        </h6>
        <div class="log-container rounded border border-secondary bg-dark p-2" style="max-height: 180px; overflow-y: auto;">
          <div *ngFor="let log of logs" class="log-row py-2 px-1 border-bottom border-secondary last-border-none small">
            <div class="d-flex justify-content-between align-items-baseline mb-1">
              <span class="fw-semibold" [class.text-success]="log.success" [class.text-danger]="!log.success">
                {{ log.success ? '✔' : '✖' }} {{ log.jobName }}
              </span>
              <span class="text-muted font-monospace" style="font-size: 0.75rem;">
                {{ log.durationMs }}ms
              </span>
            </div>
            <p class="mb-0 text-muted-commentary text-truncate" [title]="log.message">{{ log.message }}</p>
            <div class="text-end text-muted font-monospace" style="font-size: 0.7rem;">
              {{ log.timestamp | date:'HH:mm:ss' }}
            </div>
          </div>
          <div *ngIf="logs.length === 0" class="text-center text-muted p-3 small">
            No execution logs recorded yet.
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .scraping-panel-card {
      background: var(--bg-card);
    }
    .bg-success-soft {
      background-color: rgba(16, 185, 129, 0.1);
    }
    .btn-xs {
      font-size: 0.75rem;
      border-radius: 4px;
    }
    .job-card {
      transition: border-color 0.2s ease;
    }
    .job-card:hover {
      border-color: rgba(0, 210, 196, 0.2) !important;
    }
    .log-container {
      background-color: #070a12 !important;
    }
    .log-row {
      line-height: 1.3;
    }
    .last-border-none:last-child {
      border-bottom: none !important;
    }
    .text-muted-commentary {
      font-size: 0.8rem;
    }
  `]
})
export class ScrapingPanelComponent implements OnInit, OnDestroy {
  jobs: any[] = [];
  logs: any[] = [];
  runningJobs: { [key: string]: boolean } = {};
  private pollInterval: any;

  constructor(
    private matchService: MatchService,
    private authService: AuthService
  ) {}

  ngOnInit() {
    this.loadJobs();
    this.loadLogs();

    this.pollInterval = setInterval(() => {
      this.loadJobs();
      this.loadLogs();
    }, 10000);
  }

  loadJobs() {
    this.matchService.getScrapeJobs().subscribe({
      next: (data) => {
        this.jobs = data;
      },
      error: (err) => console.error('Error fetching scraping jobs:', err)
    });
  }

  loadLogs() {
    this.matchService.getScrapeLogs().subscribe({
      next: (data) => {
        this.logs = data;
      },
      error: (err) => console.error('Error fetching scraping logs:', err)
    });
  }

  triggerManualScrape(jobName: string) {
    this.runningJobs[jobName] = true;
    this.matchService.runScrapeJob(jobName).subscribe({
      next: (res) => {
        this.runningJobs[jobName] = false;
        this.loadJobs();
        this.loadLogs();
      },
      error: (err) => {
        this.runningJobs[jobName] = false;
        console.error('Error triggering scrape:', err);
        this.loadJobs();
        this.loadLogs();
      }
    });
  }

  canRunCrawler(): boolean {
    const role = this.authService.userRole;
    return role === 'Editor' || role === 'Administrator';
  }

  formatTime(dateStr: string | null): string {
    if (!dateStr) return 'Never';
    const date = new Date(dateStr);
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
  }

  ngOnDestroy() {
    if (this.pollInterval) {
      clearInterval(this.pollInterval);
    }
  }
}
