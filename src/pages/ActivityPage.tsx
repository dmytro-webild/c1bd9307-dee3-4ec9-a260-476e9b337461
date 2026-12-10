import { useState } from "react";
import OSShell from "@/components/os/OSShell";
import {
  Activity,
  Bot
} from "lucide-react";

interface LogEvent {
  id: string;
  timestamp: string;
  actor: string;
  type: "Agent Execution" | "Workflow Trigger" | "Memory Sync" | "System Event";
  message: string;
  status: "Success" | "Warning" | "Error";
}

export default function ActivityPage() {
  const [logs] = useState<LogEvent[]>([
    {
      id: "log-1",
      timestamp: "14:22:07",
      actor: "Artifact Synthesizer",
      type: "System Event",
      message: "Consolidated report generated for active topology.",
      status: "Success"
    },
    {
      id: "log-2",
      timestamp: "14:22:05",
      actor: "Rupert Agent",
      type: "Agent Execution",
      message: "Code patch validated against unit test suite (0 errors).",
      status: "Success"
    },
    {
      id: "log-3",
      timestamp: "14:22:04",
      actor: "Engram Memory",
      type: "Memory Sync",
      message: "Context retrieval latency 14ms (cosine similarity 0.94).",
      status: "Success"
    },
    {
      id: "log-4",
      timestamp: "14:21:49",
      actor: "n8n Engine",
      type: "Workflow Trigger",
      message: "Webhook payload routed from GitHub PR event to Rupert.",
      status: "Success"
    },
    {
      id: "log-5",
      timestamp: "14:21:15",
      actor: "Revora Agent",
      type: "Agent Execution",
      message: "Embedded 42 research document vectors into memory pool.",
      status: "Success"
    }
  ]);

  return (
    <OSShell>
      <div className="flex-1 overflow-y-auto p-6 bg-background space-y-6">
        <div className="flex items-center justify-between border-b border-border pb-4">
          <div>
            <h1 className="text-xl font-light text-foreground flex items-center gap-2">
              <Activity className="w-5 h-5 text-accent" />
              Activity & System Logs
            </h1>
            <p className="text-xs text-muted-foreground font-mono mt-1 uppercase tracking-wider">
              Real-time audit trails of agent tool calls, workflow triggers, and memory sync events.
            </p>
          </div>

          <div className="flex items-center space-x-2 border border-border px-3 py-1 bg-muted/40">
            <span className="w-1.5 h-1.5 bg-accent animate-pulse" />
            <span className="text-xs font-mono uppercase tracking-wider text-accent">Stream Live</span>
          </div>
        </div>

        <div className="bg-[color-mix(in_srgb,var(--background)_85%,transparent)] border border-border overflow-hidden font-mono text-xs backdrop-blur-md">
          <div className="p-3 border-b border-border bg-background grid grid-cols-12 text-muted-foreground uppercase text-[10px] tracking-wider font-mono">
            <span className="col-span-2">Time</span>
            <span className="col-span-3">Actor / Agent</span>
            <span className="col-span-2">Event Type</span>
            <span className="col-span-5">Message Payload</span>
          </div>

          <div className="divide-y divide-border">
            {logs.map((log) => (
              <div key={log.id} className="p-3 grid grid-cols-12 items-center hover:bg-muted/40 transition-colors">
                <span className="col-span-2 text-muted-foreground font-mono">{log.timestamp}</span>
                <span className="col-span-3 text-accent font-medium flex items-center gap-1.5 font-sans">
                  <Bot className="w-3.5 h-3.5 text-accent" />
                  {log.actor}
                </span>
                <span className="col-span-2 text-muted-foreground uppercase text-[11px] font-mono">{log.type}</span>
                <span className="col-span-5 text-foreground font-sans">{log.message}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </OSShell>
  );
}
