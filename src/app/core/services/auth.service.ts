import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { Observable, map, tap } from 'rxjs';
import { environment } from '../../../environments/environment';

export type FrontendRole = 'Project Owner' | 'Assignee';

export interface LoginRequest {
  email: string;
  password: string;
}

export interface SignupRequest {
  name: string;
  email: string;
  password: string;
  role: FrontendRole;
  profileImage?: string;
}

interface BackendUserResponse {
  userId: number;
  name: string;
  email: string;
  profileImage?: string;
  role: string;
  createdAt?: string;
}

interface BackendSignupResponse {
  message: string;
  userId: number;
  loginLink: string;
}

export interface AuthUser {
  userId: number;
  name: string;
  email: string;
  profileImage?: string;
  role: FrontendRole;
}

@Injectable({ providedIn: 'root' })
export class AuthService {
  private baseUrl = `${environment.apiBaseUrl}/api/users`;

  constructor(private http: HttpClient, private router: Router) {}

  login(payload: LoginRequest): Observable<AuthUser> {
    return this.http.post<BackendUserResponse>(`${this.baseUrl}/login`, payload).pipe(
      map((res) => this.mapBackendUser(res)),
      tap((user) => this.storeSession(user))
    );
  }

  signup(payload: SignupRequest): Observable<BackendSignupResponse> {
    const body: Record<string, unknown> = {
      name: payload.name,
      email: payload.email,
      password: payload.password,
      role: this.toBackendRole(payload.role),
    };
    if (payload.profileImage) body['profileImage'] = payload.profileImage;
    return this.http.post<BackendSignupResponse>(this.baseUrl, body);
  }

  getUserById(id: number): Observable<AuthUser> {
    return this.http.get<BackendUserResponse>(`${this.baseUrl}/${id}`).pipe(
      map((res) => this.mapBackendUser(res))
    );
  }
  getName(): string | null {
    return localStorage.getItem('name');
  }
  private toBackendRole(role: FrontendRole): string {
    return role === 'Project Owner' ? 'OWNER' : 'ASSIGNEE';
  }

  private fromBackendRole(role: string | undefined): FrontendRole {
    const normalized = (role ?? '').toUpperCase().replace(/^ROLE_/, '');
    return normalized.includes('OWNER') ? 'Project Owner' : 'Assignee';
  }

  private mapBackendUser(res: BackendUserResponse): AuthUser {
    return {
      userId: res.userId,
      name: res.name,
      email: res.email,
      profileImage: res.profileImage,
      role: this.fromBackendRole(res.role)
    };
  }

  private storeSession(user: AuthUser): void {
    localStorage.setItem('isLoggedIn', 'true');
    localStorage.setItem('userId', String(user.userId));
    localStorage.setItem('name', user.name);
    localStorage.setItem('email', user.email);
    localStorage.setItem('role', user.role);
    if (user.profileImage) localStorage.setItem('profileImage', user.profileImage);
  }

  isLoggedIn(): boolean {
    return localStorage.getItem('isLoggedIn') === 'true';
  }

  getRole(): FrontendRole | null {
    const r = localStorage.getItem('role');
    return r === 'Project Owner' || r === 'Assignee' ? r : null;
  }

  getUserId(): number | null {
    const id = localStorage.getItem('userId');
    return id ? Number(id) : null;
  }

  logout(): void {
    localStorage.clear();
    this.router.navigate(['/login']);
  }
}