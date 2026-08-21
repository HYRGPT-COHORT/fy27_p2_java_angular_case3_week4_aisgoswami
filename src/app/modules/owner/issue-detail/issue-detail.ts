import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HeaderComponent } from '../../shared/header/header';
import { SidebarComponent } from '../../shared/sidebar/sidebar';
import { IssueService } from '../../../core/services/issue.service';
import { Issue } from '../../../core/models/issue.model';

@Component({
  selector: 'app-issue-detail',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink, HeaderComponent, SidebarComponent],
  templateUrl: './issue-detail.html',
  styleUrl: './issue-detail.scss'
})
export class IssueDetailComponent implements OnInit {
  issue: Issue | null = null;
  loading = true;
  error = '';
  editingStatus = false;
  newStatus = 0;
  successMsg = '';

  navItems = [
    { label: 'Dashboard', icon: '\ud83c\udfe0', route: '/owner/dashboard' },
    { label: 'Issues', icon: '\ud83d\udccb', route: '/owner/issues' },
    { label: 'Create Project', icon: '\ud83d\udcc1', route: '/owner/create-project' },
    { label: 'Create Issue', icon: '\u2795', route: '/owner/create-issue' },
  ];

  readonly statusLabels: Record<number, string> = { 0: 'Open', 1: 'In Progress', 2: 'In Review', 3: 'Done' };
  readonly priorityLabels: Record<number, string> = { 0: 'Low', 1: 'Medium', 2: 'High', 3: 'Critical' };
  readonly typeLabels: Record<number, string> = { 0: 'Bug', 1: 'Feature', 2: 'Task', 3: 'Story' };

  constructor(
    private route: ActivatedRoute,
    private issueService: IssueService,
    private router: Router
  ) {}

  ngOnInit(): void {
    const id = +this.route.snapshot.paramMap.get('id')!;
    this.issueService.getIssueMappedById(id).subscribe({
      next: (data: any) => { this.issue = data; this.newStatus = data.status; this.loading = false; },
      error: () => { this.error = 'Issue not found.'; this.loading = false; }
    });
  }

  saveStatus(): void {
    if (!this.issue) return;
    this.issueService.updateIssueStatus(this.issue.id, this.newStatus).subscribe({
      next: (updated: any) => {
        this.issue = updated;
        this.editingStatus = false;
        this.successMsg = 'Status updated!';
        setTimeout(() => this.successMsg = '', 2500);
      }
    });
  }

  deleteIssue(): void {
    if (!this.issue || !confirm('Delete this issue?')) return;
    this.issueService.deleteIssue(this.issue.id).subscribe({
      next: () => this.router.navigate(['/owner/dashboard'])
    });
  }
}
