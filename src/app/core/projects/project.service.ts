import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import { environment } from '../../../environments/environment.local';
import { ProjectsApiResponse } from './project.models';

@Injectable({
  providedIn: 'root',
})
export class ProjectService {
  private readonly http = inject(HttpClient);

  private readonly apiUrl = environment.api.projects;

  getAllProjects(): Observable<ProjectsApiResponse> {
    return this.http.get<ProjectsApiResponse>(this.apiUrl, {
      withCredentials: true,
    });
  }
}
