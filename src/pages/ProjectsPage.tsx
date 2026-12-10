import { useState } from "react";
import OSShell from "@/components/os/OSShell";
import {
  FolderKanban,
  Bot,
  Github,
  Plus
} from "lucide-react";

interface Project {
  id: string;
  name: string;
  key: string;
  assignedAgent: string;
  progress: number;
  status: "In Progress" | "Planning" | "Completed";
  repo: string;
  openIssues: number;
  dueDate: string;
}

export default function ProjectsPage() {
  const [projects] = useState<Project[]>([
    {
      id: "p1",
      name: "Handsfree Core AI Canvas Engine v2.4",
      key: "HND-100",
      assignedAgent: "Rupert",
      progress: 85,
      status: "In Progress",
      repo: "handsfree-os/core-canvas",
      openIssues: 4,
      dueDate: "Dec 18, 2026"
    },
    {
      id: "p2",
      name: "Engram Vector Context Sync Bridge",
      key: "ENG-204",
      assignedAgent: "Revora",
      progress: 60,
      status: "In Progress",
      repo: "handsfree-os/engram-vdb",
      openIssues: 2,
      dueDate: "Dec 22, 2026"
    },
    {
      id: "p3",
      name: "Hustle Growth Automation Playbook",
      key: "HST-50",
      assignedAgent: "Hustle Field Guide",
      progress: 40,
      status: "Planning",
      repo: "handsfree-os/gtm-playbook",
      openIssues: 7,
      dueDate: "Jan 05, 2027"
    }
  ]);

  return (
    <OSShell>
      <div className="flex-1 overflow-y-auto p-6 bg-background space-y-6">
        <div className="flex items-center justify-between border-b border-border pb-4">
          <div>
            <h1 className="text-xl font-light text-foreground flex items-center gap-2">
              <FolderKanban className="w-5 h-5 text-accent" />
              Projects Workspace
            </h1>
            <p className="text-xs text-muted-foreground font-mono mt-1 uppercase tracking-wider">
              Linear-style project management linked directly to agent output streams and code repos.
            </p>
          </div>

          <button className="btn-primary">
            <Plus className="w-4 h-4" />
            <span className="btn-label">New Project</span>
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 font-sans">
          {projects.map((project) => (
            <div key={project.id} className="bg-[color-mix(in_srgb,var(--background)_85%,transparent)] border border-border hover:border-accent/40 p-5 space-y-4 transition-all backdrop-blur-md">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-mono px-2 py-0.5 bg-accent/10 text-accent border border-accent/30 uppercase tracking-wider">
                  {project.key}
                </span>
                <span className="text-xs font-mono text-muted-foreground uppercase tracking-wider">{project.status}</span>
              </div>

              <div>
                <h3 className="font-medium text-sm text-foreground">{project.name}</h3>
                <div className="flex items-center space-x-2 text-xs font-mono text-muted-foreground mt-1">
                  <Github className="w-3.5 h-3.5 text-accent" />
                  <span>{project.repo}</span>
                </div>
              </div>

              <div className="space-y-1 pt-2">
                <div className="flex justify-between text-xs font-mono uppercase tracking-wider">
                  <span className="text-muted-foreground">Progress</span>
                  <span className="text-accent">{project.progress}%</span>
                </div>
                <div className="w-full bg-muted h-1 overflow-hidden">
                  <div className="bg-accent h-full transition-all" style={{ width: `${project.progress}%` }} />
                </div>
              </div>

              <div className="flex items-center justify-between text-xs font-mono text-muted-foreground pt-3 border-t border-border">
                <div className="flex items-center space-x-1.5 text-accent">
                  <Bot className="w-3.5 h-3.5 text-accent" />
                  <span>Agent: {project.assignedAgent}</span>
                </div>
                <span>Due: {project.dueDate}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </OSShell>
  );
}
