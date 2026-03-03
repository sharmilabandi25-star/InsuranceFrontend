import { Component } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-register',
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
        <h2>Create Account</h2>
        <p class="subtitle">Join our insurance platform</p>
        <form (ngSubmit)="onRegister()">
          <div class="form-group">
            <label>Username</label>
            <input [(ngModel)]="username" name="username" placeholder="Choose a username" (blur)="validateUsername()" required>
            <div class="error-message" *ngIf="usernameError">{{usernameError}}</div>
          </div>
          <div class="form-group">
            <label>Email Address</label>
            <input [(ngModel)]="email" name="email" type="email" placeholder="your.email@gmail.com" (blur)="validateEmail()" required>
            <div class="error-message" *ngIf="emailError">{{emailError}}</div>
          </div>
          <div class="form-row">
            <div class="form-group">
              <label>Password</label>
              <input [(ngModel)]="password" name="password" type="password" placeholder="••••••••" (blur)="validatePassword()" required>
              <div class="error-message" *ngIf="passwordError">{{passwordError}}</div>
            </div>
            <div class="form-group">
              <label>Confirm Password</label>
              <input [(ngModel)]="confirmPassword" name="confirmPassword" type="password" placeholder="••••••••" (blur)="validateConfirmPassword()" required>
              <div class="error-message" *ngIf="confirmPasswordError">{{confirmPasswordError}}</div>
            </div>
          </div>
          <div class="form-group">
            <label>Bank Details</label>
            <input [(ngModel)]="bankDetails" name="bankDetails" placeholder="e.g., SBI1234567890" (blur)="validateBankDetails()" required>
            <div class="error-message" *ngIf="bankDetailsError">{{bankDetailsError}}</div>
          </div>
          <div class="form-group">
            <label>Employee Grade</label>
            <select [(ngModel)]="grade" name="grade" required>
              <option value="">Select your grade</option>
              <option value="C1">C1 - ₹100,000 limit</option>
              <option value="C2">C2 - ₹200,000 limit</option>
              <option value="C3">C3 - ₹300,000 limit</option>
              <option value="C4">C4 - ₹500,000 limit</option>
            </select>
          </div>
          <button type="submit" class="btn-primary">Create Account</button>
        </form>
        <div *ngIf="message" [class]="isError ? 'alert-error' : 'alert-success'">{{message}}</div>
        <p class="footer-text">Already have an account? <a routerLink="/login">Sign In</a></p>
      </div>
    </div>
  `,
  styles: [`
    .container { display: flex; justify-content: center; align-items: center; min-height: 100vh; padding: 20px; }
    .card { background: white; padding: 48px 40px; border-radius: 16px; box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04); width: 100%; max-width: 540px; }
    .logo { text-align: center; color: var(--primary-color); margin-bottom: 24px; }
    h2 { text-align: center; margin-bottom: 8px; color: #1f2937; font-size: 28px; font-weight: 700; }
    .subtitle { text-align: center; color: #6b7280; margin-bottom: 32px; font-size: 14px; }
    .form-row { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }
    .form-group { margin-bottom: 20px; }
    label { display: block; margin-bottom: 8px; color: #374151; font-weight: 500; font-size: 14px; }
    input, select { width: 100%; padding: 12px 16px; border: 1.5px solid #e5e7eb; border-radius: 8px; font-size: 14px; transition: all 0.2s; }
    input:focus, select:focus { outline: none; border-color: var(--primary-color); box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.1); }
    select { cursor: pointer; }
    .btn-primary { width: 100%; padding: 14px; background: var(--primary-color); color: white; border: none; border-radius: 8px; cursor: pointer; font-weight: 600; font-size: 15px; transition: all 0.2s; margin-top: 8px; }
    .btn-primary:hover { background: var(--secondary-color); transform: translateY(-1px); box-shadow: 0 4px 12px rgba(37, 99, 235, 0.4); }
    .error-message { color: #dc2626; font-size: 12px; margin-top: 6px; }
    .alert-success { padding: 12px 16px; background: #d1fae5; color: #065f46; border-radius: 8px; margin-top: 20px; border-left: 4px solid var(--success-color); font-size: 14px; }
    .alert-error { padding: 12px 16px; background: #fee2e2; color: #991b1b; border-radius: 8px; margin-top: 20px; border-left: 4px solid var(--danger-color); font-size: 14px; }
    .footer-text { text-align: center; margin-top: 24px; color: #6b7280; font-size: 14px; }
    a { color: var(--primary-color); text-decoration: none; font-weight: 600; }
    a:hover { text-decoration: underline; }
  `]
})
export class RegisterComponent {
  username = '';
  email = '';
  password = '';
  confirmPassword = '';
  bankDetails = '';
  grade = '';
  role = 'ROLE_CUSTOMER';
  message = '';
  isError = false;
  
  usernameError = '';
  emailError = '';
  passwordError = '';
  confirmPasswordError = '';
  bankDetailsError = '';

  constructor(private authService: AuthService, private router: Router) {}
  
  validateUsername(): void {
    if (!this.username) {
      this.usernameError = '';
      return;
    }
    if (this.username.length < 3) {
      this.usernameError = 'Username must be at least 3 characters';
    } else {
      this.usernameError = '';
    }
  }
  
  validateEmail(): void {
    if (!this.email) {
      this.emailError = '';
      return;
    }
    const emailPattern = /^[a-zA-Z0-9]{3,}@gmail\.com$/;
    if (!emailPattern.test(this.email)) {
      this.emailError = 'Email must have at least 3 characters before @gmail.com';
    } else {
      this.emailError = '';
    }
  }
  
  validatePassword(): void {
    if (!this.password) {
      this.passwordError = '';
      return;
    }
    if (this.password.length < 6) {
      this.passwordError = 'Password must be at least 6 characters';
    } else if (!/[A-Z]/.test(this.password)) {
      this.passwordError = 'Password must contain at least one uppercase letter';
    } else if (!/[0-9]/.test(this.password)) {
      this.passwordError = 'Password must contain at least one number';
    } else {
      this.passwordError = '';
    }
  }
  
  validateConfirmPassword(): void {
    if (!this.confirmPassword) {
      this.confirmPasswordError = '';
      return;
    }
    if (this.password !== this.confirmPassword) {
      this.confirmPasswordError = 'Passwords do not match';
    } else {
      this.confirmPasswordError = '';
    }
  }
  
  validateBankDetails(): void {
    if (!this.bankDetails) {
      this.bankDetailsError = '';
      return;
    }
    const bankPattern = /^(SBI|ICICI|KVB)\d{10}$/;
    if (!bankPattern.test(this.bankDetails)) {
      this.bankDetailsError = 'Bank details must start with SBI, ICICI, or KVB followed by 10 digits';
    } else {
      this.bankDetailsError = '';
    }
  }

  onRegister(): void {
    this.validateUsername();
    this.validateEmail();
    this.validatePassword();
    this.validateConfirmPassword();
    this.validateBankDetails();
    
    if (!this.username || !this.email || !this.password || !this.confirmPassword || !this.bankDetails || !this.grade) {
      this.message = 'Please fill all fields';
      this.isError = true;
      return;
    }
    
    if (this.usernameError || this.emailError || this.passwordError || this.confirmPasswordError || this.bankDetailsError) {
      this.message = 'Please fix all errors before submitting';
      this.isError = true;
      return;
    }
    console.log('Registering:', { username: this.username, email: this.email, role: this.role, grade: this.grade });
    this.authService.register(this.username, this.email, this.password, this.confirmPassword, this.bankDetails, this.grade, this.role).subscribe({
      next: (response) => {
        console.log('Registration success:', response);
        this.message = 'Registration successful!';
        this.isError = false;
        setTimeout(() => this.router.navigate(['/login']), 2000);
      },
      error: (error) => {
        console.error('Registration error full:', error);
        if (error.status === 0) {
          this.message = 'Cannot connect to server. Please check if backend is running on port 8081';
        } else if (error.error && error.error.error) {
          this.message = error.error.error;
        } else if (error.error && error.error.message) {
          this.message = error.error.message;
        } else if (error.message) {
          this.message = error.message;
        } else {
          this.message = 'Registration failed. Status: ' + error.status;
        }
        this.isError = true;
      }
    });
  }
}
