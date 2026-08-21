import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';
import { environment } from '../../../environments/environment';

export interface ProjectResponse {
  projectId: number;
  projectName: string;
  ownerId: number;
  startDate: string;
  endDate: string;
  createdAt: string;
}
export interface ProjectRequest {
  projectName: string;
  ownerId: number;
  startDate: string;
  endDate: string;
}

@Injectable({ providedIn: 'root' })
export class ProjectService {
  private baseUrl = `${environment.apiBaseUrl}/api/projects`;

  constructor(private http: HttpClient) {}

  createProject(payload: ProjectRequest): Observable<ProjectResponse> {
    return this.http.post<ProjectResponse>(this.baseUrl, payload);
  }
  getAllProjects(): Observable<ProjectResponse[]> {
    return this.http.get<ProjectResponse[]>(this.baseUrl);
  }
  getProjectById(id: number): Observable<ProjectResponse> {
    return this.http.get<ProjectResponse>(`${this.baseUrl}/${id}`);
  }
  getProjectsByOwnerId(ownerId: number): Observable<ProjectResponse[]> {
    return this.http.get<ProjectResponse[]>(`${this.baseUrl}/owner/${ownerId}`);
  }

  // Map backend ProjectResponse to frontend Project model
  private mapProject(r: any) {
    return {
      id: r.projectId ?? r.id,
      projectName: r.projectName ?? r.name,
      projectOwner: String(r.ownerId ?? r.owner_id ?? ''),
      startDate: r.startDate ?? r.start_date,
      endDate: r.endDate ?? r.end_date
    };
  }

  getProjectsByOwnerIdMapped(ownerId: number): Observable<any[]> {
    return this.getProjectsByOwnerId(ownerId).pipe(map(list => list.map(r => this.mapProject(r))));
  }
  updateProject(id: number, payload: ProjectRequest): Observable<ProjectResponse> {
    return this.http.put<ProjectResponse>(`${this.baseUrl}/${id}`, payload);
  }
  deleteProject(id: number): Observable<{ message: string }> {
    return this.http.delete<{ message: string }>(`${this.baseUrl}/${id}`);
  }
}