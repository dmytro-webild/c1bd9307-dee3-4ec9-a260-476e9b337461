import { useState } from "react";
import OSShell from "@/components/os/OSShell";
import {
  Workflow,
  Play,
  Plus,
  Zap
} from "lucide-react";

interface WorkflowItem {
  id: string;
  name: string;
  trigger: string;
  nodesCount: number;
  status: "Active" | "Paused" | "Error";
  lastRun: string;
  successRate: string;
  runsCount: number;
}

export default function WorkflowsPage() {
  const [workflows] = useState<WorkflowItem[]>([
    {
      id: "wf-1",
      name: "GitHub PR -> Rupert Code Verification",
      trigger: "GitHub Webhook (PR Open)",
      nodesCount: 6,
      status: "Active",
      lastRun: "2m ago",
      successRate: "99.4%",
      runsCount: 142
    },
    {
      id: "wf-2",
      name: "Daily Tech News Crawl -> Engram Store",
      trigger: "Cron (04:00 UTC)",
      nodesCount: 9,
      status: "Active",
      lastRun: "3h ago",
      successRate: "100%",
      runsCount: 88
    },
    {
      id: "wf-3",
      name: "Slack Alert on Critical System Log",
      trigger: "Event Router (Error Tag)",
      nodesCount: 4,
      status: "Active",
      lastRun: "45m ago",
      successRate: "98.1%",
      runsCount: 312
    },
    {
      id: "wf-4",
      name: "Hustle Growth Playbook Weekly Runner",
      trigger: "Cron (Mon 09:00)",
      nodesCount: 7,
      status: "Paused",
      lastRun: "3 days ago",
      successRate: "95.0%",
      runsCount: 24
    }
  ]);

  const [simulatingId, setSimulatingId] = useState<string | null>(null);

  const handleTestRun = (id: string) => {
    setSimulatingId(id);
    setTimeout(() => {
      setSimulatingId(null);
    }, 1500);
  };

  return (
    <OSShell>
      <div className="flex-1 overflow-y-auto p-6 bg-background space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-border pb-4">
          <div>
            <h1 className="text-xl font-light text-foreground flex items-center gap-2">
              <Workflow className="w-5 h-5 text-accent" />
              n8n & Visual Automation Pipelines
            </h1>
            <p className="text-xs text-muted-foreground font-mono mt-1 uppercase tracking-wider">
              Connect external API webhooks, cron schedules, and multi-agent routing chains.
            </p>
          </div>

          <button className="btn-primary">
            <Plus className="w-4 h-4" />
            <span className="btn-label">Create n8n Flow</span>
          </button>
        </div>

        {/* Workflows Table */}
        <div className="bg-[color-mix(in_srgb,var(--background)_85%,transparent)] border border-border overflow-hidden font-sans backdrop-blur-md">
          <div className="p-4 border-b border-border flex items-center justify-between bg-background">
            <span className="text-xs font-mono text-muted-foreground uppercase tracking-wider">Active Workflow Triggers</span>
            <span className="text-xs font-mono text-accent uppercase tracking-wider">4 Active Flows</span>
          </div>

          <div className="divide-y divide-border">
            {workflows.map((wf) => {
              const isTesting = simulatingId === wf.id;
              return (
                <div key={wf.id} className="p-4 flex items-center justify-between hover:bg-muted/40 transition-colors">
                  <div className="flex items-center space-x-4">
                    <div className="p-2.5 bg-muted text-accent">
                      <Workflow className="w-5 h-5" />
                    </div>

                    <div>
                      <h4 className="text-sm font-medium text-foreground">{wf.name}</h4>
                      <div className="flex items-center space-x-3 text-xs font-mono text-muted-foreground mt-1">
                        <span className="flex items-center gap-1 text-accent">
                          <Zap className="w-3 h-3 text-accent" />
                          {wf.trigger}
                        </span>
                        <span>•</span>
                        <span>{wf.nodesCount} Nodes</span>
                        <span>•</span>
                        <span>Success: {wf.successRate}</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center space-x-4 font-mono">
                    <span className="text-xs text-muted-foreground uppercase tracking-wider">{wf.lastRun}</span>

                    <button
                      onClick={() => handleTestRun(wf.id)}
                      disabled={isTesting}
                      className={`flex items-center space-x-1.5 px-3 py-1.5 text-xs font-mono font-medium uppercase tracking-wider transition-colors ${
                        isTesting
                          ? "bg-amber-900/60 text-amber-300 border border-amber-700 animate-pulse"
                          : "bg-muted hover:bg-accent hover:text-background text-accent border border-border"
                      }`}
                    >
                      <Play className="w-3 h-3 fill-current" />
                      <span>{isTesting ? "Testing Flow..." : "Test Run"}</span>
                    </button>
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
