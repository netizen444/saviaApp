import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Router } from '@angular/router';
import { Observable, of, BehaviorSubject } from 'rxjs';
import { catchError, tap } from 'rxjs/operators';
import { User } from '../models/user.model';
import { LoginCredentials } from '../models/loginCredentials.model';
import { RegisterUser } from '../models/registerUser.model';
import { LoginResponse } from '../models/loginRespone.model';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private apiUrl = 'http://localhost:8000/api/auth';
  private storageKey = {
    token: 'access_token',
  };

  public userSubject: BehaviorSubject<User | null> = new BehaviorSubject<User | null>(null);
  public currentUser: Observable<User | null> = this.userSubject.asObservable();

  constructor(private http: HttpClient, private router: Router) {
    this.loadCurrentUser();
  }

  public refreshUser(): void {
    const token = this.getToken();
    if (token) {
      this.http
        .get<any>(`${this.apiUrl}/me`)
        .pipe(
          tap((response) => {
            this.userSubject.next(response.user);
          }),
          catchError((error) => {
            this.logout();
            return of(null);
          })
        )
        .subscribe();
    } else {
      this.logout();
    }
  }

  private loadCurrentUser(): void {
    this.refreshUser();
  }

  public login(credentials: LoginCredentials): Observable<LoginResponse | null> {
    return this.http.post<LoginResponse>(`${this.apiUrl}/login`, credentials).pipe(
      tap((response) => {
        if (response) {
          localStorage.setItem(this.storageKey.token, response.access_token);
          this.userSubject.next(response.user);
        }
      }),
      catchError((error) => {
        console.error('Login failed', error);
        return of(null);
      })
    );
  }

  logout(): Observable<any> {
    const token = this.getToken();
    if (!token) {
      this.clearSession();
      return of(null);
    }
    const headers = new HttpHeaders().set('Authorization', `Bearer ${token}`);
    return this.http.post<any>(`${this.apiUrl}/logout`, {}, { headers }).pipe(
      tap(() => this.clearSession()),
      catchError((error) => {
        this.clearSession();
        console.error('Logout failed', error);
        return of(null);
      })
    );
  }

  private clearSession(): void {
    localStorage.removeItem(this.storageKey.token);
    this.userSubject.next(null);
    this.router.navigate(['/auth/login']);
  }

  register(userData: RegisterUser): Observable<any> {
    return this.http.post(`${this.apiUrl}/register`, userData);
  }

  getToken(): string | null {
    return localStorage.getItem(this.storageKey.token);
  }

  hasRole(requiredRole: string): boolean {
    const user = this.userSubject.getValue();
    if (user && user.roles) {
      return user.roles.some((role) => role.name === requiredRole);
    }
    return false;
  }

  /**
   * Devuelve el ID del usuario logueado actualmente.
   * @returns {number | null} El ID del usuario o null si no está logueado.
   */
  public getLoggedInUserId(): number | null {
    const user = this.userSubject.getValue();
    // Asegúrate de que tanto el usuario como su ID existan y sean un número.
    if (user && user.id) {
      return user.id;
    }
    return null;
  }
}
