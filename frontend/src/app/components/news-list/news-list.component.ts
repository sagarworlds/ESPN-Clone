import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { MatchService } from '../../services/match.service';
import { NewsArticle } from '../../models/cricket.models';

@Component({
  selector: 'app-news-list',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <div class="news-list-container py-5">
      <div class="container">
        
        <!-- Header -->
        <div class="mb-5">
          <h2 class="fw-bold text-light mb-1">Cricket News & Reports</h2>
          <p class="text-muted mb-0">Latest headlines, match analyses, press reports, and features.</p>
        </div>

        <!-- News Grid -->
        <div class="row g-4" *ngIf="articles.length > 0; else noNews">
          <div class="col-12 col-md-6 col-lg-4" *ngFor="let article of articles">
            <div class="card-premium h-100 d-flex flex-column cursor-pointer" [routerLink]="['/news', article.id]">
              
              <!-- Thumbnail -->
              <div class="img-wrapper ratio ratio-16x9 overflow-hidden rounded-top" style="max-height: 200px;">
                <img [src]="article.imageUrl" 
                     class="img-fluid object-fit-cover hover-zoom" 
                     [alt]="article.title"
                     style="transition: transform 0.3s ease;">
              </div>

              <!-- Content -->
              <div class="p-4 d-flex flex-column flex-grow-1">
                <div class="d-flex justify-content-between align-items-center mb-2">
                  <span class="badge bg-secondary-soft text-accent text-uppercase px-2 py-1 small fw-bold" style="font-size: 0.7rem;">
                    {{ article.category }}
                  </span>
                  <span class="text-muted font-monospace" style="font-size: 0.75rem;">
                    {{ article.publishedAt | date:'shortDate' }}
                  </span>
                </div>
                
                <h5 class="fw-bold text-light mb-3 line-clamp-2 hover-title">{{ article.title }}</h5>
                <p class="text-muted small line-clamp-3 mb-4 leading-relaxed">{{ article.content }}</p>

                <!-- Footer Meta -->
                <div class="mt-auto border-top border-secondary pt-3 d-flex justify-content-between text-muted small">
                  <span>By {{ article.author }}</span>
                  <span class="text-primary fw-semibold">Read Report →</span>
                </div>
              </div>

            </div>
          </div>
        </div>

        <!-- Empty state -->
        <ng-template #noNews>
          <div class="text-center py-5 text-muted">
            <h5>No news articles found.</h5>
          </div>
        </ng-template>

      </div>
    </div>
  `,
  styles: [`
    .news-list-container {
      background-color: var(--bg-main);
      min-height: 90vh;
    }
    .bg-secondary-soft {
      background-color: rgba(0, 210, 196, 0.1);
    }
    .line-clamp-2 {
      display: -webkit-box;
      -webkit-line-clamp: 2;
      -webkit-box-orient: vertical;  
      overflow: hidden;
    }
    .line-clamp-3 {
      display: -webkit-box;
      -webkit-line-clamp: 3;
      -webkit-box-orient: vertical;  
      overflow: hidden;
    }
    .card-premium:hover .hover-zoom {
      transform: scale(1.05);
    }
    .card-premium:hover .hover-title {
      color: var(--color-primary) !important;
    }
  `]
})
export class NewsListComponent implements OnInit {
  articles: NewsArticle[] = [];

  constructor(private matchService: MatchService) {}

  ngOnInit() {
    this.matchService.getNews().subscribe({
      next: (data) => {
        this.articles = data;
      },
      error: (err) => console.error('Error loading news:', err)
    });
  }
}
