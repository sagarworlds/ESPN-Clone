import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  template: `
    <div class="register-container d-flex align-items-center justify-content-center py-5">
      <div class="card-premium p-4 register-card w-100" style="max-width: 400px;">
        <h3 class="fw-bold mb-3 text-center text-primary">Create Account</h3>
        <p class="text-muted text-center small mb-4">Register as a member of the Cricket Portal.</p>

        <div *ngIf="errorMessage" class="alert alert-danger py-2 px-3 small border-0 text-white bg-danger bg-opacity-25 mb-3">
          {{ errorMessage }}
        </div>

        <div *ngIf="successMessage" class="alert alert-success py-2 px-3 small border-0 text-white bg-success bg-opacity-25 mb-3">
          {{ successMessage }}
        </div>

        <form (ngSubmit)="onSubmit()" #registerForm="ngForm" *ngIf="!registered">
          <div class="mb-3">
            <label for="username" class="form-label text-muted small fw-bold">Username</label>
            <input type="text" 
                   id="username" 
                   name="username" 
                   class="form-control bg-dark border-secondary text-white rounded-pill px-3" 
                   [(ngModel)]="user.username" 
                   required 
                   minlength="3"
                   #username="ngModel">
            <div *ngIf="username.invalid && (username.dirty || username.touched)" class="text-danger small mt-1 ps-2">
              Username must be at least 3 characters.
            </div>
          </div>
          
          <div class="mb-3">
            <label for="email" class="form-label text-muted small fw-bold">Email Address</label>
            <input type="email" 
                   id="email" 
                   name="email" 
                   class="form-control bg-dark border-secondary text-white rounded-pill px-3" 
                   [(ngModel)]="user.email" 
                   required 
                   email
                   #email="ngModel">
            <div *ngIf="email.invalid && (email.dirty || email.touched)" class="text-danger small mt-1 ps-2">
              Please enter a valid email address.
            </div>
          </div>

          <div class="mb-4">
            <label for="password" class="form-label text-muted small fw-bold">Password</label>
            <input type="password" 
                   id="password" 
                   name="password" 
                   class="form-control bg-dark border-secondary text-white rounded-pill px-3" 
                   [(ngModel)]="user.password" 
                   required 
                   minlength="6"
                   #password="ngModel">
            <div *ngIf="password.invalid && (password.dirty || password.touched)" class="text-danger small mt-1 ps-2">
              Password must be at least 6 characters.
            </div>
          </div>

          <button type="submit" 
                  class="btn btn-primary rounded-pill w-100 py-2 fw-bold mb-3 d-flex align-items-center justify-content-center" 
                  [disabled]="!registerForm.form.valid || loading">
            <span *ngIf="!loading">Register</span>
            <span *ngIf="loading" class="spinner-border spinner-border-sm" role="status" aria-hidden="true"></span>
          </button>
        </form>

        <div class="text-center mt-3 border-top border-secondary pt-3" *ngIf="!registered">
          <span class="text-muted small">Already have an account? </span>
          <a routerLink="/login" class="text-primary small fw-semibold text-decoration-none">Sign In</a>
        </div>

        <div class="text-center" *ngIf="registered">
          <button routerLink="/login" class="btn btn-primary rounded-pill px-4 py-2 mt-2">Go to Login</button>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .register-container {
      min-height: 80vh;
      background-color: var(--bg-main);
    }
    .register-card {
      background: var(--bg-card);
    }
  `]
})
export class RegisterComponent {
  user = { username: '', email: '', password: '' };
  loading = false;
  registered = false;
  errorMessage = '';
  successMessage = '';

  constructor(private authService: AuthService) {}

  onSubmit() {
    this.loading = true;
    this.errorMessage = '';
    this.successMessage = '';

    this.authService.register(this.user).subscribe({
      next: (res) => {
        this.loading = false;
        this.registered = true;
        this.successMessage = 'Account created successfully! Redirecting...';
        setTimeout(() => {
          this.registered = true;
        }, 1500);
      },
      error: (err) => {
        this.loading = false;
        this.errorMessage = err.error || 'Registration failed. Try another username.';
      }
    });
  }
}
