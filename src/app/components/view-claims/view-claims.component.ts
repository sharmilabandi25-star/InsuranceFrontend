import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { ClaimService } from '../../services/claim.service';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-view-claims',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="container">
      <div class="header">
        <h2>My Claims</h2>
        <div>
          <button (click)="goBack()" class="btn-secondary">Submit New Claim</button>
          <button (click)="logout()" class="btn-logout">Logout</button>
        </div>
      </div>
      
      <div class="balance-card" *ngIf="balance">
        <h3>Claim Balance</h3>
        <div class="balance-info">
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
      
      <div *ngIf="claims.length === 0" class="no-claims">No claims found</div>
      <div *ngFor="let claim of claims" class="claim-card">
        <div class="claim-header">
          <h3>Claim #{{claim.id}}</h3>
          <span [ngClass]="'status status-' + claim.status.toLowerCase()">{{claim.status}}</span>
        </div>
        <p><strong>Policy:</strong> {{claim.policyNumber}}</p>
        <p><strong>Amount:</strong> ₹{{claim.amount}}</p>
        <p><strong>Reason:</strong> {{claim.reason}}</p>
      </div>
    </div>
  `,
  styles: [`
    .container { padding: 32px; max-width: 1100px; margin: 0 auto; min-height: 100vh; }
    .header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 32px; }
    .header h2 { color: #1f2937; font-size: 28px; font-weight: 700; margin: 0; }
    .header div { display: flex; gap: 12px; }
    button { padding: 12px 24px; border: none; border-radius: 8px; cursor: pointer; font-weight: 600; font-size: 14px; transition: all 0.2s; }
    .btn-secondary { background: var(--primary-color); color: white; }
    .btn-secondary:hover { background: var(--secondary-color); }
    .btn-logout { background: var(--danger-color); color: white; }
    .btn-logout:hover { background: #dc2626; }
    .balance-card { background: linear-gradient(135deg, var(--primary-color) 0%, var(--secondary-color) 100%); color: white; padding: 32px; border-radius: 16px; margin-bottom: 32px; box-shadow: var(--card-shadow-hover); }
    .balance-card h3 { margin: 0 0 24px 0; font-size: 20px; font-weight: 600; }
    .balance-info { display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 16px; }
    .balance-item { display: flex; flex-direction: column; padding: 16px; background: rgba(255,255,255,0.15); border-radius: 12px; backdrop-filter: blur(10px); }
    .balance-item .label { font-weight: 500; font-size: 13px; opacity: 0.9; margin-bottom: 8px; }
    .balance-item .value { font-weight: 700; font-size: 24px; }
    .balance-item .used { color: #fbbf24; }
    .balance-item .remaining { color: #34d399; }
    .no-claims { text-align: center; padding: 60px 40px; background: white; border-radius: 16px; box-shadow: var(--card-shadow); color: #6b7280; font-size: 16px; }
    .claim-card { background: white; padding: 24px; border-radius: 16px; box-shadow: var(--card-shadow); margin-bottom: 20px; transition: all 0.2s; }
    .claim-card:hover { box-shadow: var(--card-shadow-hover); transform: translateY(-2px); }
    .claim-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 16px; padding-bottom: 16px; border-bottom: 2px solid #f3f4f6; }
    .claim-header h3 { margin: 0; color: #1f2937; font-size: 18px; font-weight: 600; }
    .status { padding: 6px 16px; border-radius: 20px; font-size: 12px; font-weight: 600; text-transform: uppercase; letter-spacing: 0.5px; }
    .status-pending { background: #fef3c7; color: #92400e; }
    .status-approved { background: #d1fae5; color: #065f46; }
    .status-rejected { background: #fee2e2; color: #991b1b; }
    p { margin: 12px 0; color: #4b5563; font-size: 14px; }
    p strong { color: #1f2937; font-weight: 600; }
  `]
})
export class ViewClaimsComponent implements OnInit {
  claims: any[] = [];
  balance: any = null;

  constructor(
    private claimService: ClaimService,
    private authService: AuthService,
    private router: Router
  ) {}

  ngOnInit(): void {
    const username = localStorage.getItem('username');
    
    this.claimService.getAllClaims().subscribe({
      next: (response) => this.claims = response,
      error: () => this.claims = []
    });
    
    if (username) {
      this.claimService.getUserBalance(username).subscribe({
        next: (response) => this.balance = response,
        error: (err) => console.error('Error fetching balance:', err)
      });
    }
  }

  goBack(): void {
    this.router.navigate(['/submit-claim']);
  }

  logout(): void {
    this.authService.logout();
    this.router.navigate(['/login']);
  }
}
