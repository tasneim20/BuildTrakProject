export type ProjectStatus = 'PLANNING' | 'IN_PROGRESS' | 'COMPLETED' | 'ON_HOLD' | 'CANCELLED';

export interface Project {
  id: number;
  name: string;
  description: string | null;
  locationName: string | null;
  latitude: number | null;
  longitude: number | null;
  locationUrl: string | null;
  status: ProjectStatus;
  startDate: string | null;
  endDate: string | null;
  budget: number | null;
  createdAt: string;
}

export interface ProjectsApiResponse {
  success: boolean;
  message: string;
  data: Project[] | null;
}
