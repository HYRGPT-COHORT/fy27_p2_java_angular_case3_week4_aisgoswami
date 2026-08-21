import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { HeaderComponent } from '../../shared/header/header';
import { SidebarComponent } from '../../shared/sidebar/sidebar';
import { IssueCardComponent } from '../../shared/issue-card/issue-card';
import { IssueService } from '../../../core/services/issue.service';
import { ProjectService } from '../../../core/services/project.service';
import { UserService } from '../../../core/services/user.service';
import { AuthService } from '../../../core/services/auth.service';
import { Issue } from '../../../core/models/issue.model';
import { Project } from '../../../core/models/project.model';

@Component({
  selector: 'app-issues',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink, HeaderComponent, SidebarComponent, IssueCardComponent],
  templateUrl: './issues.html',
  styleUrl: './issues.scss'
})
export class IssuesComponent implements OnInit {
  projects: Project[] = [];
  issues: Issue[] = [];
  selectedProjectId: number | null = null;
  showingAllProjects = false;
  loadingProjects = false;
  loadingIssues = false;
  filterStatus = -1;
  searchQuery = '';
  userMap: Record<number, string> = {};

  navItems = [
    { label: 'Dashboard', icon: '\ud83c\udfe0', route: '/owner/dashboard' },
    { label: 'Issues', icon: '\ud83d\udccb', route: '/owner/issues' },
    { label: 'Create Project', icon: '\ud83d\udcc1', route: '/owner/create-project' },
    { label: 'Create Issue', icon: '\u2795', route: '/owner/create-issue' },
  ];

  constructor(
    private issueService: IssueService,
    private projectService: ProjectService,
    private userService: UserService,
    private authService: AuthService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    const ownerId = +(this.authService.getUserId() ?? 0);
    this.userService.getAllUsers().subscribe({
      next: (users) => { users.forEach(u => { if (u.id) this.userMap[u.id] = u.name; }); },
      error: () => {}
    });
    this.projectService.getProjectsByOwnerIdMapped(ownerId).subscribe({
      next: (data: any[]) => {
        this.projects = data;
        this.loadingProjects = false;
        if (data.length > 0) this.selectProject(data[0].id);
        this.cdr.detectChanges();
      },
      error: () => { this.loadingProjects = false; this.cdr.detectChanges(); }
    });
  }

  selectProject(id: number): void {
    this.showingAllProjects = false;
    this.selectedProjectId = id;
    this.loadingIssues = true;
    this.issueService.getIssuesByProject(id).subscribe({
      next: (data: any[]) => {
        this.issues = data.map((i: any) => ({
          ...i,
          assigneeName: this.userMap[i.assigneeId] || (i.assigneeId ? `#${i.assigneeId}` : '')
        }));
        this.loadingIssues = false;
        this.cdr.detectChanges();
      },
      error: () => { this.loadingIssues = false; this.cdr.detectChanges(); }
    });
  }

  get selectedProject(): Project | undefined {
    return this.projects.find(p => p.id === this.selectedProjectId);
  }

  get filteredIssues(): Issue[] {
    let result = this.filterStatus === -1 ? this.issues : this.issues.filter(i => i.status === this.filterStatus);
    if (this.searchQuery.trim()) {
      const q = this.searchQuery.toLowerCase();
      result = result.filter(i =>
        i.summary.toLowerCase().includes(q) ||
        (i.description || '').toLowerCase().includes(q)
      );
    }
    return result;
  }

  deleteIssue(id: number): void {
    if (!confirm('Delete this issue?')) return;
    this.issueService.deleteIssue(id).subscribe({
      next: () => { this.issues = this.issues.filter(i => i.id !== id); }
    });
  }

  selectAllProjects(): void {
    this.showingAllProjects = true;
    this.selectedProjectId = null;
    this.loadingIssues = true;
    const ownerId = +(this.authService.getUserId() ?? 0);
    this.issueService.getIssuesByOwnerMapped(ownerId).subscribe({
      next: (data: any[]) => {
        this.issues = data.map((i: any) => ({
          ...i,
          assigneeName: this.userMap[i.assigneeId] || (i.assigneeId ? `#${i.assigneeId}` : '')
        }));
        this.loadingIssues = false;
        this.cdr.detectChanges();
      },
      error: () => { this.loadingIssues = false; this.cdr.detectChanges(); }
    });
  }

  issueDetailRoute(id: number): string { return `/owner/issue/${id}`; }

  get openCount() { return this.issues.filter(i => i.status === 0).length; }
  get inProgressCount() { return this.issues.filter(i => i.status === 1).length; }
  get inReviewCount() { return this.issues.filter(i => i.status === 2).length; }
  get doneCount() { return this.issues.filter(i => i.status === 3).length; }
}
