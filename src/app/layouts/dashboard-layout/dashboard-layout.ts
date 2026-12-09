import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';

import { Router, RouterOutlet, RouterLink, RouterLinkActive } from '@angular/router';

import { AuthService } from '../../core/auth/auth.service';

@Component({
  selector: 'app-dashboard-layout',
  standalone: true,
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  templateUrl: './dashboard-layout.html',
  styleUrl: './dashboard-layout.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DashboardLayoutComponent {
  private readonly authService = inject(AuthService);
  private readonly router = inject(Router);

  readonly currentUser = this.authService.session;

  readonly isSidebarOpen = signal(false);
  readonly isLoggingOut = signal(false);

  readonly fullName = computed(() => {
    const user = this.currentUser();

    if (!user) {
      return 'User';
    }

    return `${user.firstName} ${user.lastName}`.trim();
  });

  readonly userInitials = computed(() => {
    const user = this.currentUser();

    if (!user) {
      return 'U';
    }

    const firstInitial = user.firstName?.charAt(0) ?? '';
    const lastInitial = user.lastName?.charAt(0) ?? '';

    return `${firstInitial}${lastInitial}`.toUpperCase() || 'U';
  });

  readonly userRole = computed(() => {
    const role = this.currentUser()?.role;

    if (!role) {
      return 'User';
    }

    return role
      .replace(/_/g, ' ')
      .toLowerCase()
      .replace(/\b\w/g, (letter) => letter.toUpperCase());
  });

  toggleSidebar(): void {
    this.isSidebarOpen.update((isOpen) => !isOpen);
  }

  closeSidebar(): void {
    this.isSidebarOpen.set(false);
  }

  logout(): void {
    if (this.isLoggingOut()) {
      return;
    }

    this.isLoggingOut.set(true);

    this.authService.signOut().subscribe({
      next: () => {
        this.isLoggingOut.set(false);
        this.closeSidebar();
        this.router.navigate(['/auth/login']);
      },

      error: () => {
        // Clear local authentication state if the session
        // has already expired or the server is unavailable.
        this.authService.session.set(null);

        this.isLoggingOut.set(false);
        this.closeSidebar();
        this.router.navigate(['/auth/login']);
      },
    });
  }
}
