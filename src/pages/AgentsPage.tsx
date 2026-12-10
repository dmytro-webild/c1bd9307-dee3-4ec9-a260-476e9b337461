import { useState } from "react";
import OSShell from "@/components/os/OSShell";
import {
  Bot,
  Play,
  Cpu,
  Plus,
  Zap,
  Sparkles,
  Shield
} from "lucide-react";

interface Agent {
  id: string;
  name: string;
  role: string;
  model: string;
  status: "Active" | "Standby" | "Training";
  description: string;
  contextLength: string;
  totalExecutions: number;
  avgLatency: string;
  systemPrompt: string;
}

export default function AgentsPage() {
  const [agents] = useState<Agent[]>([
    {
      id: "rupert",
      name: "Rupert",
      role: "Lead Software Architect & Developer",
      model: "Claude 3.7 Sonnet",
      status: "Active",
      description: "Generates code patches, runs full-stack architecture validation, and handles GitHub PR automated reviews.",
      contextLength: "200k tokens",
      totalExecutions: 1420,
      avgLatency: "180ms",
      systemPrompt: "You are Rupert, a senior AI architect. Maintain strict TypeScript types, idiomatic modular patterns, and zero regressions."
    },
    {
      id: "revora",
      name: "Revora",
      role: "Market & Web Intelligence Agent",
      model: "GPT-4o",
      status: "Active",
      description: "Crawls documentation websites, extracts tech stack signals, and vectorizes research into Engram memory.",
      contextLength: "128k tokens",
      totalExecutions: 890,
      avgLatency: "240ms",
      systemPrompt: "You are Revora. Gather empirical facts, structure web data into JSON schemas, and rank similarity scores."
    },
    {
      id: "hustle-guide",
      name: "Hustle Field Guide",
      role: "Growth Strategy & Playbook Agent",
      model: "DeepSeek R1",
      status: "Standby",
      description: "Formulates GTM launch roadmaps, creates automated Slack marketing alerts, and optimizes user funnels.",
      contextLength: "64k tokens",
      totalExecutions: 310,
      avgLatency: "310ms",
      systemPrompt: "You are Hustle Field Guide. Synthesize concise high-impact action steps for venture milestones."
    },
    {
      id: "engram-synthesizer",
      name: "Engram Recall Agent",
      role: "Persistent Memory Indexer",
      model: "Vector Engine (768d)",
      status: "Active",
      description: "Performs real-time cosine similarity search across 150k+ embedded documents and past agent conversations.",
      contextLength: "1M tokens",
      totalExecutions: 5200,
      avgLatency: "14ms",
      systemPrompt: "Retrieve relevant document context vectors and inject strict references."
    }
  ]);

  const [selectedAgent, setSelectedAgent] = useState<Agent>(agents[0]);
  const [runningAgentId, setRunningAgentId] = useState<string | null>(null);

  const handleRunAgent = (id: string) => {
    setRunningAgentId(id);
    setTimeout(() => {
      setRunningAgentId(null);
    }, 1800);
  };

  return (
    <OSShell>
      <div className="flex-1 overflow-y-auto p-6 bg-background space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-border pb-4">
          <div>
            <h1 className="text-xl font-light text-foreground flex items-center gap-2">
              <Bot className="w-5 h-5 text-accent" />
              Autonomous Agents Hub
            </h1>
            <p className="text-xs text-muted-foreground font-mono mt-1 uppercase tracking-wider">
              Configure AI agent personalities, context windows, models, and system execution triggers.
            </p>
          </div>

          <button className="btn-primary">
            <Plus className="w-4 h-4" />
            <span className="btn-label">Deploy New Agent</span>
          </button>
        </div>

        {/* Agents Grid + Inspector */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left: Agent Cards List */}
          <div className="lg:col-span-2 space-y-4">
            {agents.map((agent) => {
              const isSelected = selectedAgent.id === agent.id;
              const isRunning = runningAgentId === agent.id;
              return (
                <div
                  key={agent.id}
                  onClick={() => setSelectedAgent(agent)}
                  className={`p-5 border transition-all cursor-pointer font-sans relative ${
                    isSelected
                      ? "bg-background border-accent shadow-[0_0_20px_rgba(79,232,149,0.12)]"
                      : "bg-[color-mix(in_srgb,var(--background)_85%,transparent)] border-border hover:border-accent/40"
                  }`}
                >
                  <div className="flex items-start justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="p-2.5 bg-muted text-accent">
                        <Bot className="w-5 h-5" />
                      </div>
                      <div>
                        <div className="flex items-center space-x-2">
                          <h3 className="font-medium text-sm text-foreground">{agent.name}</h3>
                          <span className="text-[10px] font-mono px-2 py-0.5 bg-accent/10 text-accent border border-accent/30 uppercase tracking-wider">
                            {agent.status}
                          </span>
                        </div>
                        <p className="text-xs text-muted-foreground font-mono mt-0.5 uppercase tracking-wider">{agent.role}</p>
                      </div>
                    </div>

                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        handleRunAgent(agent.id);
                      }}
                      disabled={isRunning}
                      className={`flex items-center space-x-1.5 px-3 py-1 text-xs font-mono font-medium uppercase tracking-wider transition-colors ${
                        isRunning
                          ? "bg-amber-950/60 text-amber-300 border border-amber-700 animate-pulse"
                          : "bg-muted hover:bg-accent hover:text-background text-accent border border-border"
                      }`}
                    >
                      <Play className="w-3 h-3 fill-current" />
                      <span>{isRunning ? "Executing..." : "Run"}</span>
                    </button>
                  </div>

                  <p className="text-xs text-muted-foreground mt-3 leading-relaxed">
                    {agent.description}
                  </p>

                  <div className="flex items-center justify-between text-[11px] font-mono text-muted-foreground mt-4 pt-3 border-t border-border">
                    <span className="flex items-center gap-1 text-accent">
                      <Cpu className="w-3 h-3" />
                      {agent.model}
                    </span>
                    <span>Executions: {agent.totalExecutions}</span>
                    <span>Avg Latency: {agent.avgLatency}</span>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Right: Selected Agent Inspector Detail */}
          <div className="bg-[color-mix(in_srgb,var(--background)_85%,transparent)] border border-border p-5 space-y-5 flex flex-col font-sans backdrop-blur-md">
            <div className="flex items-center justify-between border-b border-border pb-3">
              <div className="flex items-center space-x-2">
                <Sparkles className="w-4 h-4 text-accent" />
                <h3 className="font-medium text-sm text-foreground">{selectedAgent.name} Inspector</h3>
              </div>
              <span className="text-[10px] font-mono text-accent uppercase tracking-wider">{selectedAgent.model}</span>
            </div>

            <div className="space-y-4 text-xs">
              <div>
                <label className="text-[10px] font-mono text-muted-foreground uppercase tracking-wider">Role & Purpose</label>
                <p className="text-foreground mt-1 font-medium">{selectedAgent.role}</p>
              </div>

              <div>
                <label className="text-[10px] font-mono text-muted-foreground uppercase tracking-wider">System Prompt Instructions</label>
                <div className="bg-background border border-border p-3 font-mono text-[11px] text-accent mt-1 leading-relaxed">
                  {selectedAgent.systemPrompt}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div className="bg-muted/40 p-2.5 border border-border">
                  <span className="text-[10px] font-mono text-muted-foreground uppercase tracking-wider block">Context Window</span>
                  <span className="font-mono text-xs text-foreground font-semibold">{selectedAgent.contextLength}</span>
                </div>
                <div className="bg-muted/40 p-2.5 border border-border">
                  <span className="text-[10px] font-mono text-muted-foreground uppercase tracking-wider block">Safety Filter</span>
                  <span className="font-mono text-xs text-accent font-semibold flex items-center gap-1 uppercase tracking-wider">
                    <Shield className="w-3 h-3" /> Enterprise
                  </span>
                </div>
              </div>

              <div>
                <label className="text-[10px] font-mono text-muted-foreground uppercase tracking-wider">Active Engram Memory Links</label>
                <div className="flex flex-wrap gap-1.5 mt-1.5">
                  <span className="bg-background border border-border text-accent font-mono text-[10px] px-2 py-0.5">
                    #github-pr-context
                  </span>
                  <span className="bg-background border border-border text-accent font-mono text-[10px] px-2 py-0.5">
                    #n8n-webhooks
                  </span>
                  <span className="bg-background border border-border text-accent font-mono text-[10px] px-2 py-0.5">
                    #architecture-docs
                  </span>
                </div>
              </div>

              <button
                onClick={() => handleRunAgent(selectedAgent.id)}
                className="w-full bg-foreground hover:bg-muted-foreground text-background font-mono text-xs font-semibold py-2 transition-colors flex items-center justify-center space-x-2 uppercase tracking-wider"
              >
                <Zap className="w-3.5 h-3.5 fill-current" />
                <span>Trigger Manual Execution</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </OSShell>
  );
}
