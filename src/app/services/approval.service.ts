import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ApprovalService {
  private apiUrl = 'http://localhost:9093';

  constructor(private http: HttpClient) {}

  getAllClaims(): Observable<any> {
    return this.http.get(`${this.apiUrl}/claims/all`);
  }

  approveClaim(claimId: number): Observable<any> {
    return this.http.put(`http://localhost:9094/approve/${claimId}`, {});
  }

  rejectClaim(claimId: number): Observable<any> {
    return this.http.put(`http://localhost:9094/approve/${claimId}/reject`, {});
  }
}
