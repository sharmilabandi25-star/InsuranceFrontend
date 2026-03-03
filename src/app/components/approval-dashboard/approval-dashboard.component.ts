import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApprovalService } from '../../services/approval.service';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-approval-dashboard',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="container">
      <div class="header">
        <h2>Approval Dashboard</h2>
        <button (click)="logout()" class="btn-logout">Logout</button>
      </div>
      
      <div class="stats-card">
        <div class="stat-item">
          <div class="stat-icon">✓</div>
          <div class="stat-content">
            <div class="stat-label">Total Approved</div>
            <div class="stat-value">₹{{totalApprovedAmount | number}}</div>
          </div>
        </div>
        <div class="stat-item">
          <div class="stat-icon">📋</div>
          <div class="stat-content">
            <div class="stat-label">Claims Approved</div>
            <div class="stat-value">{{approvedCount}}</div>
          </div>
        </div>
        <div class="stat-item">
          <div class="stat-icon">⏳</div>
          <div class="stat-content">
            <div class="stat-label">Pending Claims</div>
            <div class="stat-value">{{pendingCount}}</div>
          </div>
        </div>
      </div>
      
      <div class="search-bar">
        <input 
          [(ngModel)]="searchUsername" 
          type="text" 
          placeholder="Search by Username..." 
          (input)="filterClaims()"
          class="search-input">
        <button *ngIf="searchUsername" (click)="clearSearch()" class="btn-clear">Clear</button>
      </div>
      
      <div *ngIf="message" [ngClass]="isError ? 'alert-error' : 'alert-success'">{{message}}</div>
      <div *ngIf="filteredClaims.length === 0" class="no-claims">No claims to review</div>
      <div *ngFor="let claim of filteredClaims" class="claim-card">
        <div class="claim-header">
          <h3>Claim #{{claim.id}}</h3>
          <span [ngClass]="'status status-' + claim.status.toLowerCase()">{{claim.status}}</span>
        </div>
        <p><strong>Customer:</strong> {{claim.username}}</p>
        <p><strong>Policy:</strong> {{claim.policyNumber}}</p>
        <p><strong>Amount:</strong> ₹{{claim.amount | number}}</p>
        <p><strong>Reason:</strong> {{claim.reason}}</p>
        <div *ngIf="claim.status === 'PENDING'" class="actions">
          <button (click)="approve(claim.id)" class="btn-approve">Approve</button>
          <button (click)="reject(claim.id)" class="btn-reject">Reject</button>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .container { padding: 32px; max-width: 1100px; margin: 0 auto; min-height: 100vh; }
    .header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 32px; }
    .header h2 { color: #1f2937; font-size: 28px; font-weight: 700; margin: 0; }
    .stats-card { display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: 20px; margin-bottom: 32px; }
    .stat-item { background: white; padding: 24px; border-radius: 16px; box-shadow: var(--card-shadow); display: flex; align-items: center; gap: 16px; transition: all 0.2s; }
    .stat-item:hover { box-shadow: var(--card-shadow-hover); transform: translateY(-2px); }
    .stat-icon { width: 48px; height: 48px; background: linear-gradient(135deg, var(--primary-color), var(--secondary-color)); color: white; border-radius: 12px; display: flex; align-items: center; justify-content: center; font-size: 24px; font-weight: bold; }
    .stat-content { flex: 1; }
    .stat-label { color: #6b7280; font-size: 13px; font-weight: 500; margin-bottom: 4px; }
    .stat-value { color: #1f2937; font-size: 24px; font-weight: 700; }
    .search-bar { margin-bottom: 24px; display: flex; gap: 12px; }
    .search-input { flex: 1; padding: 12px 16px; border: 1.5px solid #e5e7eb; border-radius: 8px; font-size: 14px; transition: all 0.2s; }
    .search-input:focus { outline: none; border-color: var(--primary-color); box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.1); }
    .btn-clear { padding: 12px 24px; background: #6b7280; color: white; border: none; border-radius: 8px; cursor: pointer; font-weight: 600; font-size: 14px; transition: all 0.2s; }
    .btn-clear:hover { background: #4b5563; }
    button { padding: 12px 24px; border: none; border-radius: 8px; cursor: pointer; font-weight: 600; font-size: 14px; transition: all 0.2s; }
    .btn-logout { background: var(--danger-color); color: white; }
    .btn-logout:hover { background: #dc2626; }
    .alert-success { padding: 12px 16px; background: #d1fae5; color: #065f46; border-radius: 8px; margin-bottom: 24px; border-left: 4px solid var(--success-color); font-size: 14px; }
    .alert-error { padding: 12px 16px; background: #fee2e2; color: #991b1b; border-radius: 8px; margin-bottom: 24px; border-left: 4px solid var(--danger-color); font-size: 14px; }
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
    .actions { margin-top: 20px; padding-top: 20px; border-top: 2px solid #f3f4f6; display: flex; gap: 12px; }
    .btn-approve { background: var(--success-color); color: white; flex: 1; }
    .btn-approve:hover { background: #059669; transform: translateY(-1px); box-shadow: 0 4px 12px rgba(16, 185, 129, 0.4); }
    .btn-reject { background: var(--danger-color); color: white; flex: 1; }
    .btn-reject:hover { background: #dc2626; transform: translateY(-1px); box-shadow: 0 4px 12px rgba(239, 68, 68, 0.4); }
  `]
})
export class ApprovalDashboardComponent implements OnInit {
  claims: any[] = [];
  filteredClaims: any[] = [];
  searchUsername: string = '';
  message = '';
  isError = false;
  totalApprovedAmount = 0;
  approvedCount = 0;
  pendingCount = 0;

  constructor(
    private approvalService: ApprovalService,
    private authService: AuthService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loadClaims();
  }

  loadClaims(): void {
    console.log('Loading claims for officer...');
    this.approvalService.getAllClaims().subscribe({
      next: (response) => {
        console.log('Claims loaded:', response);
        this.claims = response;
        this.filteredClaims = response;
        this.calculateStats();
      },
      error: (error) => {
        console.error('Error loading claims:', error);
        this.claims = [];
        this.filteredClaims = [];
      }
    });
  }
  
  calculateStats(): void {
    this.totalApprovedAmount = this.claims
      .filter(c => c.status === 'APPROVED')
      .reduce((sum, c) => sum + c.amount, 0);
    
    this.approvedCount = this.claims.filter(c => c.status === 'APPROVED').length;
    this.pendingCount = this.claims.filter(c => c.status === 'PENDING').length;
  }
  
  filterClaims(): void {
    if (this.searchUsername && this.searchUsername.trim()) {
      const search = this.searchUsername.toLowerCase().trim();
      this.filteredClaims = this.claims.filter(c => 
        c.username.toLowerCase().includes(search)
      );
    } else {
      this.filteredClaims = this.claims;
    }
  }
  
  clearSearch(): void {
    this.searchUsername = '';
    this.filteredClaims = this.claims;
  }

  approve(claimId: number): void {
    console.log('Approving claim:', claimId);
    this.approvalService.approveClaim(claimId).subscribe({
      next: (response) => {
        console.log('Approve response:', response);
        this.message = 'Claim approved successfully!';
        this.isError = false;
        this.loadClaims();
      },
      error: (error) => {
        console.error('Approve error:', error);
        this.message = 'Failed to approve claim';
        this.isError = true;
      }
    });
  }

  reject(claimId: number): void {
    console.log('Rejecting claim:', claimId);
    this.approvalService.rejectClaim(claimId).subscribe({
      next: (response) => {
        console.log('Reject response:', response);
        this.message = 'Claim rejected successfully!';
        this.isError = false;
        this.loadClaims();
      },
      error: (error) => {
        console.error('Reject error:', error);
        this.message = 'Failed to reject claim';
        this.isError = true;
      }
    });
  }

  logout(): void {
    this.authService.logout();
    this.router.navigate(['/login']);
  }
}
