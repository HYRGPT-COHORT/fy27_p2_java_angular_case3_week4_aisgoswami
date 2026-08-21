import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { HeaderComponent } from '../../shared/header/header';
import { SidebarComponent } from '../../shared/sidebar/sidebar';
import { ProjectService } from '../../../core/services/project.service';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-create-project',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink, HeaderComponent, SidebarComponent],
  templateUrl: './create-project.html',
  styleUrl: './create-project.scss'
})
export class CreateProjectComponent {
  form: FormGroup;
  isLoading = false;
  errorMessage = '';
  successMessage = '';

  navItems = [
    { label: 'Dashboard', icon: '🏠', route: '/owner/dashboard' },
    { label: 'Issues', icon: '📋', route: '/owner/issues' },
    { label: 'Create Project', icon: '📁', route: '/owner/create-project' },
    { label: 'Create Issue', icon: '➕', route: '/owner/create-issue' },
  ];

  constructor(
    private fb: FormBuilder,
    private projectService: ProjectService,
    private authService: AuthService,
    private router: Router
  ) {
    this.form = this.fb.group({
      projectName: ['', [Validators.required, Validators.minLength(3)]],
      startDate: ['', Validators.required],
      endDate: ['', Validators.required],
    });
  }

  onSubmit(): void {
    if (this.form.invalid) return;
    this.isLoading = true;
    this.errorMessage = '';

    const { projectName, startDate, endDate } = this.form.value;
    const payload = {
      projectName,
      ownerId: +(this.authService.getUserId() ?? 0),
      startDate,
      endDate,
    };

    this.projectService.createProject(payload).subscribe({
      next: () => {
        this.isLoading = false;
        this.successMessage = 'Project created successfully!';
        setTimeout(() => this.router.navigate(['/owner/dashboard']), 1200);
      },
      error: (err: any) => {
        this.isLoading = false;
        this.errorMessage = err.error?.message || 'Failed to create project.';
      }
    });
  }
}
