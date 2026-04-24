import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';

import { AuthService } from '../../core/auth/auth.service';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  template: `
    <div class="min-h-screen bg-surface p-8">
      <div class="max-w-4xl mx-auto">
        <div class="flex items-center justify-between mb-8">
          <h1 class="text-2xl font-bold text-on-surface">Dashboard</h1>
          <button
            (click)="logout()"
            class="px-4 py-2 bg-error text-on-error rounded-lg font-medium cursor-pointer hover:bg-error-dim transition-colors"
          >
            Sair
          </button>
        </div>
        @if (authService.currentUser(); as user) {
          <div class="bg-surface-container-lowest rounded-xl p-6 border border-surface-container-highest/30 shadow-sm">
            <div class="flex items-center gap-4">
              @if (user.avatarUrl) {
                <img [src]="user.avatarUrl" [alt]="user.name" class="w-16 h-16 rounded-full" />
              }
              <div>
                <h2 class="text-lg font-semibold text-on-surface">{{ user.name }}</h2>
                <p class="text-on-surface-variant">{{ user.email }}</p>
                <span class="inline-block mt-1 px-2 py-0.5 text-xs font-bold rounded-full"
                  [class]="user.plan === 'PRO' ? 'bg-primary text-on-primary' : 'bg-surface-container-high text-on-surface-variant'">
                  {{ user.plan }}
                </span>
              </div>
            </div>
          </div>
        }
      </div>
    </div>
  `,
})
export class DashboardComponent {
  readonly authService = inject(AuthService);
  private readonly router = inject(Router);

  logout(): void {
    this.authService.logout();
  }
}
