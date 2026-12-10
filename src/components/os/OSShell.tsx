import React, { useState, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  Terminal,
  Bot,
  Workflow,
  FolderKanban,
  CheckSquare,
  Brain,
  Plug,
  Activity,
  Settings,
  Search,
  Command,
  ChevronLeft,
  ChevronRight,
  Sparkles,
  Zap,
  Cpu
} from "lucide-react";
import CommandPalette from "./CommandPalette";

interface OSShellProps {
  children: React.ReactNode;
}

export default function OSShell({ children }: OSShellProps) {
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [isCommandOpen, setIsCommandOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const navItems = [
    { label: "Canvas Workspace", path: "/workspace", icon: Terminal, badge: "Live" },
    { label: "AI Agents", path: "/agents", icon: Bot, badge: "3 Active" },
    { label: "Workflows (n8n)", path: "/workflows", icon: Workflow, badge: "6 Active" },
    { label: "Projects", path: "/projects", icon: FolderKanban },
    { label: "Tasks Matrix", path: "/tasks", icon: CheckSquare, badge: "12 Pending" },
    { label: "Memory (Engram)", path: "/memory", icon: Brain },
    { label: "Integrations", path: "/integrations", icon: Plug },
    { label: "Activity Log", path: "/activity", icon: Activity },
    { label: "OS Settings", path: "/settings", icon: Settings }
  ];

  // Cmd+K shortcut listener
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        setIsCommandOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <div className="flex flex-col h-screen w-screen overflow-hidden bg-background text-foreground font-sans select-none border-t border-border">
      {/* Top Header Bar */}
      <header className="h-12 border-b border-border bg-[color-mix(in_srgb,var(--background)_90%,transparent)] px-4 flex items-center justify-between z-30 shrink-0 backdrop-blur-md">
        <div className="flex items-center space-x-3">
          <Link to="/" className="flex items-center space-x-2 text-accent font-mono font-medium hover:opacity-80 transition-opacity">
            <Sparkles className="w-4 h-4 text-accent" />
            <span className="text-sm tracking-tight text-foreground font-sans font-medium uppercase">Handsfree</span>
            <span className="text-[10px] font-mono bg-accent/10 text-accent px-1.5 py-0.5 border border-accent/30 uppercase tracking-wider">
              v2.4 OS
            </span>
          </Link>

          <div className="h-4 w-px bg-border mx-2" />

          {/* Quick Breadcrumb / Active Page */}
          <div className="flex items-center text-xs font-mono text-muted-foreground uppercase tracking-wider">
            <span className="text-muted-foreground">handsfree</span>
            <span className="mx-1.5 text-border">/</span>
            <span className="text-accent font-medium">
              {location.pathname.replace("/", "") || "workspace"}
            </span>
          </div>
        </div>

        {/* Raycast Trigger Search Input */}
        <button
          onClick={() => setIsCommandOpen(true)}
          className="flex items-center justify-between w-96 bg-muted/40 hover:bg-muted/80 border border-border hover:border-accent/40 text-muted-foreground px-3 py-1.5 text-xs font-sans transition-all group rounded-none"
        >
          <div className="flex items-center space-x-2">
            <Search className="w-3.5 h-3.5 text-accent group-hover:scale-110 transition-transform" />
            <span className="text-[11px] font-mono">Search agents, workflows, or press Cmd+K...</span>
          </div>
          <div className="flex items-center space-x-1 font-mono text-[10px] bg-background px-1.5 py-0.5 border border-border text-muted-foreground">
            <Command className="w-2.5 h-2.5 text-accent" />
            <span>K</span>
          </div>
        </button>

        {/* Right Status / Actions */}
        <div className="flex items-center space-x-3 text-xs">
          <div className="flex items-center space-x-1.5 bg-muted/40 border border-border px-2.5 py-1 font-mono text-[11px] text-accent">
            <span className="w-1.5 h-1.5 bg-accent animate-pulse" />
            <span className="uppercase tracking-wider text-[10px]">Engram Synced</span>
          </div>

          <button
            onClick={() => navigate("/workspace")}
            className="flex items-center space-x-1.5 bg-foreground hover:bg-muted-foreground text-background px-3 py-1 font-medium transition-colors text-xs uppercase font-mono tracking-wider"
          >
            <Zap className="w-3.5 h-3.5 fill-current" />
            <span>Launch Canvas</span>
          </button>
        </div>
      </header>

      {/* Main Body Area with Sidebar + Content */}
      <div className="flex-1 flex overflow-hidden">
        {/* Collapsible Left Sidebar */}
        <aside
          className={`border-r border-border bg-[color-mix(in_srgb,var(--background)_95%,transparent)] flex flex-col justify-between transition-all duration-300 z-20 shrink-0 ${
            isSidebarCollapsed ? "w-14" : "w-56"
          }`}
        >
          {/* Top section: Nav Links */}
          <div className="p-2 space-y-1">
            <div className="flex items-center justify-between px-2 py-1.5 mb-1">
              {!isSidebarCollapsed && (
                <span className="text-[10px] font-mono uppercase tracking-[var(--label-tracking)] text-muted-foreground">
                  Navigation
                </span>
              )}
              <button
                onClick={() => setIsSidebarCollapsed((prev) => !prev)}
                className="p-1 hover:bg-muted text-muted-foreground hover:text-foreground transition-colors ml-auto"
                title={isSidebarCollapsed ? "Expand Sidebar" : "Collapse Sidebar"}
              >
                {isSidebarCollapsed ? <ChevronRight className="w-3.5 h-3.5" /> : <ChevronLeft className="w-3.5 h-3.5" />}
              </button>
            </div>

            <nav className="space-y-0.5">
              {navItems.map((item) => {
                const Icon = item.icon;
                const isActive = location.pathname === item.path || (location.pathname === "/" && item.path === "/workspace");
                return (
                  <Link
                    key={item.path}
                    to={item.path}
                    className={`flex items-center justify-between px-2.5 py-2 text-xs transition-all font-sans ${
                      isActive
                        ? "bg-accent/10 text-accent font-medium border-l-2 border-accent border-y border-r border-border"
                        : "text-muted-foreground hover:text-foreground hover:bg-muted/40 border border-transparent"
                    }`}
                    title={isSidebarCollapsed ? item.label : undefined}
                  >
                    <div className="flex items-center space-x-2.5 truncate">
                      <Icon className={`w-4 h-4 shrink-0 ${isActive ? "text-accent" : "text-muted-foreground"}`} />
                      {!isSidebarCollapsed && <span className="truncate">{item.label}</span>}
                    </div>

                    {!isSidebarCollapsed && item.badge && (
                      <span className="text-[10px] font-mono px-1.5 py-0.5 uppercase tracking-wider bg-background text-accent border border-border">
                        {item.badge}
                      </span>
                    )}
                  </Link>
                );
              })}
            </nav>
          </div>

          {/* Bottom Sidebar: System Resource Monitor */}
          {!isSidebarCollapsed && (
            <div className="p-3 border-t border-border bg-background space-y-2 font-mono text-[10px]">
              <div className="flex items-center justify-between text-muted-foreground uppercase tracking-wider">
                <span className="flex items-center gap-1">
                  <Cpu className="w-3 h-3 text-accent" />
                  Execution Engine
                </span>
                <span className="text-accent">Online</span>
              </div>
              <div className="space-y-1">
                <div className="flex justify-between text-muted-foreground">
                  <span>Active Agents</span>
                  <span className="text-foreground">3 / 5</span>
                </div>
                <div className="w-full bg-muted h-1 overflow-hidden">
                  <div className="bg-accent h-full w-[60%]" />
                </div>
              </div>
              <div className="space-y-1 pt-1">
                <div className="flex justify-between text-muted-foreground">
                  <span>Vector Memory</span>
                  <span className="text-foreground">154k vectors</span>
                </div>
                <div className="w-full bg-muted h-1 overflow-hidden">
                  <div className="bg-cyan-400 h-full w-[35%]" />
                </div>
              </div>
            </div>
          )}
        </aside>

        {/* Main Content Area */}
        <main className="flex-1 flex flex-col overflow-hidden relative bg-background">
          {children}
        </main>
      </div>

      {/* Footer System Status Bar */}
      <footer className="h-7 border-t border-border bg-background px-4 flex items-center justify-between text-[11px] font-mono text-muted-foreground z-30 shrink-0">
        <div className="flex items-center space-x-4">
          <span className="flex items-center gap-1.5 text-accent uppercase tracking-wider text-[10px]">
            <span className="w-1.5 h-1.5 bg-accent animate-ping" />
            System Ready
          </span>
          <span className="text-border">|</span>
          <span>Rupert: Active</span>
          <span>Revora: Standby</span>
          <span>n8n: Connected</span>
        </div>

        <div className="flex items-center space-x-4">
          <span>Latency: 14ms</span>
          <span>Shortcut: Cmd+K</span>
          <Link to="/" className="text-accent hover:underline">
            Landing Page ↗
          </Link>
        </div>
      </footer>

      {/* Global Command Palette Modal */}
      <CommandPalette isOpen={isCommandOpen} onClose={() => setIsCommandOpen(false)} />
    </div>
  );
}
