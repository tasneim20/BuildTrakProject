import { Injectable, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';

import { Observable, map, switchMap, tap } from 'rxjs';

import { environment } from '../../../environments/environment.local';

import { AuthSession, LoginCredentials, ApiResponse } from './auth.models';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private readonly http = inject(HttpClient);

  readonly session = signal<AuthSession | null>(null);

  signIn(credentials: LoginCredentials): Observable<AuthSession> {
    const loginRequest = {
      email: credentials.email,
      password: credentials.password,
    };

    return this.http
      .post<ApiResponse<null>>(environment.api.auth.login, loginRequest, { withCredentials: true })
      .pipe(
        switchMap((response) => {
          if (!response.success) {
            throw new Error(response.message);
          }

          return this.getCurrentUser();
        }),
      );
  }

  getCurrentUser(): Observable<AuthSession> {
    return this.http
      .get<ApiResponse<AuthSession>>(environment.api.auth.me, { withCredentials: true })
      .pipe(
        map((response) => {
          if (!response.success || !response.data) {
            throw new Error('Unable to retrieve user information.');
          }

          return response.data;
        }),
        tap((user) => this.session.set(user)),
      );
  }

  signOut(): Observable<void> {
    return this.http
      .post<ApiResponse<null>>(environment.api.auth.logout, {}, { withCredentials: true })
      .pipe(
        tap(() => this.session.set(null)),
        map(() => undefined),
      );
  }
}
