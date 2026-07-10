import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { MatchService } from '../../services/match.service';
import { NewsArticle } from '../../models/cricket.models';

@Component({
  selector: 'app-news-detail',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <div class="news-detail-container py-5" *ngIf="article">
      <div class="container" style="max-width: 800px;">
        
        <!-- Back Button -->
        <a routerLink="/news" class="btn btn-outline-secondary btn-sm mb-4 rounded-pill px-3">
          ← Back to News
        </a>

        <!-- Article Card -->
        <div class="card-premium overflow-hidden p-0 mb-4">
          
          <!-- Banner -->
          <div class="ratio ratio-21x9 overflow-hidden">
            <img [src]="article.imageUrl" 
                 class="img-fluid object-fit-cover" 
                 [alt]="article.title">
          </div>

          <!-- Metadata & Body -->
          <div class="p-4 p-md-5">
            <div class="d-flex align-items-center gap-3 mb-3">
              <span class="badge bg-secondary-soft text-accent text-uppercase px-3 py-1 font-monospace" style="font-size: 0.75rem;">
                {{ article.category }}
              </span>
              <span class="text-muted">•</span>
              <span class="text-muted small">Published {{ article.publishedAt | date:'mediumDate' }}</span>
            </div>

            <h1 class="fw-bold text-light mb-4 text-lh-sm" style="font-size: 2.2rem; line-height: 1.25;">
              {{ article.title }}
            </h1>

            <div class="d-flex align-items-center gap-2 mb-4 pb-3 border-bottom border-secondary">
              <div class="avatar-mock bg-primary text-dark fw-bold rounded-circle d-flex align-items-center justify-content-center" style="width: 36px; height: 36px;">
                {{ article.author.substring(0,2).toUpperCase() }}
              </div>
              <div>
                <span class="text-light d-block small fw-bold">By {{ article.author }}</span>
                <span class="text-muted" style="font-size: 0.75rem;">Cricinfo Correspondent</span>
              </div>
            </div>

            <!-- Body text -->
            <div class="article-body text-light leading-relaxed text-justify" style="font-size: 1.05rem; line-height: 1.8;">
              <p *ngFor="let para of getParagraphs()" class="mb-4">
                {{ para }}
              </p>
            </div>

          </div>

        </div>

      </div>
    </div>
  `,
  styles: [`
    .news-detail-container {
      background-color: var(--bg-main);
      min-height: 90vh;
    }
    .bg-secondary-soft {
      background-color: rgba(0, 210, 196, 0.1);
    }
    .article-body p:first-of-type::first-letter {
      font-size: 3rem;
      font-weight: bold;
      float: left;
      margin-top: 8px;
      margin-right: 8px;
      color: var(--color-primary);
      line-height: 1;
    }
  `]
})
export class NewsDetailComponent implements OnInit {
  article: NewsArticle | null = null;

  constructor(
    private route: ActivatedRoute,
    private matchService: MatchService
  ) {}

  ngOnInit() {
    this.route.paramMap.subscribe(params => {
      const idStr = params.get('id');
      if (idStr) {
        const id = parseInt(idStr, 10);
        this.matchService.getNewsArticle(id).subscribe({
          next: (data) => {
            this.article = data;
          },
          error: (err) => console.error('Error loading news article:', err)
        });
      }
    });
  }

  getParagraphs(): string[] {
    if (!this.article) return [];
    // Split on double line breaks or simulate paragraph splits
    return this.article.content.split('\n\n').filter(p => p.trim().length > 0);
  }
}
