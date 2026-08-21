import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './header.html',
  styleUrl: './header.scss'
})
export class HeaderComponent {
  name: string;
  role: string;

  constructor(private authService: AuthService, private router: Router) {
    this.name = this.authService.getName() ?? 'User';
    this.role = this.authService.getRole() ?? '';
  }

  logout(): void {
    this.authService.logout();
  }
}
