export interface Project {
  id: number;
  projectName: string;
  projectOwner: string;
  startDate: string;
  endDate: string;
}

export interface CreateProjectRequest {
  projectName: string;
  projectOwner: string;
  startDate: string;
  endDate: string;
}
