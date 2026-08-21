import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HeaderComponent } from '../../shared/header/header';
import { SidebarComponent } from '../../shared/sidebar/sidebar';
import { IssueCardComponent } from '../../shared/issue-card/issue-card';
import { IssueService } from '../../../core/services/issue.service';
import { AuthService } from '../../../core/services/auth.service';
import { Issue } from '../../../core/models/issue.model';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, FormsModule, HeaderComponent, SidebarComponent, IssueCardComponent],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.scss'
})
export class DashboardComponent implements OnInit {
  issues: Issue[] = [];
  filterStatus = -1;
  searchQuery = '';

  navItems = [
    { label: 'My Issues', icon: '\ud83d\udccb', route: '/assignee/dashboard' },
  ];

  constructor(private issueService: IssueService, private authService: AuthService, private cdr: ChangeDetectorRef) {}

  ngOnInit(): void {
    const assigneeId = +(this.authService.getUserId() ?? 0);
    this.issueService.getIssuesByAssignee(assigneeId).subscribe({
      next: (data: any[]) => { this.issues = data; this.cdr.detectChanges(); },
      error: () => { this.cdr.detectChanges(); }
    });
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

  issueDetailRoute(id: number): string { return `/assignee/issue/${id}`; }

  get openCount() { return this.issues.filter(i => i.status === 0).length; }
  get inProgressCount() { return this.issues.filter(i => i.status === 1).length; }
  get inReviewCount() { return this.issues.filter(i => i.status === 2).length; }
  get doneCount() { return this.issues.filter(i => i.status === 3).length; }
}
