import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { environment } from '../../../environments/environment';
import { User } from '../models/user.model';

@Injectable({ providedIn: 'root' })
export class UserService {
  private baseUrl = `${environment.apiBaseUrl}/api/users`;

  constructor(private http: HttpClient) {}

  getAllUsers(): Observable<User[]> {
    return this.http.get<any[]>(this.baseUrl).pipe(
      map(list => list.map(u => ({
        id: u.userId ?? u.id,
        name: u.name ?? u.username,
        email: u.email,
        role: u.role ?? '',
        profileImage: u.profileImage ?? u.profile_image ?? ''
      })))
    );
  }

  getUserById(id: number): Observable<User> {
    return this.http.get<User>(`${this.baseUrl}/${id}`);
  }

  // Filter locally since the backend may not have a /role endpoint
  getAssignees(): Observable<User[]> {
    return this.getAllUsers().pipe(
      map(users => users.filter(u => {
        const normalized = (u.role ?? '').toUpperCase().replace(/^ROLE_/, '');
        return normalized === 'ASSIGNEE';
      }))
    );
  }
}
