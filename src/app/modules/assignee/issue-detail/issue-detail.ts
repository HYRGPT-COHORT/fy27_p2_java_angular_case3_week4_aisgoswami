import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IssueService } from '../../../core/services/issue.service';
import { AuthService } from '../../../core/services/auth.service';
import { Issue } from '../../../core/models/issue.model';

@Component({
  selector: 'app-issue-detail',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './issue-detail.html',
  styleUrl: './issue-detail.scss'
})
export class IssueDetailComponent implements OnInit {
  issue: Issue | null = null;
  loading = true;
  error = '';
  newStatus = 0;
  successMsg = '';
  userName = '';
  userEmail = '';
  profileImage = '';
  issueCount = 0;

  readonly statusLabels: Record<number, string> = { 0: 'Open', 1: 'In Progress', 2: 'In Review', 3: 'Done' };
  readonly priorityLabels: Record<number, string> = { 0: 'Low', 1: 'Medium', 2: 'High', 3: 'Critical' };
  readonly typeLabels: Record<number, string> = { 0: 'Bug', 1: 'Feature', 2: 'Task', 3: 'Story' };

  constructor(
    private route: ActivatedRoute,
    private issueService: IssueService,
    private authService: AuthService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.userName = this.authService.getName() ?? '';
    this.userEmail = localStorage.getItem('email') ?? '';
    this.profileImage = localStorage.getItem('profileImage') ?? '';
    const userId = +(this.authService.getUserId() ?? 0);
    this.issueService.getIssuesByAssigneeId(userId).subscribe({
      next: (issues) => { this.issueCount = issues.length; this.cdr.detectChanges(); },
      error: () => {}
    });
    const id = +this.route.snapshot.paramMap.get('id')!;
    this.issueService.getIssueMappedById(id).subscribe({
      next: (data: any) => { this.issue = data; this.newStatus = data.status; this.loading = false; this.cdr.detectChanges(); },
      error: () => { this.error = 'Issue not found.'; this.loading = false; this.cdr.detectChanges(); }
    });
  }

  get tagList(): string[] {
    if (!this.issue?.tags) return [];
    return this.issue.tags.split(/[\s,]+/).filter(t => t.trim());
  }

  logout(): void { this.authService.logout(); }

  saveStatus(): void {
    if (!this.issue) return;
    this.issueService.updateIssueStatus(this.issue.id, this.newStatus).subscribe({
      next: (updated: any) => {
        this.issue = updated;
        this.successMsg = 'Status updated!';
        this.cdr.detectChanges();
        setTimeout(() => { this.successMsg = ''; this.cdr.detectChanges(); }, 2500);
      }
    });
  }
}
