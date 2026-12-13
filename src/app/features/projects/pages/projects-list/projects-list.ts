import {
  ChangeDetectionStrategy,
  Component,
  OnInit,
  computed,
  inject,
  signal,
} from '@angular/core';

import { ProjectService } from '../../../../core/projects/project.service';
import { Project, ProjectStatus } from '../../../../core/projects/project.models';

type ProjectFilter = 'ALL' | ProjectStatus;

@Component({
  selector: 'app-projects-list',
  standalone: true,
  templateUrl: './projects-list.html',
  styleUrl: './projects-list.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProjectsListComponent implements OnInit {
  private readonly projectService = inject(ProjectService);

  readonly isLoading = signal(false);
  readonly loadError = signal<string | null>(null);

  readonly projects = signal<Project[]>([]);

  readonly searchTerm = signal('');
  readonly selectedFilter = signal<ProjectFilter>('ALL');

  readonly currentPage = signal(1);
  readonly pageSize = 3;

  readonly statistics = computed(() => {
    const projects = this.projects();

    return [
      {
        title: 'Total Projects',
        value: projects.length,
        icon: '▦',
        type: 'gold',
      },
      {
        title: 'In Progress',
        value: projects.filter((p) => p.status === 'IN_PROGRESS').length,
        icon: '◷',
        type: 'blue',
      },
      {
        title: 'Completed',
        value: projects.filter((p) => p.status === 'COMPLETED').length,
        icon: '✓',
        type: 'green',
      },
      {
        title: 'On Hold',
        value: projects.filter((p) => p.status === 'ON_HOLD').length,
        icon: 'Ⅱ',
        type: 'purple',
      },
    ];
  });

  readonly filters = computed(() => [
    { label: 'All', value: 'ALL' as ProjectFilter },
    { label: 'In Progress', value: 'IN_PROGRESS' as ProjectFilter },
    { label: 'Completed', value: 'COMPLETED' as ProjectFilter },
    { label: 'On Hold', value: 'ON_HOLD' as ProjectFilter },
  ]);

  readonly filteredProjects = computed(() => {
    const search = this.searchTerm().trim().toLowerCase();
    const filter = this.selectedFilter();

    return this.projects().filter((project) => {
      const matchesSearch =
        project.name.toLowerCase().includes(search) ||
        (project.locationName ?? '').toLowerCase().includes(search);

      const matchesFilter = filter === 'ALL' || project.status === filter;

      return matchesSearch && matchesFilter;
    });
  });

  readonly totalPages = computed(() =>
    Math.max(1, Math.ceil(this.filteredProjects().length / this.pageSize)),
  );

  readonly paginatedProjects = computed(() => {
    const start = (this.currentPage() - 1) * this.pageSize;

    return this.filteredProjects().slice(start, start + this.pageSize);
  });

  readonly pageNumbers = computed(() => Array.from({ length: this.totalPages() }, (_, i) => i + 1));

  ngOnInit(): void {
    this.loadProjects();
  }

  private loadProjects(): void {
    this.isLoading.set(true);
    this.loadError.set(null);

    this.projectService.getAllProjects().subscribe({
      next: (response) => {
        if (!response.success) {
          this.loadError.set('Unable to load projects.');
          this.isLoading.set(false);
          return;
        }

        this.projects.set(response.data ?? []);
        this.isLoading.set(false);
      },

      error: () => {
        this.loadError.set('Unable to load projects. Please try again.');
        this.isLoading.set(false);
      },
    });
  }

  setFilter(filter: ProjectFilter): void {
    this.selectedFilter.set(filter);
    this.currentPage.set(1);
  }

  setSearch(value: string): void {
    this.searchTerm.set(value);
    this.currentPage.set(1);
  }

  goToPage(page: number): void {
    if (page >= 1 && page <= this.totalPages()) {
      this.currentPage.set(page);
    }
  }

  formatDate(date: string | null | undefined): string {
    if (!date) return 'Not specified';

    const parsedDate = new Date(date);

    if (Number.isNaN(parsedDate.getTime())) return 'Not specified';

    return new Intl.DateTimeFormat('en-GB', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    }).format(parsedDate);
  }

  getStatusLabel(status: ProjectStatus): string {
    const labels: Record<ProjectStatus, string> = {
      PLANNING: 'Planning',
      IN_PROGRESS: 'In Progress',
      COMPLETED: 'Completed',
      ON_HOLD: 'On Hold',
      CANCELLED: 'Cancelled',
    };

    return labels[status];
  }
}
