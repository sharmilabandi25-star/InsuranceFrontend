import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { ClaimService } from '../../services/claim.service';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-submit-claim',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="container">
      <div class="header">
        <h2>Submit Claim</h2>
        <div>
          <button (click)="viewClaims()" class="btn-secondary">View Claims</button>
          <button (click)="logout()" class="btn-logout">Logout</button>
        </div>
      </div>
      
      <div class="balance-card" *ngIf="balance">
        <h3>Your Claim Balance</h3>
        <div class="balance-grid">
          <div class="balance-item">
            <span class="label">Grade:</span>
            <span class="value">{{balance.grade}}</span>
          </div>
          <div class="balance-item">
            <span class="label">Total Limit:</span>
            <span class="value">₹{{balance.claimLimit | number}}</span>
          </div>
          <div class="balance-item">
            <span class="label">Used Amount:</span>
            <span class="value used">₹{{balance.usedAmount | number}}</span>
          </div>
          <div class="balance-item">
            <span class="label">Remaining:</span>
            <span class="value remaining">₹{{balance.remainingAmount | number}}</span>
          </div>
        </div>
      </div>
      
      <div class="card">
        <form (ngSubmit)="onSubmit()">
          <div class="form-group">
            <label>Policy Number</label>
            <input [(ngModel)]="policyNumber" name="policyNumber" placeholder="Enter policy number" required>
            <div class="error-message" *ngIf="policyNumberError">{{policyNumberError}}</div>
          </div>
          <div class="form-group">
            <label>Amount</label>
            <input [(ngModel)]="amount" name="amount" type="number" placeholder="Enter claim amount" required>
            <div class="error-message" *ngIf="amountError">{{amountError}}</div>
          </div>
          <div class="form-group">
            <label>Reason</label>
            <textarea [(ngModel)]="reason" name="reason" placeholder="Enter reason for claim" rows="4" required></textarea>
            <div class="error-message" *ngIf="reasonError">{{reasonError}}</div>
          </div>
          <button type="submit">Submit Claim</button>
        </form>
        <div *ngIf="message" [class]="isError ? 'alert-error' : 'alert-success'">{{message}}</div>
      </div>
    </div>
  `,
  styles: [`
    .container { padding: 32px; max-width: 900px; margin: 0 auto; min-height: 100vh; }
    .header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 32px; }
    .header h2 { color: #1f2937; font-size: 28px; font-weight: 700; margin: 0; }
    .header div { display: flex; gap: 12px; }
    .balance-card { background: linear-gradient(135deg, var(--primary-color) 0%, var(--secondary-color) 100%); color: white; padding: 32px; border-radius: 16px; margin-bottom: 32px; box-shadow: var(--card-shadow-hover); }
    .balance-card h3 { margin: 0 0 24px 0; font-size: 20px; font-weight: 600; }
    .balance-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 16px; }
    .balance-item { display: flex; flex-direction: column; padding: 16px; background: rgba(255,255,255,0.15); border-radius: 12px; backdrop-filter: blur(10px); }
    .balance-item .label { font-weight: 500; font-size: 13px; opacity: 0.9; margin-bottom: 8px; }
    .balance-item .value { font-weight: 700; font-size: 24px; }
    .balance-item .used { color: #fbbf24; }
    .balance-item .remaining { color: #34d399; }
    .card { background: white; padding: 32px; border-radius: 16px; box-shadow: var(--card-shadow); }
    .form-group { margin-bottom: 20px; }
    label { display: block; margin-bottom: 8px; color: #374151; font-weight: 500; font-size: 14px; }
    .error-message { color: #dc2626; font-size: 12px; margin-top: 6px; }
    input, textarea { width: 100%; padding: 12px 16px; border: 1.5px solid #e5e7eb; border-radius: 8px; font-size: 14px; transition: all 0.2s; font-family: inherit; }
    input:focus, textarea:focus { outline: none; border-color: var(--primary-color); box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.1); }
    textarea { resize: vertical; min-height: 100px; }
    button { padding: 12px 24px; border: none; border-radius: 8px; cursor: pointer; font-weight: 600; font-size: 14px; transition: all 0.2s; }
    button[type="submit"] { width: 100%; background: var(--success-color); color: white; padding: 14px; }
    button[type="submit"]:hover { background: #059669; transform: translateY(-1px); box-shadow: 0 4px 12px rgba(16, 185, 129, 0.4); }
    .btn-secondary { background: var(--primary-color); color: white; }
    .btn-secondary:hover { background: var(--secondary-color); }
    .btn-logout { background: var(--danger-color); color: white; }
    .btn-logout:hover { background: #dc2626; }
    .alert-success { padding: 12px 16px; background: #d1fae5; color: #065f46; border-radius: 8px; margin-top: 16px; border-left: 4px solid var(--success-color); font-size: 14px; }
    .alert-error { padding: 12px 16px; background: #fee2e2; color: #991b1b; border-radius: 8px; margin-top: 16px; border-left: 4px solid var(--danger-color); font-size: 14px; }
  `]
})
export class SubmitClaimComponent implements OnInit {
  policyNumber = '';
  amount: number | null = null;
  reason = '';
  message = '';
  isError = false;
  balance: any = null;
  
  policyNumberError = '';
  amountError = '';
  reasonError = '';

  constructor(
    private claimService: ClaimService,
    private authService: AuthService,
    private router: Router
  ) {}
  
  ngOnInit(): void {
    const username = localStorage.getItem('username');
    if (username) {
      this.loadBalance();
    }
  }
  
  loadBalance(): void {
    const username = localStorage.getItem('username');
    if (username) {
      this.claimService.getUserBalance(username).subscribe({
        next: (response) => this.balance = response,
        error: (err) => console.error('Error fetching balance:', err)
      });
    }
  }

  onSubmit(): void {
    this.policyNumberError = '';
    this.amountError = '';
    this.reasonError = '';
    this.message = '';
    
    // Validate all fields
    if (!this.policyNumber || this.policyNumber.trim() === '') {
      this.policyNumberError = 'Policy number is required';
    }
    
    if (!this.amount || this.amount <= 0) {
      this.amountError = 'Amount must be greater than 0';
    }
    
    if (!this.reason || this.reason.trim() === '') {
      this.reasonError = 'Reason is required';
    }
    
    // If any validation fails, stop submission
    if (this.policyNumberError || this.amountError || this.reasonError) {
      this.message = 'Please fill all fields correctly';
      this.isError = true;
      return;
    }
    
    this.claimService.submitClaim(this.policyNumber, this.amount!, this.reason).subscribe({
      next: () => {
        this.message = 'Claim submitted successfully!';
        this.isError = false;
        this.policyNumber = '';
        this.amount = null;
        this.reason = '';
        this.loadBalance();
      },
      error: (error) => {
        console.error('Submit claim error:', error);
        if (error.error && error.error.error) {
          this.message = error.error.error;
        } else if (error.error && error.error.message) {
          this.message = error.error.message;
        } else if (error.message) {
          this.message = error.message;
        } else {
          this.message = 'Failed to submit claim. Status: ' + error.status;
        }
        this.isError = true;
      }
    });
  }

  viewClaims(): void {
    this.router.navigate(['/view-claims']);
  }

  logout(): void {
    this.authService.logout();
    this.router.navigate(['/login']);
  }
}
