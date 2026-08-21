import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { HeaderComponent } from '../../shared/header/header';
import { SidebarComponent } from '../../shared/sidebar/sidebar';
import { ProjectService } from '../../../core/services/project.service';
import { AuthService } from '../../../core/services/auth.service';
import { Project } from '../../../core/models/project.model';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink, HeaderComponent, SidebarComponent],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.scss'
})
export class DashboardComponent implements OnInit {
  projects: Project[] = [];
  errorMessage = '';
  editingProjectId: number | null = null;
  editData = { projectName: '', startDate: '', endDate: '' };

  navItems = [
    { label: 'Dashboard', icon: '🏠', route: '/owner/dashboard' },
    { label: 'Issues', icon: '📋', route: '/owner/issues' },
    { label: 'Create Project', icon: '📁', route: '/owner/create-project' },
    { label: 'Create Issue', icon: '➕', route: '/owner/create-issue' },
  ];

  constructor(
    private projectService: ProjectService,
    private authService: AuthService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    const ownerId = +(this.authService.getUserId() ?? 0);
    this.projectService.getProjectsByOwnerIdMapped(ownerId).subscribe({
      next: (data: any[]) => { this.projects = data; this.cdr.detectChanges(); },
      error: (err) => {
        this.errorMessage = err?.error?.message || 'Failed to load projects.';
        this.cdr.detectChanges();
      }
    });
  }

  deleteProject(id: number): void {
    if (!confirm('Delete this project? All its issues will also be removed.')) return;
    this.projectService.deleteProject(id).subscribe({
      next: () => { this.projects = this.projects.filter(p => p.id !== id); this.cdr.detectChanges(); }
    });
  }

  startEdit(p: any): void {
    this.editingProjectId = p.id;
    this.editData = { projectName: p.projectName, startDate: p.startDate, endDate: p.endDate };
  }

  saveEdit(p: any): void {
    const ownerId = +(this.authService.getUserId() ?? 0);
    this.projectService.updateProject(p.id, { ...this.editData, ownerId }).subscribe({
      next: () => {
        const idx = this.projects.findIndex(x => x.id === p.id);
        if (idx !== -1) this.projects[idx] = { ...this.projects[idx], ...this.editData };
        this.editingProjectId = null;
        this.cdr.detectChanges();
      },
      error: (err: any) => { alert(err?.error?.message || 'Failed to update project.'); }
    });
  }

  cancelEdit(): void {
    this.editingProjectId = null;
  }
}
