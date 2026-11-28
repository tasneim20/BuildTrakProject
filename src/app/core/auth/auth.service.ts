import { Injectable, signal } from '@angular/core';
import { delay, Observable, of, tap } from 'rxjs';
import { AuthSession, LoginCredentials } from './auth.models';

/**
 * Replace the in-memory implementation with the real authentication endpoint
 * when the backend contract is available. Keeping it here prevents page
 * components from knowing about transport details.
 */
@Injectable({ providedIn: 'root' })
export class AuthService {
  readonly session = signal<AuthSession | null>(null);

  signIn(credentials: LoginCredentials): Observable<AuthSession> {
    const nextSession: AuthSession = {
      accessToken: 'local-development-session',
      email: credentials.email,
    };

    return of(nextSession).pipe(
      delay(450),
      tap((session) => this.session.set(session)),
    );
  }

  signOut(): void {
    this.session.set(null);
  }
}
