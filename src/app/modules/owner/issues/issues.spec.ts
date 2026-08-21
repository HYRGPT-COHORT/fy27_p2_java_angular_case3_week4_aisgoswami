import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { provideHttpClient } from '@angular/common/http';
import { AuthService } from '../../../core/services/auth.service';
import { IssueService } from '../../../core/services/issue.service';
import { ProjectService } from '../../../core/services/project.service';
import { of } from 'rxjs';
import { IssuesComponent } from './issues';

const mockAuthService = {
  getName: () => 'Test Owner',
  getRole: () => 'Project Owner' as const,
  getUserId: () => 1,
};

const mockProjectService = {
  getProjectsByOwnerIdMapped: () => of([]),
};

const mockIssueService = {
  getIssuesByProject: () => of([]),
  deleteIssue: () => of(null),
};

describe('IssuesComponent', () => {
  let component: IssuesComponent;
  let fixture: ComponentFixture<IssuesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [IssuesComponent],
      providers: [
        provideRouter([]),
        provideHttpClient(),
        { provide: AuthService, useValue: mockAuthService },
        { provide: IssueService, useValue: mockIssueService },
        { provide: ProjectService, useValue: mockProjectService },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(IssuesComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
