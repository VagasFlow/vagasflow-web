import { Component, inject } from '@angular/core';

import { AuthService } from '../../../core/auth/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss',
})
export class LoginComponent {
  private readonly authService = inject(AuthService);

  loginWithGithub(): void {
    this.authService.loginWithGithub();
  }

  loginWithGoogle(): void {
    this.authService.loginWithGoogle();
  }
}
