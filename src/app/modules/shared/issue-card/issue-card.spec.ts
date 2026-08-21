import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { Issue } from '../../../core/models/issue.model';
import { IssueCardComponent } from './issue-card';

const mockIssue: Issue = {
  id: 1,
  summary: 'Test issue',
  description: 'desc',
  type: 0,
  priority: 1,
  status: 0,
  assigneeId: 2,
  assigneeName: 'Jane',
  assigneeProfileImage: '',
  projectId: 1,
  tags: '',
  storyPoint: 1,
  sprint: 1,
  createdDate: '2024-01-01',
};

describe('IssueCardComponent', () => {
  let component: IssueCardComponent;
  let fixture: ComponentFixture<IssueCardComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [IssueCardComponent],
      providers: [provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(IssueCardComponent);
    component = fixture.componentInstance;
    component.issue = mockIssue;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
