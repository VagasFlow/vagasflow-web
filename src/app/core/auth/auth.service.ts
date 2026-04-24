import { Injectable, computed, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { catchError, Observable, of, tap } from 'rxjs';

import { User } from '../models/user.model';
import { environment } from '../../../environments/environment';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly http = inject(HttpClient);
  private readonly router = inject(Router);

  private readonly _currentUser = signal<User | null>(null);
  private readonly _initialized = signal(false);

  readonly currentUser = this._currentUser.asReadonly();
  readonly isAuthenticated = computed(() => this._currentUser() !== null);
  readonly isPro = computed(() => this._currentUser()?.plan === 'PRO');
  readonly initialized = this._initialized.asReadonly();

  loginWithGithub(): void {
    window.location.href = `${environment.apiUrl}/oauth2/authorization/github`;
  }

  loginWithGoogle(): void {
    window.location.href = `${environment.apiUrl}/oauth2/authorization/google`;
  }

  handleCallback(): void {
    this.loadCurrentUser().subscribe({
      next: () => this.router.navigateByUrl('/dashboard'),
      error: () => this.router.navigateByUrl('/'),
    });
  }

  loadCurrentUser(): Observable<User> {
    return this.http.get<User>(`${environment.apiUrl}/api/v1/auth/me`).pipe(
      tap((user) => this._currentUser.set(user)),
    );
  }

  initSession(): Observable<User | null> {
    return this.http.get<User>(`${environment.apiUrl}/api/v1/auth/me`).pipe(
      tap((user) => {
        this._currentUser.set(user);
        this._initialized.set(true);
      }),
      catchError(() => {
        this._initialized.set(true);
        return of(null);
      }),
    );
  }

  logout(): void {
    this.http.post(`${environment.apiUrl}/api/v1/auth/logout`, {}).subscribe({
      next: () => {
        this._currentUser.set(null);
        this.router.navigateByUrl('/');
      },
      error: () => {
        this._currentUser.set(null);
        this.router.navigateByUrl('/');
      },
    });
  }
}
