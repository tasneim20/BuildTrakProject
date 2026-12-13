import { ChangeDetectionStrategy, Component, OnInit, inject, signal } from '@angular/core';

import { ProjectService } from '../../../../core/projects/project.service';
import { Project } from '../../../../core/projects/project.models';
import { RouterLink } from '@angular/router';

interface DashboardStatistic {
  title: string;
  value: string | number | null;
  icon: string;
  type: string;
}

interface DashboardProject {
  id: number;
  name: string;
  location: string;
  progress: number | null;
}

interface Activity {
  title: string;
  project: string;
  time: string;
  icon: string;
}

@Component({
  selector: 'app-dashboard-home',
  standalone: true,
  templateUrl: './dashboard-home.html',
  styleUrl: './dashboard-home.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DashboardHomeComponent implements OnInit {
  private readonly projectService = inject(ProjectService);

  readonly isLoading = signal(false);
  readonly loadError = signal<string | null>(null);

  // Statistics
  statistics: DashboardStatistic[] = [
    { title: 'Active Projects', value: null, icon: '▣', type: 'gold' },
    { title: 'Tasks in Progress', value: null, icon: '☷', type: 'blue' },
    { title: 'Collaborators', value: null, icon: '♧', type: 'purple' },
    { title: 'Overall Progress', value: null, icon: '↗', type: 'green' },
  ];

  // Projects
  projects: DashboardProject[] = [];

  // Recent Activities
  activities: Activity[] = [];

  // Overall Progress
  overallProgress: number | null = null;

  // Financial Summary
  totalIncome: number | null = null;
  totalExpenses: number | null = null;

  ngOnInit(): void {
    this.loadProjects();
  }

  private loadProjects(): void {
    this.isLoading.set(true);
    this.loadError.set(null);

    this.projectService.getAllProjects().subscribe({
      next: (response) => {
        const allProjects: Project[] = response.data ?? [];

        if (!response.success) {
          this.loadError.set('Unable to load projects.');
          this.isLoading.set(false);
          return;
        }

        this.updateActiveProjects(allProjects);
        this.updateProjectsInProgress(allProjects);

        this.isLoading.set(false);
      },

      error: () => {
        this.loadError.set('Unable to load projects. Please try again.');

        this.isLoading.set(false);
      },
    });
  }

  private updateActiveProjects(projects: Project[]): void {
    const activeProjects = projects.filter(
      (project) => project.status === 'PLANNING' || project.status === 'IN_PROGRESS',
    );

    this.statistics = this.statistics.map((stat) =>
      stat.title === 'Active Projects' ? { ...stat, value: activeProjects.length } : stat,
    );
  }

  private updateProjectsInProgress(projects: Project[]): void {
    this.projects = projects
      .filter((project) => project.status === 'PLANNING' || project.status === 'IN_PROGRESS')
      .map((project) => ({
        id: project.id,
        name: project.name,
        location: project.locationName ?? 'Location not specified',
        progress: null,
      }));
  }
}
