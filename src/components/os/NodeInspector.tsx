import { useState } from "react";
import {
  X,
  Play,
  RotateCw,
  Cpu,
  Brain,
  Sliders,
  Activity,
  CheckCircle2
} from "lucide-react";

export interface CanvasNodeData {
  id: string;
  title: string;
  subtitle: string;
  type: "agent" | "workflow" | "memory" | "integration" | "output";
  status: "active" | "running" | "idle" | "error";
  description: string;
  model?: string;
  tokensUsed?: string;
  lastExecution?: string;
  x: number;
  y: number;
  inputs: string[];
  outputs: string[];
  logs?: string[];
  config?: Record<string, string>;
}

interface NodeInspectorProps {
  node: CanvasNodeData | null;
  onClose: () => void;
  onUpdateNode: (updated: CanvasNodeData) => void;
  onTriggerNode: (nodeId: string) => void;
}

export default function NodeInspector({ node, onClose, onUpdateNode, onTriggerNode }: NodeInspectorProps) {
  const [activeTab, setActiveTab] = useState<"overview" | "logs" | "config">("overview");

  if (!node) return null;

  return (
    <div className="w-80 border-l border-border bg-[color-mix(in_srgb,var(--background)_95%,transparent)] flex flex-col h-full z-20 shadow-xl font-sans text-xs backdrop-blur-md">
      {/* Header */}
      <div className="p-3 border-b border-border flex items-center justify-between bg-background">
        <div className="flex items-center space-x-2 truncate">
          <span className="w-1.5 h-1.5 bg-accent animate-pulse" />
          <h3 className="font-medium text-foreground text-sm truncate">{node.title}</h3>
          <span className="text-[10px] font-mono px-1.5 py-0.5 bg-accent/10 text-accent uppercase tracking-wider border border-accent/30">
            {node.type}
          </span>
        </div>
        <button
          onClick={onClose}
          className="p-1 hover:bg-muted text-muted-foreground hover:text-foreground transition-colors"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-border bg-background px-2 pt-2 gap-1 font-mono text-[11px]">
        {(["overview", "logs", "config"] as const).map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-3 py-1.5 font-medium capitalize tracking-wider transition-colors ${
              activeTab === tab
                ? "bg-muted text-accent border-t-2 border-accent"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Body content */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {activeTab === "overview" && (
          <div className="space-y-4">
            <div>
              <label className="text-[10px] font-mono text-muted-foreground uppercase tracking-[var(--label-tracking)]">Description</label>
              <p className="text-foreground text-xs mt-1 leading-relaxed">{node.description}</p>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div className="bg-muted/40 border border-border p-2.5">
                <div className="flex items-center text-muted-foreground space-x-1 mb-1">
                  <Activity className="w-3 h-3 text-accent" />
                  <span className="text-[10px] font-mono uppercase tracking-wider">Status</span>
                </div>
                <span className="font-mono text-xs text-accent capitalize flex items-center gap-1">
                  <CheckCircle2 className="w-3 h-3 text-accent" />
                  {node.status}
                </span>
              </div>

              <div className="bg-muted/40 border border-border p-2.5">
                <div className="flex items-center text-muted-foreground space-x-1 mb-1">
                  <Cpu className="w-3 h-3 text-accent" />
                  <span className="text-[10px] font-mono uppercase tracking-wider">Model</span>
                </div>
                <span className="font-mono text-xs text-foreground truncate block">
                  {node.model || "n8n Core"}
                </span>
              </div>

              <div className="bg-muted/40 border border-border p-2.5">
                <div className="flex items-center text-muted-foreground space-x-1 mb-1">
                  <Brain className="w-3 h-3 text-accent" />
                  <span className="text-[10px] font-mono uppercase tracking-wider">Tokens</span>
                </div>
                <span className="font-mono text-xs text-foreground">{node.tokensUsed || "4.2k tokens"}</span>
              </div>

              <div className="bg-muted/40 border border-border p-2.5">
                <div className="flex items-center text-muted-foreground space-x-1 mb-1">
                  <RotateCw className="w-3 h-3 text-accent" />
                  <span className="text-[10px] font-mono uppercase tracking-wider">Last Run</span>
                </div>
                <span className="font-mono text-xs text-foreground">{node.lastExecution || "Just now"}</span>
              </div>
            </div>

            {/* Ports / Connections */}
            <div className="space-y-2 border-t border-border pt-3">
              <span className="text-[10px] font-mono text-muted-foreground uppercase tracking-wider">Inputs / Dependencies</span>
              <div className="flex flex-wrap gap-1.5">
                {node.inputs.map((inp, idx) => (
                  <span key={idx} className="bg-background border border-border text-accent text-[11px] px-2 py-0.5 font-mono">
                    ← {inp}
                  </span>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <span className="text-[10px] font-mono text-muted-foreground uppercase tracking-wider">Outputs / Targets</span>
              <div className="flex flex-wrap gap-1.5">
                {node.outputs.map((out, idx) => (
                  <span key={idx} className="bg-background border border-border text-accent text-[11px] px-2 py-0.5 font-mono">
                    → {out}
                  </span>
                ))}
              </div>
            </div>

            {/* Quick Action */}
            <div className="pt-2">
              <button
                onClick={() => onTriggerNode(node.id)}
                className="w-full bg-foreground hover:bg-muted-foreground text-background font-mono text-xs uppercase tracking-wider font-medium py-2 px-3 transition-colors flex items-center justify-center space-x-2"
              >
                <Play className="w-3.5 h-3.5 fill-current" />
                <span>Trigger Agent Execution</span>
              </button>
            </div>
          </div>
        )}

        {activeTab === "logs" && (
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-mono text-muted-foreground uppercase tracking-wider">Realtime Output Stream</span>
              <span className="text-[10px] font-mono text-accent">Live</span>
            </div>
            <div className="bg-background border border-border p-2.5 font-mono text-[11px] space-y-1.5 max-h-80 overflow-y-auto">
              {(node.logs || [
                `[${new Date().toLocaleTimeString()}] Init node context...`,
                `[${new Date().toLocaleTimeString()}] Engram vector index loaded (similarity 0.94)`,
                `[${new Date().toLocaleTimeString()}] Execution completed in 142ms.`
              ]).map((log, idx) => (
                <div key={idx} className="text-accent/90 leading-snug break-all border-b border-border/40 pb-1">
                  {log}
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === "config" && (
          <div className="space-y-3">
            <div className="flex items-center space-x-2 text-muted-foreground">
              <Sliders className="w-3.5 h-3.5 text-accent" />
              <span className="text-[10px] font-mono uppercase tracking-wider">Node Parameters</span>
            </div>

            <div className="space-y-2">
              <div>
                <label className="text-[10px] font-mono text-muted-foreground uppercase tracking-wider">Node Label</label>
                <input
                  type="text"
                  value={node.title}
                  onChange={(e) => onUpdateNode({ ...node, title: e.target.value })}
                  className="w-full bg-background border border-border p-2 text-foreground font-sans focus:outline-none focus:border-accent mt-1"
                />
              </div>

              <div>
                <label className="text-[10px] font-mono text-muted-foreground uppercase tracking-wider">Target AI Model</label>
                <select
                  value={node.model || "claude-3-7-sonnet"}
                  onChange={(e) => onUpdateNode({ ...node, model: e.target.value })}
                  className="w-full bg-background border border-border p-2 text-foreground font-mono focus:outline-none focus:border-accent mt-1"
                >
                  <option value="claude-3-7-sonnet">Claude 3.7 Sonnet (Anthropic)</option>
                  <option value="gpt-4o">GPT-4o (OpenAI)</option>
                  <option value="deepseek-r1">DeepSeek R1 (Reasoning)</option>
                  <option value="n8n-executor">n8n Native Workflow Executor</option>
                </select>
              </div>

              <div>
                <label className="text-[10px] font-mono text-muted-foreground uppercase tracking-wider">Memory Vector Retention</label>
                <select className="w-full bg-background border border-border p-2 text-foreground font-mono focus:outline-none focus:border-accent mt-1">
                  <option>Persistent (Engram Long-term)</option>
                  <option>Session Only</option>
                  <option>Ephemeral (No Vector Save)</option>
                </select>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
