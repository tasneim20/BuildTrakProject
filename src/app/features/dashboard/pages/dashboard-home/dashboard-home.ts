import { ChangeDetectionStrategy, Component } from '@angular/core';

interface DashboardStatistic {
  title: string;
  value: string | number | null;
  icon: string;
  type: string;
}

interface Project {
  name: string;
  location: string;
  progress: number;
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
export class DashboardHomeComponent {
  // Statistics
  statistics: DashboardStatistic[] = [
    { title: 'Active Projects', value: null, icon: '▣', type: 'gold' },
    { title: 'Tasks in Progress', value: null, icon: '☷', type: 'blue' },
    { title: 'Collaborators', value: null, icon: '♧', type: 'purple' },
    { title: 'Overall Progress', value: null, icon: '↗', type: 'green' },
  ];

  // Projects
  projects: Project[] = [];

  // Recent Activities
  activities: Activity[] = [];

  // Overall Progress
  overallProgress: number | null = null;

  // Financial Summary
  totalIncome: number | null = null;
  totalExpenses: number | null = null;
}
