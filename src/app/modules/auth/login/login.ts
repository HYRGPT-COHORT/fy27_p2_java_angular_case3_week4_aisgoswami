import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';
import { finalize } from 'rxjs/operators';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './login.html',
  styleUrls: ['./login.scss']
})
export class LoginComponent {
  model = {
    email: '',
    password: ''
  };

  isLoading = false;
  errorMessage = '';

  constructor(private router: Router, private authService: AuthService) {}

  onSubmit(form: NgForm): void {
    if (form.invalid) {
      form.control.markAllAsTouched();
      return;
    }

    this.isLoading = true;
    this.errorMessage = '';

    this.authService
      .login({ email: this.model.email, password: this.model.password })
      .pipe(finalize(() => (this.isLoading = false)))
      .subscribe({
        next: () => {
          // Use stored role (normalized) to decide navigation
          const role = this.authService.getRole();
          if (role === 'Project Owner') {
            this.router.navigate(['/owner/dashboard']);
          } else {
            this.router.navigate(['/assignee/dashboard']);
          }
        },
        error: (err) => {
          this.errorMessage = err?.error?.message || 'Login failed. Please check credentials.';
        }
      });
  }
}