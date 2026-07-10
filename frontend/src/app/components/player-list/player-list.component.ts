import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { MatchService } from '../../services/match.service';
import { Player } from '../../models/cricket.models';

@Component({
  selector: 'app-player-list',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  template: `
    <div class="player-list-container py-5">
      <div class="container">
        
        <!-- Header -->
        <div class="d-flex flex-column flex-md-row justify-content-between align-items-md-center mb-5 gap-3">
          <div>
            <h2 class="fw-bold text-light mb-1">Cricket Players Catalog</h2>
            <p class="text-muted mb-0">Browse and search biographies, career summaries, and statistics profiles.</p>
          </div>
          
          <!-- Search input -->
          <div class="search-wrapper position-relative" style="min-width: 300px;">
            <input type="text" 
                   class="form-control bg-dark-widget border-secondary text-white rounded-pill px-4 py-2" 
                   placeholder="Search player name..." 
                   [(ngModel)]="searchQuery" 
                   (ngModelChange)="onSearchChange()">
            <span class="position-absolute end-0 top-50 translate-middle-y me-3 text-muted">
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-search" viewBox="0 0 16 16">
                <path d="M11.742 10.344a6.5 6.5 0 1 0-1.397 1.398h-.001c.03.04.062.078.098.115l3.85 3.85a1 1 0 0 0 1.415-1.414l-3.85-3.85a1.007 1.007 0 0 0-.115-.1zM12 6.5a5.5 5.5 0 1 1-11 0 5.5 5.5 0 0 1 11 0z"/>
              </svg>
            </span>
          </div>
        </div>

        <!-- Players Grid -->
        <div class="row g-4" *ngIf="players.length > 0; else noPlayers">
          <div class="col-12 col-md-6 col-lg-3" *ngFor="let player of players">
            <div class="player-card card-premium p-3 h-100 d-flex flex-column text-center position-relative cursor-pointer" 
                 [routerLink]="['/player', player.id]">
              
              <!-- Team Badge -->
              <span class="badge bg-secondary position-absolute top-0 end-0 m-3 px-2 py-1 small text-uppercase">
                {{ player.teamShortName }}
              </span>

              <!-- Player Avatar -->
              <div class="avatar-container mb-3 mt-2">
                <img [src]="player.imageUrl" 
                     class="player-avatar rounded-circle border border-primary border-2 p-1 bg-dark" 
                     [alt]="player.fullName"
                     style="width: 90px; height: 90px; object-fit: cover;">
              </div>

              <!-- Details -->
              <h5 class="fw-bold text-light mb-1">{{ player.fullName }}</h5>
              <div class="text-accent small fw-bold mb-3">{{ player.playerRole }}</div>

              <div class="small text-muted text-start border-top border-secondary pt-3 mt-auto">
                <div class="d-flex justify-content-between mb-1">
                  <span>Batting:</span>
                  <span class="text-white-50">{{ player.battingStyle }}</span>
                </div>
                <div class="d-flex justify-content-between">
                  <span>Bowling:</span>
                  <span class="text-white-50">{{ player.bowlingStyle || 'N/A' }}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- No Players template -->
        <ng-template #noPlayers>
          <div class="text-center py-5">
            <div class="text-muted mb-3">
              <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" fill="currentColor" class="bi bi-people-fill opacity-25" viewBox="0 0 16 16">
                <path d="M7 14s-1 0-1-1 1-4 5-4 5 3 5 4-1 1-1 1H6zm4-6a3 3 0 1 0 0-6 3 3 0 0 0 0 6zm-5.784 6A2.238 2.238 0 0 1 5 13c0-1.355.68-2.75 1.936-3.72A6.325 6.325 0 0 0 5 9c-4 0-5 3-5 4s1 1 1 1h4.216zM4.5 8a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z"/>
              </svg>
            </div>
            <h5 class="text-muted fw-semibold">No players matched your search.</h5>
            <p class="text-muted-commentary small">Try checking spelling or search for another key term.</p>
          </div>
        </ng-template>

      </div>
    </div>
  `,
  styles: [`
    .player-list-container {
      background-color: var(--bg-main);
      min-height: 90vh;
    }
    .player-card {
      transition: transform 0.2s ease, border-color 0.2s ease;
    }
    .player-card:hover {
      transform: translateY(-4px);
      border-color: var(--color-primary) !important;
    }
    .text-muted-commentary {
      font-size: 0.85rem;
    }
  `]
})
export class PlayerListComponent implements OnInit {
  players: Player[] = [];
  searchQuery = '';

  constructor(private matchService: MatchService) {}

  ngOnInit() {
    this.loadPlayers();
  }

  loadPlayers(name?: string) {
    this.matchService.getPlayers(name).subscribe({
      next: (data) => {
        this.players = data;
      },
      error: (err) => console.error('Error loading players:', err)
    });
  }

  onSearchChange() {
    this.loadPlayers(this.searchQuery);
  }
}
