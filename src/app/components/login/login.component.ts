import { Component } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  template: `
    <div class="container">
      <div class="card">
        <div class="logo">
          <svg width="60" height="60" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
          </svg>
        </div>
        <h2>Welcome Back</h2>
        <p class="subtitle">Sign in to your account</p>
        <form (ngSubmit)="onLogin()">
          <div class="form-group">
            <label>Username</label>
            <input [(ngModel)]="username" name="username" placeholder="Enter your username" required>
          </div>
          <div class="form-group">
            <label>Password</label>
            <input [(ngModel)]="password" name="password" type="password" placeholder="Enter your password" required>
          </div>
          <button type="submit" class="btn-primary">Sign In</button>
        </form>
        <div *ngIf="message" [class]="isError ? 'alert-error' : 'alert-success'">{{message}}</div>
        <p class="footer-text">Don't have an account? <a routerLink="/register">Create Account</a></p>
      </div>
    </div>
  `,
  styles: [`
    .container { display: flex; justify-content: center; align-items: center; min-height: 100vh; padding: 20px; }
    .card { background: white; padding: 48px 40px; border-radius: 16px; box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04); width: 100%; max-width: 440px; }
    .logo { text-align: center; color: var(--primary-color); margin-bottom: 24px; }
    h2 { text-align: center; margin-bottom: 8px; color: #1f2937; font-size: 28px; font-weight: 700; }
    .subtitle { text-align: center; color: #6b7280; margin-bottom: 32px; font-size: 14px; }
    .form-group { margin-bottom: 20px; }
    label { display: block; margin-bottom: 8px; color: #374151; font-weight: 500; font-size: 14px; }
    input { width: 100%; padding: 12px 16px; border: 1.5px solid #e5e7eb; border-radius: 8px; font-size: 14px; transition: all 0.2s; }
    input:focus { outline: none; border-color: var(--primary-color); box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.1); }
    .btn-primary { width: 100%; padding: 14px; background: var(--primary-color); color: white; border: none; border-radius: 8px; cursor: pointer; font-weight: 600; font-size: 15px; transition: all 0.2s; margin-top: 8px; }
    .btn-primary:hover { background: var(--secondary-color); transform: translateY(-1px); box-shadow: 0 4px 12px rgba(37, 99, 235, 0.4); }
    .alert-success { padding: 12px 16px; background: #d1fae5; color: #065f46; border-radius: 8px; margin-top: 20px; border-left: 4px solid var(--success-color); font-size: 14px; }
    .alert-error { padding: 12px 16px; background: #fee2e2; color: #991b1b; border-radius: 8px; margin-top: 20px; border-left: 4px solid var(--danger-color); font-size: 14px; }
    .footer-text { text-align: center; margin-top: 24px; color: #6b7280; font-size: 14px; }
    a { color: var(--primary-color); text-decoration: none; font-weight: 600; }
    a:hover { text-decoration: underline; }
  `]
})
export class LoginComponent {
  username = '';
  password = '';
  message = '';
  isError = false;

  constructor(private authService: AuthService, private router: Router) {}

  onLogin(): void {
    if (!this.username || !this.password) {
      this.message = 'Please fill all fields';
      this.isError = true;
      return;
    }
    console.log('Logging in:', this.username);
    this.authService.login(this.username, this.password).subscribe({
      next: (response) => {
        console.log('Login response:', response);
        this.message = 'Login successful!';
        this.isError = false;
        setTimeout(() => {
          if (this.authService.isCustomer()) {
            this.router.navigate(['/submit-claim']);
          } else if (this.authService.isOfficer()) {
            this.router.navigate(['/approval-dashboard']);
          }
        }, 1000);
      },
      error: (error) => {
        console.error('Login error full:', error);
        if (error.status === 0) {
          this.message = 'Cannot connect to server. Please check if backend is running on port 8081';
        } else if (error.error && error.error.error) {
          this.message = error.error.error;
        } else if (error.error && error.error.message) {
          this.message = error.error.message;
        } else if (error.message) {
          this.message = error.message;
        } else {
          this.message = 'Login failed. Status: ' + error.status;
        }
        this.isError = true;
      }
    });
  }
}
