import React, { useState, useRef, useMemo } from "react";
import {
  Bot,
  Workflow,
  Brain,
  Github,
  Maximize2,
  ZoomIn,
  ZoomOut,
  Play,
  Sparkles
} from "lucide-react";
import NodeInspector, { type CanvasNodeData } from "./NodeInspector";
import { useAgents } from "@/context/AgentContext";

const staticAuxNodes: CanvasNodeData[] = [
  {
    id: "n8n-pipeline",
    title: "n8n Automation Engine",
    subtitle: "Workflow Trigger & Webhooks",
    type: "workflow",
    status: "active",
    description: "Visual workflow runner handling webhooks, cron jobs, Slack alerts, and external API requests.",
    model: "n8n Workflow Engine",
    tokensUsed: "1.2k events",
    lastExecution: "12s ago",
    x: 480,
    y: 120,
    inputs: ["rupert"],
    outputs: ["github-repo", "synthesizer"],
    logs: [
      "[14:21:48] Webhook triggered by GitHub PR event.",
      "[14:21:49] Payload routed to Rupert agent node."
    ]
  },
  {
    id: "engram-memory",
    title: "Engram Context Memory",
    subtitle: "Vector Storage & Recall",
    type: "memory",
    status: "active",
    description: "Persistent vector graph holding project state, past conversations, system prompts, and docs context.",
    model: "Vector DB (768d)",
    tokensUsed: "154k embeddings",
    lastExecution: "Active (0.94 sim)",
    x: 100,
    y: 640,
    inputs: [],
    outputs: ["rupert", "revora"],
    logs: [
      "[14:20:00] Vector index re-balanced.",
      "[14:22:04] Context retrieval latency: 14ms."
    ]
  },
  {
    id: "github-repo",
    title: "GitHub Connector",
    subtitle: "Repository & PR Sync",
    type: "integration",
    status: "active",
    description: "Bridges handsfree workspace with target repositories, pull requests, and CI/CD pipelines.",
    model: "GitHub App Integration",
    tokensUsed: "24 commits synced",
    lastExecution: "1m ago",
    x: 840,
    y: 120,
    inputs: ["n8n-pipeline"],
    outputs: ["rupert"],
    logs: [
      "[14:20:30] Webhook branch push: main",
      "[14:20:31] Synced 3 pull requests."
    ]
  },
  {
    id: "synthesizer",
    title: "Artifact Synthesizer",
    subtitle: "Output & Exec Result Hub",
    type: "output",
    status: "active",
    description: "Consolidates outputs from connected AI agents into unified dashboard reports and release notes.",
    model: "Handsfree Core Sync",
    tokensUsed: "98% accuracy",
    lastExecution: "1s ago",
    x: 840,
    y: 380,
    inputs: ["rupert", "revora"],
    outputs: [],
    logs: [
      "[14:22:06] Consolidated report generated.",
      "[14:22:07] Saved artifact #204 to system workspace."
    ]
  }
];

