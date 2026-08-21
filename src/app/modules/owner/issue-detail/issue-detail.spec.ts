import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { provideHttpClient } from '@angular/common/http';
import { ActivatedRoute } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';
import { IssueService } from '../../../core/services/issue.service';
import { of } from 'rxjs';
import { IssueDetailComponent } from './issue-detail';

const mockAuthService = {
  getName: () => 'Test Owner',
  getRole: () => 'Project Owner' as const,
};

const mockIssue = {
  id: 1, summary: 'Test', description: '', type: 0, priority: 1, status: 0,
  assigneeId: 0, assigneeName: '', assigneeProfileImage: '',
  projectId: 1, tags: '', storyPoint: 1, sprint: 1, createdDate: '2024-01-01',
};

const mockIssueService = {
  getIssueMappedById: () => of(mockIssue),
  updateIssueStatus: () => of(mockIssue),
  deleteIssue: () => of(null),
};

describe('IssueDetailComponent', () => {
  let component: IssueDetailComponent;
  let fixture: ComponentFixture<IssueDetailComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [IssueDetailComponent],
      providers: [
        provideRouter([]),
        provideHttpClient(),
        { provide: AuthService, useValue: mockAuthService },
        { provide: IssueService, useValue: mockIssueService },
        { provide: ActivatedRoute, useValue: { snapshot: { paramMap: { get: () => '1' } } } },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(IssueDetailComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
