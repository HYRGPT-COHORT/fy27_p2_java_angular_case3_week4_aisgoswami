import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Issue } from '../../../core/models/issue.model';

@Component({
  selector: 'app-issue-card',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './issue-card.html',
  styleUrl: './issue-card.scss'
})
export class IssueCardComponent {
  @Input() issue!: Issue;
  @Input() detailRoute = '';
  @Output() statusChange = new EventEmitter<{ id: number; status: number }>();

  readonly statusLabels: Record<number, string> = {
    0: 'Open', 1: 'In Progress', 2: 'In Review', 3: 'Done'
  };
  readonly statusClasses: Record<number, string> = {
    0: 'status-open', 1: 'status-progress', 2: 'status-review', 3: 'status-done'
  };
  readonly priorityLabels: Record<number, string> = {
    0: 'Low', 1: 'Medium', 2: 'High', 3: 'Critical'
  };
  readonly priorityClasses: Record<number, string> = {
    0: 'prio-low', 1: 'prio-medium', 2: 'prio-high', 3: 'prio-critical'
  };
  readonly typeLabels: Record<number, string> = {
    0: 'Bug', 1: 'Feature', 2: 'Task', 3: 'Story'
  };

  getStatusLabel(s: number) { return this.statusLabels[s] ?? 'Unknown'; }
  getStatusClass(s: number) { return this.statusClasses[s] ?? ''; }
  getPriorityLabel(p: number) { return this.priorityLabels[p] ?? 'Unknown'; }
  getPriorityClass(p: number) { return this.priorityClasses[p] ?? ''; }
  getTypeLabel(t: number) { return this.typeLabels[t] ?? 'Unknown'; }
}