export default function InteractiveCanvas() {
  const { agents, executeAgentTask, updateAgentPosition } = useAgents();

  const [selectedNodeId, setSelectedNodeId] = useState<string | null>("rupert");
  const [zoom, setZoom] = useState<number>(1);
  const [pan, setPan] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const [isPanning, setIsPanning] = useState(false);
  const [panStart, setPanStart] = useState<{ x: number; y: number }>({ x: 0, y: 0 });

  const [draggingNodeId, setDraggingNodeId] = useState<string | null>(null);
  const [dragOffset, setDragOffset] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const [localAuxNodes, setLocalAuxNodes] = useState<CanvasNodeData[]>(staticAuxNodes);

  const canvasRef = useRef<HTMLDivElement>(null);

  // Combine dynamic agent nodes from AgentContext with aux nodes
  const nodes: CanvasNodeData[] = useMemo(() => {
    const agentNodes: CanvasNodeData[] = agents.map((ag) => {
      const logs = (ag.executionHistory || []).map(
        (h) => `[${h.timestamp}] Task: ${h.task} -> ${h.status === "success" ? "Output: " + h.response.slice(0, 50) : "Error: " + (h.error || "")}`
      );
      if (logs.length === 0) {
        logs.push(`[${ag.lastTested || "Init"}] Provider: ${ag.provider} | Status: ${ag.status}`);
      }

      return {
        id: ag.id,
        title: `${ag.name} (${ag.provider})`,
        subtitle: ag.role,
        type: "agent",
        status: ag.status === "Connected" ? "active" : ag.status === "Testing" ? "running" : "idle",
        description: ag.description,
        model: ag.model,
        tokensUsed: ag.contextLength,
        lastExecution: ag.lastTested || "Standby",
        x: ag.x,
        y: ag.y,
        inputs: ["engram-memory"],
        outputs: ["synthesizer"],
        logs
      };
    });

    return [...agentNodes, ...localAuxNodes];
  }, [agents, localAuxNodes]);

  // Generate dynamic connections between memory, agents, workflow, and output nodes
  const connections = useMemo(() => {
    const connList: { from: string; to: string }[] = [
      { from: "github-repo", to: "n8n-pipeline" },
      { from: "n8n-pipeline", to: "synthesizer" }
    ];

    agents.forEach((ag) => {
      connList.push({ from: "engram-memory", to: ag.id });
      connList.push({ from: ag.id, to: "synthesizer" });
      if (ag.provider === "n8n") {
        connList.push({ from: ag.id, to: "n8n-pipeline" });
      }
    });

    return connList;
  }, [agents]);

  const handleNodeMouseDown = (e: React.MouseEvent, nodeId: string) => {
    e.stopPropagation();
    setSelectedNodeId(nodeId);
    setDraggingNodeId(nodeId);
    const node = nodes.find((n) => n.id === nodeId);
    if (node) {
      setDragOffset({
        x: (e.clientX - pan.x) / zoom - node.x,
        y: (e.clientY - pan.y) / zoom - node.y
      });
    }
  };

  const handleCanvasMouseDown = (e: React.MouseEvent) => {
    if (e.target === canvasRef.current || (e.target as HTMLElement).id === "canvas-bg") {
      setIsPanning(true);
      setPanStart({ x: e.clientX - pan.x, y: e.clientY - pan.y });
    }
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (draggingNodeId) {
      const newX = Math.max(10, (e.clientX - pan.x) / zoom - dragOffset.x);
      const newY = Math.max(10, (e.clientY - pan.y) / zoom - dragOffset.y);

      if (agents.some((a) => a.id === draggingNodeId)) {
        updateAgentPosition(draggingNodeId, newX, newY);
      } else {
        setLocalAuxNodes((prev) =>
          prev.map((n) => (n.id === draggingNodeId ? { ...n, x: newX, y: newY } : n))
        );
      }
    } else if (isPanning) {
      setPan({
        x: e.clientX - panStart.x,
        y: e.clientY - panStart.y
      });
    }
  };

  const handleMouseUp = () => {
    setDraggingNodeId(null);
    setIsPanning(false);
  };

  const handleTriggerNode = async (id: string) => {
    const agentObj = agents.find((a) => a.id === id);
    if (agentObj) {
      await executeAgentTask(id, `Automated trigger execution on interactive canvas for ${agentObj.name}`);
    } else {
      setLocalAuxNodes((prev) =>
        prev.map((n) =>
          n.id === id
            ? {
                ...n,
                status: "running",
                logs: [...(n.logs || []), `[${new Date().toLocaleTimeString()}] Pipeline triggered manually.`]
              }
            : n
        )
      );
      setTimeout(() => {
        setLocalAuxNodes((prev) =>
          prev.map((n) => (n.id === id ? { ...n, status: "active" } : n))
        );
      }, 1200);
    }
  };

  const selectedNode = nodes.find((n) => n.id === selectedNodeId) || null;

  return (
    <div className="flex-1 flex h-full relative overflow-hidden bg-background select-none font-sans">
      {/* Canvas Controls Toolbar */}
      <div className="absolute top-4 left-4 z-20 flex items-center space-x-2 bg-[color-mix(in_srgb,var(--background)_90%,transparent)] border border-border p-1.5 shadow-xl backdrop-blur-md font-mono text-xs">
        <button
          onClick={() => setZoom((z) => Math.min(1.8, z + 0.15))}
          className="p-1.5 hover:bg-muted text-muted-foreground hover:text-accent transition-colors"
          title="Zoom In"
        >
          <ZoomIn className="w-4 h-4" />
        </button>
        <button
          onClick={() => setZoom((z) => Math.max(0.5, z - 0.15))}
          className="p-1.5 hover:bg-muted text-muted-foreground hover:text-accent transition-colors"
          title="Zoom Out"
        >
          <ZoomOut className="w-4 h-4" />
        </button>
        <button
          onClick={() => { setZoom(1); setPan({ x: 0, y: 0 }); }}
          className="p-1.5 hover:bg-muted text-muted-foreground hover:text-accent transition-colors"
          title="Reset Canvas View"
        >
          <Maximize2 className="w-4 h-4" />
        </button>
        <div className="h-4 w-px bg-border mx-1" />
        <span className="text-accent font-mono text-[11px] px-1">{Math.round(zoom * 100)}%</span>
        <div className="h-4 w-px bg-border mx-1" />
        <button
          onClick={() => {
            agents.forEach((a) => {
              executeAgentTask(a.id, "Batch execution across canvas topology");
            });
          }}
          className="flex items-center space-x-1.5 bg-foreground hover:bg-muted-foreground text-background px-2.5 py-1 font-mono text-xs font-medium uppercase tracking-wider transition-colors"
        >
          <Play className="w-3 h-3 fill-current" />
          <span>Execute All Canvas Agents</span>
        </button>
      </div>

      {/* Canvas Workspace Area */}
      <div
        id="canvas-bg"
        ref={canvasRef}
        onMouseDown={handleCanvasMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        className="flex-1 relative cursor-grab active:cursor-grabbing overflow-hidden"
        style={{
          backgroundImage: "radial-gradient(#232c27 1px, transparent 1px)",
          backgroundSize: `${32 * zoom}px ${32 * zoom}px`,
          backgroundPosition: `${pan.x}px ${pan.y}px`
        }}
      >
        <div
          className="absolute inset-0 origin-top-left transition-transform duration-75"
          style={{
            transform: `translate(${pan.x}px, ${pan.y}px) scale(${zoom})`
          }}
        >
          {/* SVG Canvas Topology Connection Lines */}
          <svg className="absolute inset-0 w-[3000px] h-[2200px] pointer-events-none z-0">
            <defs>
              <linearGradient id="edge-gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#4fe895" stopOpacity="0.8" />
                <stop offset="100%" stopColor="#2fb8d6" stopOpacity="0.8" />
              </linearGradient>
              <filter id="glow">
                <feGaussianBlur stdDeviation="2" result="coloredBlur" />
                <feMerge>
                  <feMergeNode in="coloredBlur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            {connections.map((conn, idx) => {
              const fromNode = nodes.find((n) => n.id === conn.from);
              const toNode = nodes.find((n) => n.id === conn.to);
              if (!fromNode || !toNode) return null;

              const startX = fromNode.x + 240;
              const startY = fromNode.y + 60;
              const endX = toNode.x;
              const endY = toNode.y + 60;

              const dx = endX - startX;
              const controlOffset = Math.max(60, Math.abs(dx) * 0.5);
              const path = `M ${startX} ${startY} C ${startX + controlOffset} ${startY}, ${endX - controlOffset} ${endY}, ${endX} ${endY}`;

              return (
                <g key={`${conn.from}-${conn.to}-${idx}`}>
                  <path d={path} fill="none" stroke="#232c27" strokeWidth="3" />
                  <path
                    d={path}
                    fill="none"
                    stroke="url(#edge-gradient)"
                    strokeWidth="2"
                    strokeDasharray="6 6"
                    className="animate-pulse"
                    filter="url(#glow)"
                  />
                  <circle r="3" fill="#4fe895">
                    <animateMotion path={path} dur={`${3 + (idx % 3)}s`} repeatCount="indefinite" />
                  </circle>
                </g>
              );
            })}
          </svg>

          {/* Connected Agent & Pipeline Draggable Nodes */}
          {nodes.map((node) => {
            const isSelected = selectedNodeId === node.id;
            const isRunning = node.status === "running";

            return (
              <div
                key={node.id}
                onMouseDown={(e) => handleNodeMouseDown(e, node.id)}
                className={`absolute w-64 border p-4 transition-all cursor-pointer z-10 font-sans shadow-2xl backdrop-blur-md ${
                  isSelected
                    ? "bg-background border-accent ring-1 ring-accent/30 shadow-[0_0_25px_rgba(79,232,149,0.12)]"
                    : "bg-[color-mix(in_srgb,var(--background)_85%,transparent)] border-border hover:border-accent/50"
                }`}
                style={{
                  left: `${node.x}px`,
                  top: `${node.y}px`
                }}
              >
                {/* Node Header */}
                <div className="flex items-center justify-between border-b border-border pb-2.5 mb-2.5">
                  <div className="flex items-center space-x-2 truncate">
                    <div className="p-1.5 bg-muted text-accent border border-border">
                      {node.type === "agent" && <Bot className="w-4 h-4" />}
                      {node.type === "workflow" && <Workflow className="w-4 h-4" />}
                      {node.type === "memory" && <Brain className="w-4 h-4" />}
                      {node.type === "integration" && <Github className="w-4 h-4" />}
                      {node.type === "output" && <Sparkles className="w-4 h-4" />}
                    </div>
                    <div className="truncate">
                      <h4 className="font-medium text-foreground text-xs truncate leading-tight">{node.title}</h4>
                      <p className="text-[10px] text-muted-foreground font-mono uppercase tracking-wider truncate">{node.subtitle}</p>
                    </div>
                  </div>

                  {/* Status Badge */}
                  <span
                    className={`inline-flex items-center px-1.5 py-0.5 text-[10px] font-mono uppercase tracking-wider border ${
                      isRunning
                        ? "bg-amber-950/60 text-amber-400 border-amber-800 animate-pulse"
                        : node.status === "active"
                        ? "bg-accent/10 text-accent border-accent/30"
                        : "bg-muted text-muted-foreground border-border"
                    }`}
                  >
                    <span className="w-1.5 h-1.5 bg-current mr-1" />
                    {node.status}
                  </span>
                </div>

                {/* Body description */}
                <p className="text-[11px] text-muted-foreground line-clamp-2 leading-relaxed mb-3">
                  {node.description}
                </p>

                {/* Node Footer */}
                <div className="flex items-center justify-between text-[10px] font-mono text-muted-foreground pt-2 border-t border-border">
                  <span className="truncate text-accent">{node.model || "Core Engine"}</span>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleTriggerNode(node.id);
                    }}
                    className="p-1 bg-muted hover:bg-accent hover:text-background text-accent transition-colors"
                    title="Trigger Execution"
                  >
                    <Play className="w-3 h-3 fill-current" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Right side Inspector */}
      {selectedNode && (
        <NodeInspector
          node={selectedNode}
          onClose={() => setSelectedNodeId(null)}
          onUpdateNode={(updated) => {
            if (agents.some((a) => a.id === updated.id)) {
              updateAgentPosition(updated.id, updated.x, updated.y);
            } else {
              setLocalAuxNodes((prev) => prev.map((n) => (n.id === updated.id ? updated : n)));
            }
          }}
          onTriggerNode={handleTriggerNode}
        />
      )}
    </div>
  );
}
