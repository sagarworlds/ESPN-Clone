import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { MatchService } from '../../services/match.service';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-news-publish',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  template: `
    <div class="publish-container py-5">
      <div class="container" style="max-width: 600px;">
        
        <!-- Back Button -->
        <a routerLink="/" class="btn btn-outline-secondary btn-sm mb-4 rounded-pill px-3">
          ← Back to Dashboard
        </a>

        <!-- Unauthorized Block -->
        <div class="card-premium p-4 text-center" *ngIf="!isAuthorized">
          <div class="text-danger mb-3">
            <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" fill="currentColor" class="bi bi-shield-slash-fill" viewBox="0 0 16 16">
              <path fill-rule="evenodd" d="M1.093 3.093a.5.5 0 0 1 .708 0L15 15.207a.5.5 0 1 1-.708.708L1.093 3.801a.5.5 0 0 1 0-.708z"/>
              <path d="M8 0c-.69 0-1.843.265-2.928.56-1.11.3-2.229.655-2.887.87a1.54 1.54 0 0 0-1.044 1.262c-.596 4.477.787 7.795 2.465 9.99a11.777 11.777 0 0 0 2.517 2.453c.386.273.744.482 1.048.625.28.132.581.24.829.24s.548-.108.829-.24a7.159 7.159 0 0 0 1.048-.625 11.777 11.777 0 0 0 2.517-2.453c.964-1.261 1.77-3.003 2.148-5.267L8.087 3.087 8 3c-.69 0-1.842-.265-2.927-.56L3.963 3.328l4.453 4.452L8 8V0z"/>
            </svg>
          </div>
          <h4 class="fw-bold text-light mb-2">Access Denied</h4>
          <p class="text-muted small mb-4">You do not have Editor or Administrator privileges to publish news articles.</p>
          <button routerLink="/login" class="btn btn-primary rounded-pill px-4">Sign In as Editor</button>
        </div>

        <!-- Form Block -->
        <div class="card-premium p-4" *ngIf="isAuthorized">
          <h3 class="fw-bold text-primary mb-3">Publish News Article</h3>
          <p class="text-muted small mb-4">Create a new editorial report to display in the portal spotlight.</p>

          <div *ngIf="errorMessage" class="alert alert-danger py-2 px-3 small border-0 text-white bg-danger bg-opacity-25 mb-3">
            {{ errorMessage }}
          </div>

          <form (ngSubmit)="onSubmit()" #publishForm="ngForm">
            <div class="mb-3">
              <label for="title" class="form-label text-muted small fw-bold">Article Title</label>
              <input type="text" 
                     id="title" 
                     name="title" 
                     class="form-control bg-dark border-secondary text-white rounded-pill px-3" 
                     [(ngModel)]="article.title" 
                     required 
                     minlength="5"
                     #title="ngModel">
              <div *ngIf="title.invalid && (title.dirty || title.touched)" class="text-danger small mt-1 ps-2">
                Title must be at least 5 characters.
              </div>
            </div>

            <div class="mb-3">
              <label for="category" class="form-label text-muted small fw-bold">Category</label>
              <select id="category" 
                      name="category" 
                      class="form-select bg-dark border-secondary text-white rounded-pill px-3" 
                      [(ngModel)]="article.category" 
                      required>
                <option value="Featured">Featured</option>
                <option value="Match Report">Match Report</option>
                <option value="Match Preview">Match Preview</option>
                <option value="Pitch Report">Pitch Report</option>
                <option value="Press Conference">Press Conference</option>
              </select>
            </div>

            <div class="mb-3">
              <label for="imageUrl" class="form-label text-muted small fw-bold">Image URL (Optional)</label>
              <input type="url" 
                     id="imageUrl" 
                     name="imageUrl" 
                     class="form-control bg-dark border-secondary text-white rounded-pill px-3" 
                     placeholder="https://..." 
                     [(ngModel)]="article.imageUrl">
            </div>

            <div class="mb-4">
              <label for="content" class="form-label text-muted small fw-bold">Content Body</label>
              <textarea id="content" 
                        name="content" 
                        rows="8"
                        class="form-control bg-dark border-secondary text-white rounded-3 px-3 py-2" 
                        placeholder="Write article paragraphs here. Use double line breaks to start a new paragraph."
                        [(ngModel)]="article.content" 
                        required 
                        #content="ngModel"></textarea>
              <div *ngIf="content.invalid && (content.dirty || content.touched)" class="text-danger small mt-1 ps-2">
                Content body is required.
              </div>
            </div>

            <button type="submit" 
                    class="btn btn-primary rounded-pill w-100 py-2 fw-bold d-flex align-items-center justify-content-center" 
                    [disabled]="!publishForm.form.valid || loading">
              <span *ngIf="!loading">Publish Article</span>
              <span *ngIf="loading" class="spinner-border spinner-border-sm" role="status" aria-hidden="true"></span>
            </button>
          </form>
        </div>

      </div>
    </div>
  `,
  styles: [`
    .publish-container {
      background-color: var(--bg-main);
      min-height: 90vh;
    }
  `]
})
export class NewsPublishComponent implements OnInit {
  article = { title: '', category: 'Match Report', imageUrl: '', content: '' };
  loading = false;
  errorMessage = '';
  isAuthorized = false;

  constructor(
    private authService: AuthService,
    private matchService: MatchService,
    private router: Router
  ) {}

  ngOnInit() {
    const role = this.authService.userRole;
    this.isAuthorized = role === 'Editor' || role === 'Administrator';
  }

  onSubmit() {
    this.loading = true;
    this.errorMessage = '';

    this.matchService.publishNewsArticle(this.article).subscribe({
      next: (res) => {
        this.loading = false;
        this.router.navigate(['/']);
      },
      error: (err) => {
        this.loading = false;
        this.errorMessage = err.error || 'Failed to publish news. Verify your authorization token.';
      }
    });
  }
}
