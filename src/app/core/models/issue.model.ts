export interface Issue {
  id: number;
  summary: string;
  description: string;
  type: number;
  priority: number;
  status: number;
  assigneeId: number;
  assigneeName: string;
  assigneeProfileImage: string;
  projectId: number;
  tags: string;
  storyPoint: number;
  sprint: number;
  createdDate: string;
}

export interface CreateIssueRequest {
  summary: string;
  description: string;
  type: number;
  priority: number;
  status: number;
  assigneeId: number;
  projectId: number;
  tags: string;
  storyPoint: number;
  sprint: number;
}
