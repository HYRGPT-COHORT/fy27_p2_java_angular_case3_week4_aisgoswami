import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { HeaderComponent } from '../../shared/header/header';
import { SidebarComponent } from '../../shared/sidebar/sidebar';
import { IssueService } from '../../../core/services/issue.service';
import { ProjectService } from '../../../core/services/project.service';
import { UserService } from '../../../core/services/user.service';
import { AuthService } from '../../../core/services/auth.service';
import { Project } from '../../../core/models/project.model';

@Component({
  selector: 'app-create-issue',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink, HeaderComponent, SidebarComponent],
  templateUrl: './create-issue.html',
  styleUrl: './create-issue.scss'
})
export class CreateIssueComponent implements OnInit {
  form: FormGroup;
  projects: Project[] = [];
  validAssigneeIds: number[] = [];
  isLoading = false;
  errorMessage = '';
  successMessage = '';

  navItems = [
    { label: 'Dashboard', icon: '\ud83c\udfe0', route: '/owner/dashboard' },
    { label: 'Issues', icon: '\ud83d\udccb', route: '/owner/issues' },
    { label: 'Create Project', icon: '\ud83d\udcc1', route: '/owner/create-project' },
    { label: 'Create Issue', icon: '\u2795', route: '/owner/create-issue' },
  ];

  constructor(
    private fb: FormBuilder,
    private issueService: IssueService,
    private projectService: ProjectService,
    private userService: UserService,
    private authService: AuthService,
    private router: Router
  ) {
    this.form = this.fb.group({
      summary: ['', [Validators.required, Validators.minLength(5)]],
      description: ['', Validators.required],
      type: [2, Validators.required],
      priority: [1, Validators.required],
      status: [0, Validators.required],
      projectId: ['', Validators.required],
      assigneeId: [null, [Validators.required, Validators.min(1)]],
      tags: [''],
      storyPoint: [1, [Validators.required, Validators.min(1)]],
      sprint: [1, [Validators.required, Validators.min(1)]],
    });
  }

  ngOnInit(): void {
    const ownerId = +(this.authService.getUserId() ?? 0);
    this.projectService.getProjectsByOwnerIdMapped(ownerId).subscribe({
      next: (data: any[]) => { this.projects = data; }
    });
    this.userService.getAssignees().subscribe({
      next: (users) => { this.validAssigneeIds = users.map(u => u.id); },
      error: () => { /* validation skipped if fetch fails */ }
    });
  }

  onSubmit(): void {
    if (this.form.invalid) return;
    this.isLoading = true;
    this.errorMessage = '';

    const val = this.form.value;
    const enteredId = +val.assigneeId;

    // Reject if the ID belongs to an owner (backend does not support assigning to owners)
    if (this.validAssigneeIds.length > 0 && !this.validAssigneeIds.includes(enteredId)) {
      this.isLoading = false;
      this.errorMessage = `User ID ${enteredId} is not a valid assignee. Valid IDs: ${this.validAssigneeIds.join(', ')}`;
      return;
    }

    const priorities: Record<number, string> = { 0: 'LOW', 1: 'MEDIUM', 2: 'HIGH', 3: 'CRITICAL' };
    const statuses: Record<number, string> = { 0: 'OPEN', 1: 'IN_PROGRESS', 2: 'RESOLVED', 3: 'CLOSED' };
    const payload = {
      summary: val.summary,
      description: val.description,
      priority: priorities[val.priority] ?? 'MEDIUM',
      status: statuses[val.status] ?? 'OPEN',
      projectId: +val.projectId,
      assigneeId: +val.assigneeId,
      createdBy: +(this.authService.getUserId() ?? 0),
    };

    this.issueService.createIssue(payload as any).subscribe({
      next: () => {
        this.isLoading = false;
        this.successMessage = 'Issue created successfully!';
        setTimeout(() => this.router.navigate(['/owner/dashboard']), 1200);
      },
      error: (err: any) => {
        this.isLoading = false;
        this.errorMessage = err.error?.message || 'Failed to create issue.';
      }
    });
  }
}
