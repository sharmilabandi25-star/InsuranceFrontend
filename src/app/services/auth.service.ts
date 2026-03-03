import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private apiUrl = 'http://localhost:9092/auth';

  constructor(private http: HttpClient) {}

  register(username: string, email: string, password: string, confirmPassword: string, bankDetails: string, grade: string, role: string): Observable<any> {
    return this.http.post(`${this.apiUrl}/register`, { username, email, password, confirmPassword, role, bankDetails, grade });
  }

  login(username: string, password: string): Observable<any> {
    return this.http.post(`${this.apiUrl}/login`, { username, password }).pipe(
      tap((response: any) => {
        if (response.token) {
          localStorage.setItem('token', response.token);
          localStorage.setItem('username', response.username);
          localStorage.setItem('role', response.role);
        }
      })
    );
  }

  logout(): void {
    localStorage.clear();
  }

  getToken(): string | null {
    return localStorage.getItem('token');
  }

  getRole(): string | null {
    return localStorage.getItem('role');
  }

  isCustomer(): boolean {
    return this.getRole() === 'ROLE_CUSTOMER';
  }

  isOfficer(): boolean {
    return this.getRole() === 'ROLE_OFFICER';
  }
}
