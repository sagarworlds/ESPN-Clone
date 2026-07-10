import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  template: `
    <div class="login-container d-flex align-items-center justify-content-center py-5">
      <div class="card-premium p-4 login-card w-100" style="max-width: 400px;">
        <h3 class="fw-bold mb-3 text-center text-primary">Sign In</h3>
        <p class="text-muted text-center small mb-4">Access premium cricinfo dashboard controls.</p>

        <div *ngIf="errorMessage" class="alert alert-danger py-2 px-3 small border-0 text-white bg-danger bg-opacity-25 mb-3">
          {{ errorMessage }}
        </div>

        <form (ngSubmit)="onSubmit()" #loginForm="ngForm">
          <div class="mb-3">
            <label for="username" class="form-label text-muted small fw-bold">Username</label>
            <input type="text" 
                   id="username" 
                   name="username" 
                   class="form-control bg-dark border-secondary text-white rounded-pill px-3" 
                   [(ngModel)]="credentials.username" 
                   required 
                   #username="ngModel">
          </div>
          
          <div class="mb-4">
            <label for="password" class="form-label text-muted small fw-bold">Password</label>
            <input type="password" 
                   id="password" 
                   name="password" 
                   class="form-control bg-dark border-secondary text-white rounded-pill px-3" 
                   [(ngModel)]="credentials.password" 
                   required 
                   #password="ngModel">
          </div>

          <button type="submit" 
                  class="btn btn-primary rounded-pill w-100 py-2 fw-bold mb-3 d-flex align-items-center justify-content-center" 
                  [disabled]="!loginForm.form.valid || loading">
            <span *ngIf="!loading">Sign In</span>
            <span *ngIf="loading" class="spinner-border spinner-border-sm" role="status" aria-hidden="true"></span>
          </button>
        </form>

        <div class="text-center mt-3 border-top border-secondary pt-3">
          <span class="text-muted small">New to Cricinfo? </span>
          <a routerLink="/register" class="text-primary small fw-semibold text-decoration-none">Create Account</a>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .login-container {
      min-height: 80vh;
      background-color: var(--bg-main);
    }
    .login-card {
      background: var(--bg-card);
    }
  `]
})
export class LoginComponent {
  credentials = { username: '', password: '' };
  loading = false;
  errorMessage = '';

  constructor(private authService: AuthService, private router: Router) {}

  onSubmit() {
    this.loading = true;
    this.errorMessage = '';

    this.authService.login(this.credentials).subscribe({
      next: (session) => {
        this.loading = false;
        this.router.navigate(['/']);
      },
      error: (err) => {
        this.loading = false;
        this.errorMessage = err.error || 'Invalid credentials or connection error.';
      }
    });
  }
}
