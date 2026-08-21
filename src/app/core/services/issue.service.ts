import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map, switchMap } from 'rxjs';
import { environment } from '../../../environments/environment';

export type IssuePriority = 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';
export type IssueStatus = 'OPEN' | 'IN_PROGRESS' | 'RESOLVED' | 'CLOSED';

export interface IssueResponse {
  issueId: number;
  summary: string;
  description?: string;
  priority: IssuePriority;
  status: IssueStatus;
  projectId: number;
  assigneeId?: number;
  createdBy: number;
  createdDate: string;
  lastUpdatedDate: string;
}
export interface IssueRequest {
  summary: string;
  description?: string;
  priority: IssuePriority;
  status: IssueStatus;
  projectId: number;
  assigneeId?: number;
  createdBy: number;
}

@Injectable({ providedIn: 'root' })
export class IssueService {
  private baseUrl = `${environment.apiBaseUrl}/api/issues`;

  constructor(private http: HttpClient) {}

  createIssue(payload: IssueRequest): Observable<IssueResponse> {
    return this.http.post<IssueResponse>(this.baseUrl, payload);
  }
  getAllIssues(): Observable<IssueResponse[]> {
    return this.http.get<IssueResponse[]>(this.baseUrl);
  }
  getIssueById(id: number): Observable<IssueResponse> {
    return this.http.get<IssueResponse>(`${this.baseUrl}/${id}`);
  }
  getIssueMappedById(id: number) {
    return this.getIssueById(id).pipe(map(r => this.mapResponseToIssue(r)));
  }
  updateIssue(id: number, payload: IssueRequest): Observable<IssueResponse> {
    return this.http.put<IssueResponse>(`${this.baseUrl}/${id}`, payload);
  }
  getIssuesByProjectId(projectId: number): Observable<IssueResponse[]> {
    return this.http.get<IssueResponse[]>(`${this.baseUrl}/project/${projectId}`);
  }
  getIssuesByAssigneeId(assigneeId: number): Observable<IssueResponse[]> {
    return this.http.get<IssueResponse[]>(`${this.baseUrl}/assignee/${assigneeId}`);
  }
  getIssuesByOwnerId(ownerId: number): Observable<IssueResponse[]> {
    return this.http.get<IssueResponse[]>(`${this.baseUrl}/owner/${ownerId}`);
  }

  // -- Convenience adapters used by components (map backend shapes to local models)
  private priorityToNumber(p: IssuePriority): number {
    switch (p) {
      case 'LOW': return 0;
      case 'MEDIUM': return 1;
      case 'HIGH': return 2;
      case 'CRITICAL': return 3;
      default: return 0;
    }
  }
  private statusToNumber(s: IssueStatus): number {
    switch (s) {
      case 'OPEN': return 0;
      case 'IN_PROGRESS': return 1;
      case 'RESOLVED': return 2;
      case 'CLOSED': return 3;
      default: return 0;
    }
  }
  private mapResponseToIssue(r: IssueResponse) {
    return {
      id: r.issueId,
      summary: r.summary,
      description: r.description ?? '',
      type: 0,
      priority: this.priorityToNumber(r.priority),
      status: this.statusToNumber(r.status),
      assigneeId: r.assigneeId ?? 0,
      assigneeName: '',
      assigneeProfileImage: '',
      projectId: r.projectId,
      tags: '',
      storyPoint: 1,
      sprint: 1,
      createdDate: r.createdDate
    };
  }

  getIssuesByAssignee(assigneeId: number): Observable<any[]> {
    return this.getIssuesByAssigneeId(assigneeId).pipe(map(list => list.map(r => this.mapResponseToIssue(r))));
  }

  getIssuesByProject(projectId: number): Observable<any[]> {
    return this.getIssuesByProjectId(projectId).pipe(map(list => list.map(r => this.mapResponseToIssue(r))));
  }

  getIssuesByOwnerMapped(ownerId: number): Observable<any[]> {
    return this.getIssuesByOwnerId(ownerId).pipe(map(list => list.map(r => this.mapResponseToIssue(r))));
  }

  // Update issue status by delegating to updateIssue using the backend shape
  updateIssueStatus(id: number, newStatus: number): Observable<any> {
    return this.getIssueById(id).pipe(
      switchMap(resp => {
        const payload = {
          summary: resp.summary,
          description: resp.description,
          priority: resp.priority,
          status: ['OPEN','IN_PROGRESS','RESOLVED','CLOSED'][newStatus] as IssueStatus,
          projectId: resp.projectId,
          assigneeId: resp.assigneeId ?? 0,
          createdBy: resp.createdBy
        };
        return this.updateIssue(id, payload).pipe(map(r => this.mapResponseToIssue(r)));
      })
    );
  }

  deleteIssue(id: number) {
    return this.http.delete(`${this.baseUrl}/${id}`);
  }
}