import React, { useState, useRef } from "react";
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

const initialNodes: CanvasNodeData[] = [
  {
    id: "rupert",
    title: "Rupert (Lead Agent)",
    subtitle: "Code & Architecture Agent",
    type: "agent",
    status: "active",
    description: "Orchestrates technical architecture, code synthesis, and automated unit testing across GitHub repositories.",
    model: "Claude 3.7 Sonnet",
    tokensUsed: "12.8k tokens",
    lastExecution: "2s ago",
    x: 100,
    y: 120,
    inputs: ["engram-memory", "github-repo"],
    outputs: ["n8n-pipeline", "synthesizer"],
    logs: [
      "[14:22:01] Rupert initialized with repo context.",
      "[14:22:03] Parsing abstract syntax trees...",
      "[14:22:05] Code patch validated against test suite."
    ]
  },
  {
    id: "revora",
    title: "Revora (Research Agent)",
    subtitle: "Market & Web Intelligence",
    type: "agent",
    status: "active",
    description: "Crawls web docs, extracts competitor signals, and summarizes API documentation into vector memory.",
    model: "GPT-4o",
    tokensUsed: "8.4k tokens",
    lastExecution: "45s ago",
    x: 100,
    y: 380,
    inputs: ["engram-memory"],
    outputs: ["synthesizer", "hustle-guide"],
    logs: [
      "[14:21:10] Revora starting web search pipeline...",
      "[14:21:15] Embedded 42 research document vectors."
    ]
  },
  {
    id: "hustle-guide",
    title: "Hustle Field Guide",
    subtitle: "Growth & Strategy Engine",
    type: "agent",
    status: "idle",
    description: "Translates product specs into actionable GTM checklists, user onboarding sequences, and metric goals.",
    model: "DeepSeek R1",
    tokensUsed: "5.1k tokens",
    lastExecution: "3m ago",
    x: 480,
    y: 420,
    inputs: ["revora"],
    outputs: ["synthesizer"],
    logs: [
      "[14:18:00] Playbook generated for launch campaign.",
      "[14:18:02] Sent metrics notification to Slack."
    ]
  },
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
    description: "Consolidates outputs from Rupert, Revora, and n8n into unified dashboard reports and release notes.",
    model: "Handsfree Core Sync",
    tokensUsed: "98% accuracy",
    lastExecution: "1s ago",
    x: 840,
    y: 380,
    inputs: ["rupert", "revora", "hustle-guide", "n8n-pipeline"],
    outputs: [],
    logs: [
      "[14:22:06] Consolidated report generated.",
      "[14:22:07] Saved artifact #204 to system workspace."
    ]
  }
];

