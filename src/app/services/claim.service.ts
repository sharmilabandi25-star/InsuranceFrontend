import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ClaimService {
  private apiUrl = 'http://localhost:9093/claims';

  constructor(private http: HttpClient) {}

  submitClaim(policyNumber: string, amount: number, reason: string): Observable<any> {
    const token = localStorage.getItem('token');
    const headers = new HttpHeaders().set('Authorization', `Bearer ${token}`);
    return this.http.post(`${this.apiUrl}/submit`, { policyNumber, amount, reason }, { headers });
  }
  
  getUserBalance(username: string): Observable<any> {
    return this.http.get(`http://localhost:9092/auth/balance/${username}`);
  }

  getAllClaims(): Observable<any> {
    const username = localStorage.getItem('username');
    const role = localStorage.getItem('role');
    
    console.log('Getting claims for:', { username, role });
    
    if (role === 'ROLE_CUSTOMER' && username) {
      // For customers, add username as query parameter
      console.log('Sending username as query param:', username);
      return this.http.get(`${this.apiUrl}/all?username=${username}`);
    } else {
      // For officers, get all claims
      console.log('Getting all claims (officer)');
      return this.http.get(`${this.apiUrl}/all`);
    }
  }
}
