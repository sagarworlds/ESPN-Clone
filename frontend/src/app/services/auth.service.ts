import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, BehaviorSubject } from 'rxjs';
import { tap } from 'rxjs/operators';

export interface UserSession {
  token: string;
  username: string;
  role: string;
  email: string;
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private apiBaseUrl = 'http://localhost:5280/api/auth';
  private currentUserSubject = new BehaviorSubject<UserSession | null>(null);
  public currentUser$ = this.currentUserSubject.asObservable();

  constructor(private http: HttpClient) {
    this.loadSession();
  }

  register(user: any): Observable<any> {
    return this.http.post<any>(`${this.apiBaseUrl}/register`, user);
  }

  login(credentials: any): Observable<UserSession> {
    return this.http.post<UserSession>(`${this.apiBaseUrl}/login`, credentials).pipe(
      tap(session => {
        this.saveSession(session);
      })
    );
  }

  logout() {
    localStorage.removeItem('cricinfo_session');
    this.currentUserSubject.next(null);
  }

  public get currentUserValue(): UserSession | null {
    return this.currentUserSubject.value;
  }

  public get isLoggedIn(): boolean {
    return this.currentUserValue !== null;
  }

  public get userRole(): string {
    return this.currentUserValue?.role || 'Guest';
  }

  private saveSession(session: UserSession) {
    localStorage.setItem('cricinfo_session', JSON.stringify(session));
    this.currentUserSubject.next(session);
  }

  private loadSession() {
    const sessionStr = localStorage.getItem('cricinfo_session');
    if (sessionStr) {
      try {
        const session: UserSession = JSON.parse(sessionStr);
        this.currentUserSubject.next(session);
      } catch (e) {
        localStorage.removeItem('cricinfo_session');
      }
    }
  }
}