export default function InteractiveCanvas() {
  const [nodes, setNodes] = useState<CanvasNodeData[]>(initialNodes);
  const [selectedNodeId, setSelectedNodeId] = useState<string | null>("rupert");
  const [zoom, setZoom] = useState<number>(1);
  const [pan, setPan] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const [isPanning, setIsPanning] = useState(false);
  const [panStart, setPanStart] = useState<{ x: number; y: number }>({ x: 0, y: 0 });

  const [draggingNodeId, setDraggingNodeId] = useState<string | null>(null);
  const [dragOffset, setDragOffset] = useState<{ x: number; y: number }>({ x: 0, y: 0 });

  const canvasRef = useRef<HTMLDivElement>(null);

  // Connection definitions for SVG lines
  const connections = [
    { from: "engram-memory", to: "rupert" },
    { from: "engram-memory", to: "revora" },
    { from: "github-repo", to: "rupert" },
    { from: "rupert", to: "n8n-pipeline" },
    { from: "rupert", to: "synthesizer" },
    { from: "revora", to: "synthesizer" },
    { from: "revora", to: "hustle-guide" },
    { from: "hustle-guide", to: "synthesizer" },
    { from: "n8n-pipeline", to: "github-repo" },
    { from: "n8n-pipeline", to: "synthesizer" }
  ];

  // Dragging node handler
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

  // Canvas pan handler
  const handleCanvasMouseDown = (e: React.MouseEvent) => {
    if (e.target === canvasRef.current || (e.target as HTMLElement).id === "canvas-bg") {
      setIsPanning(true);
      setPanStart({ x: e.clientX - pan.x, y: e.clientY - pan.y });
    }
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (draggingNodeId) {
      const newX = (e.clientX - pan.x) / zoom - dragOffset.x;
      const newY = (e.clientY - pan.y) / zoom - dragOffset.y;
      setNodes((prev) =>
        prev.map((n) => (n.id === draggingNodeId ? { ...n, x: Math.max(10, newX), y: Math.max(10, newY) } : n))
      );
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

  // Node triggers
  const handleTriggerNode = (id: string) => {
    const timestamp = new Date().toLocaleTimeString();
    setNodes((prev) =>
      prev.map((n) =>
        n.id === id
          ? {
              ...n,
              status: "running",
              lastExecution: "Just now",
              logs: [
                ...(n.logs || []),
                `[${timestamp}] User triggered manual agent execution.`,
                `[${timestamp}] Executed prompt step successfully.`
              ]
            }
          : n
      )
    );

    setTimeout(() => {
      setNodes((prev) =>
        prev.map((n) => (n.id === id ? { ...n, status: "active" } : n))
      );
    }, 1500);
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
            const timestamp = new Date().toLocaleTimeString();
            setNodes((prev) =>
              prev.map((n) => ({
                ...n,
                status: "active",
                lastExecution: "Just now",
                logs: [...(n.logs || []), `[${timestamp}] Batch pipeline executed across active topology.`]
              }))
            );
          }}
          className="flex items-center space-x-1.5 bg-foreground hover:bg-muted-foreground text-background px-2.5 py-1 font-mono text-xs font-medium uppercase tracking-wider transition-colors"
        >
          <Play className="w-3 h-3 fill-current" />
          <span>Trigger All Agents</span>
        </button>
      </div>

      {/* Canvas Area */}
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
        {/* Main Pan / Zoom Transform Container */}
        <div
          className="absolute inset-0 origin-top-left transition-transform duration-75"
          style={{
            transform: `translate(${pan.x}px, ${pan.y}px) scale(${zoom})`
          }}
        >
          {/* SVG Connection Lines */}
          <svg className="absolute inset-0 w-[2400px] h-[1800px] pointer-events-none z-0">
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

              // Node dimensions approx 240x120
              const startX = fromNode.x + 240;
              const startY = fromNode.y + 60;
              const endX = toNode.x;
              const endY = toNode.y + 60;

              const dx = endX - startX;
              const controlOffset = Math.max(60, Math.abs(dx) * 0.5);

              const path = `M ${startX} ${startY} C ${startX + controlOffset} ${startY}, ${endX - controlOffset} ${endY}, ${endX} ${endY}`;

              return (
                <g key={idx}>
                  <path
                    d={path}
                    fill="none"
                    stroke="#232c27"
                    strokeWidth="3"
                  />
                  <path
                    d={path}
                    fill="none"
                    stroke="url(#edge-gradient)"
                    strokeWidth="2"
                    strokeDasharray="6 6"
                    className="animate-pulse"
                    filter="url(#glow)"
                  />
                  {/* Flowing animated dot along path */}
                  <circle r="3" fill="#4fe895">
                    <animateMotion path={path} dur={`${3 + (idx % 3)}s`} repeatCount="indefinite" />
                  </circle>
                </g>
              );
            })}
          </svg>

          {/* Draggable Nodes */}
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
                    <div className="p-1.5 bg-muted text-accent">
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

                  {/* Status indicator badge */}
                  <span
                    className={`inline-flex items-center px-1.5 py-0.5 text-[10px] font-mono uppercase tracking-wider border ${
                      isRunning
                        ? "bg-amber-950/60 text-amber-400 border-amber-800 animate-pulse"
                        : "bg-accent/10 text-accent border-accent/30"
                    }`}
                  >
                    <span className="w-1.5 h-1.5 bg-current mr-1" />
                    {node.status}
                  </span>
                </div>

                {/* Body snippet */}
                <p className="text-[11px] text-muted-foreground line-clamp-2 leading-relaxed mb-3">
                  {node.description}
                </p>

                {/* Footer metadata */}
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

      {/* Right side Context Inspector */}
      {selectedNode && (
        <NodeInspector
          node={selectedNode}
          onClose={() => setSelectedNodeId(null)}
          onUpdateNode={(updated) =>
            setNodes((prev) => prev.map((n) => (n.id === updated.id ? updated : n)))
          }
          onTriggerNode={handleTriggerNode}
        />
      )}
    </div>
  );
}
