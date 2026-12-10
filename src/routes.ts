export interface Route {
  path: string;
  label: string;
  pageFile: string;
}

export const routes: Route[] = [
  { path: '/', label: 'Home', pageFile: 'HomePage' },
  { path: '/workspace', label: 'Canvas Workspace', pageFile: 'WorkspacePage' },
  { path: '/agents', label: 'AI Agents', pageFile: 'AgentsPage' },
  { path: '/workflows', label: 'Workflows', pageFile: 'WorkflowsPage' },
  { path: '/projects', label: 'Projects', pageFile: 'ProjectsPage' },
  { path: '/tasks', label: 'Tasks', pageFile: 'TasksPage' },
  { path: '/memory', label: 'Memory', pageFile: 'MemoryPage' },
  { path: '/integrations', label: 'Integrations', pageFile: 'IntegrationsPage' },
  { path: '/activity', label: 'Activity Log', pageFile: 'ActivityPage' },
  { path: '/settings', label: 'Settings', pageFile: 'SettingsPage' },
];
