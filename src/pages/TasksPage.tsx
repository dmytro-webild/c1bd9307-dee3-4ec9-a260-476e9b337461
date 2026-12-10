import { useState } from "react";
import OSShell from "@/components/os/OSShell";
import {
  CheckSquare,
  Bot,
  Plus,
  CheckCircle2
} from "lucide-react";

interface TaskItem {
  id: string;
  title: string;
  assignedAgent: string;
  priority: "Urgent" | "High" | "Medium" | "Low";
  status: "In Progress" | "To Do" | "Done";
  project: string;
}

export default function TasksPage() {
  const [tasks, setTasks] = useState<TaskItem[]>([
    {
      id: "tsk-1",
      title: "Implement drag-to-connect bezier curves on interactive canvas",
      assignedAgent: "Rupert",
      priority: "Urgent",
      status: "In Progress",
      project: "Handsfree Core AI Canvas"
    },
    {
      id: "tsk-2",
      title: "Crawl Anthropic API docs & store vectors in Engram",
      assignedAgent: "Revora",
      priority: "High",
      status: "In Progress",
      project: "Engram Vector Context Sync"
    },
    {
      id: "tsk-3",
      title: "Generate weekly launch playbook strategy report",
      assignedAgent: "Hustle Field Guide",
      priority: "Medium",
      status: "To Do",
      project: "Hustle Growth Automation"
    },
    {
      id: "tsk-4",
      title: "Setup n8n webhook payload validation middleware",
      assignedAgent: "Rupert",
      priority: "High",
      status: "Done",
      project: "Handsfree Core AI Canvas"
    }
  ]);

  const toggleTaskStatus = (id: string) => {
    setTasks((prev) =>
      prev.map((t) =>
        t.id === id ? { ...t, status: t.status === "Done" ? "In Progress" : "Done" } : t
      )
    );
  };

  return (
    <OSShell>
      <div className="flex-1 overflow-y-auto p-6 bg-background space-y-6">
        <div className="flex items-center justify-between border-b border-border pb-4">
          <div>
            <h1 className="text-xl font-light text-foreground flex items-center gap-2">
              <CheckSquare className="w-5 h-5 text-accent" />
              Tasks Matrix
            </h1>
            <p className="text-xs text-muted-foreground font-mono mt-1 uppercase tracking-wider">
              Command tasks across autonomous agents with Linear/Raycast keyboard shortcuts.
            </p>
          </div>

          <button className="btn-primary">
            <Plus className="w-4 h-4" />
            <span className="btn-label">Create Task</span>
          </button>
        </div>

        <div className="bg-[color-mix(in_srgb,var(--background)_85%,transparent)] border border-border overflow-hidden font-sans backdrop-blur-md">
          <div className="divide-y divide-border">
            {tasks.map((task) => {
              const isDone = task.status === "Done";
              return (
                <div key={task.id} className="p-4 flex items-center justify-between hover:bg-muted/40 transition-colors">
                  <div className="flex items-center space-x-3">
                    <button
                      onClick={() => toggleTaskStatus(task.id)}
                      className={`w-4 h-4 border flex items-center justify-center transition-colors ${
                        isDone
                          ? "bg-accent border-accent text-background"
                          : "border-border hover:border-accent"
                      }`}
                    >
                      {isDone && <CheckCircle2 className="w-3.5 h-3.5 stroke-[3]" />}
                    </button>

                    <div>
                      <h4 className={`text-sm font-medium ${isDone ? "line-through text-muted-foreground" : "text-foreground"}`}>
                        {task.title}
                      </h4>
                      <div className="flex items-center space-x-3 text-xs font-mono text-muted-foreground mt-1">
                        <span className="flex items-center gap-1 text-accent">
                          <Bot className="w-3 h-3 text-accent" />
                          {task.assignedAgent}
                        </span>
                        <span>•</span>
                        <span>{task.project}</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center space-x-3 font-mono">
                    <span
                      className={`text-[10px] uppercase tracking-wider px-2 py-0.5 border ${
                        task.priority === "Urgent"
                          ? "bg-red-950/50 text-red-400 border-red-900"
                          : task.priority === "High"
                          ? "bg-amber-950/50 text-amber-400 border-amber-900"
                          : "bg-accent/10 text-accent border-accent/30"
                      }`}
                    >
                      {task.priority}
                    </span>
                    <span className="text-xs text-muted-foreground uppercase tracking-wider">{task.status}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </OSShell>
  );
}
