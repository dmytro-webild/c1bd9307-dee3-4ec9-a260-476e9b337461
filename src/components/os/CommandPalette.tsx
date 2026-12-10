import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  Search,
  Bot,
  Workflow,
  FolderKanban,
  CheckSquare,
  Brain,
  Plug,
  Activity,
  Settings,
  Play,
  Terminal,
  X,
  Command,
  ArrowRight
} from "lucide-react";

interface CommandItem {
  id: string;
  title: string;
  category: "Navigation" | "Agents" | "Actions" | "Workflows";
  icon: React.ComponentType<{ className?: string }>;
  action: () => void;
  shortcut?: string;
}

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function CommandPalette({ isOpen, onClose }: CommandPaletteProps) {
  const [query, setQuery] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(0);
  const navigate = useNavigate();

  const commands: CommandItem[] = [
    {
      id: "nav-workspace",
      title: "Go to Interactive Canvas",
      category: "Navigation",
      icon: Terminal,
      action: () => { navigate("/workspace"); onClose(); },
      shortcut: "G C"
    },
    {
      id: "nav-agents",
      title: "View AI Agents Hub",
      category: "Navigation",
      icon: Bot,
      action: () => { navigate("/agents"); onClose(); },
      shortcut: "G A"
    },
    {
      id: "nav-workflows",
      title: "Open Workflows & n8n",
      category: "Navigation",
      icon: Workflow,
      action: () => { navigate("/workflows"); onClose(); },
      shortcut: "G W"
    },
    {
      id: "nav-projects",
      title: "Open Projects Workspace",
      category: "Navigation",
      icon: FolderKanban,
      action: () => { navigate("/projects"); onClose(); },
      shortcut: "G P"
    },
    {
      id: "nav-tasks",
      title: "Open Tasks Matrix",
      category: "Navigation",
      icon: CheckSquare,
      action: () => { navigate("/tasks"); onClose(); },
      shortcut: "G T"
    },
    {
      id: "nav-memory",
      title: "Browse Engram Memory Vectors",
      category: "Navigation",
      icon: Brain,
      action: () => { navigate("/memory"); onClose(); },
      shortcut: "G M"
    },
    {
      id: "nav-integrations",
      title: "Manage Integrations (GitHub, n8n)",
      category: "Navigation",
      icon: Plug,
      action: () => { navigate("/integrations"); onClose(); },
      shortcut: "G I"
    },
    {
      id: "nav-activity",
      title: "View Activity Logs",
      category: "Navigation",
      icon: Activity,
      action: () => { navigate("/activity"); onClose(); },
      shortcut: "G L"
    },
    {
      id: "nav-settings",
      title: "Open OS Settings",
      category: "Navigation",
      icon: Settings,
      action: () => { navigate("/settings"); onClose(); },
      shortcut: "G S"
    },
    {
      id: "act-rupert",
      title: "Run Agent Rupert (Lead Developer)",
      category: "Agents",
      icon: Play,
      action: () => { navigate("/agents"); onClose(); }
    },
    {
      id: "act-revora",
      title: "Run Agent Revora (Market Intelligence)",
      category: "Agents",
      icon: Play,
      action: () => { navigate("/agents"); onClose(); }
    },
    {
      id: "act-n8n",
      title: "Trigger n8n Webhook Pipeline",
      category: "Workflows",
      icon: Workflow,
      action: () => { navigate("/workflows"); onClose(); }
    },
    {
      id: "act-engram-sync",
      title: "Sync Persistent Context Vectors",
      category: "Actions",
      icon: Brain,
      action: () => { navigate("/memory"); onClose(); }
    }
  ];

  const filteredCommands = commands.filter((cmd) =>
    cmd.title.toLowerCase().includes(query.toLowerCase()) ||
    cmd.category.toLowerCase().includes(query.toLowerCase())
  );

  useEffect(() => {
    setSelectedIndex(0);
  }, [query]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!isOpen) return;

      if (e.key === "ArrowDown") {
        e.preventDefault();
        setSelectedIndex((prev) => (prev + 1) % (filteredCommands.length || 1));
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setSelectedIndex((prev) => (prev - 1 + filteredCommands.length) % (filteredCommands.length || 1));
      } else if (e.key === "Enter" && filteredCommands[selectedIndex]) {
        e.preventDefault();
        filteredCommands[selectedIndex].action();
      } else if (e.key === "Escape") {
        onClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, selectedIndex, filteredCommands, onClose]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-20 px-4 bg-background/80 backdrop-blur-md animate-in fade-in duration-200">
      <div className="w-full max-w-2xl bg-[color-mix(in_srgb,var(--background)_95%,transparent)] border border-border shadow-2xl overflow-hidden flex flex-col backdrop-blur-xl">
        {/* Search header */}
        <div className="flex items-center px-4 py-3 border-b border-border bg-background">
          <Search className="w-5 h-5 text-accent mr-3 shrink-0" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Type a command or search (e.g. Rupert, n8n, Tasks, Memory)..."
            className="w-full bg-transparent text-foreground placeholder:text-muted-foreground focus:outline-none text-sm font-sans"
            autoFocus
          />
          <button
            onClick={onClose}
            className="p-1 hover:bg-muted text-muted-foreground hover:text-foreground transition-colors ml-2"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Command list */}
        <div className="max-h-96 overflow-y-auto p-2 space-y-1 divide-y divide-border/40">
          {filteredCommands.length === 0 ? (
            <div className="p-8 text-center text-muted-foreground text-sm font-mono">
              No matching commands or agents found for "{query}"
            </div>
          ) : (
            filteredCommands.map((cmd, idx) => {
              const Icon = cmd.icon;
              const isSelected = idx === selectedIndex;
              return (
                <button
                  key={cmd.id}
                  onClick={cmd.action}
                  onMouseEnter={() => setSelectedIndex(idx)}
                  className={`w-full flex items-center justify-between px-3 py-2.5 text-sm transition-all ${
                    isSelected
                      ? "bg-accent/10 text-accent font-medium border-l-2 border-accent"
                      : "text-muted-foreground hover:text-foreground hover:bg-muted/30"
                  }`}
                >
                  <div className="flex items-center space-x-3 truncate">
                    <div className={`p-1.5 ${isSelected ? "bg-accent/20 text-accent" : "bg-muted text-muted-foreground"}`}>
                      <Icon className="w-4 h-4" />
                    </div>
                    <span className="truncate">{cmd.title}</span>
                  </div>

                  <div className="flex items-center space-x-2 shrink-0 ml-3">
                    <span className="text-[10px] font-mono px-2 py-0.5 uppercase tracking-wider bg-background text-muted-foreground border border-border">
                      {cmd.category}
                    </span>
                    {cmd.shortcut && (
                      <span className="text-[11px] font-mono text-accent bg-accent/10 px-1.5 py-0.5 border border-accent/20">
                        {cmd.shortcut}
                      </span>
                    )}
                    <ArrowRight className={`w-3.5 h-3.5 ${isSelected ? "opacity-100 text-accent" : "opacity-0"}`} />
                  </div>
                </button>
              );
            })
          )}
        </div>

        {/* Footer */}
        <div className="px-4 py-2 bg-background border-t border-border flex items-center justify-between text-[11px] text-muted-foreground font-mono">
          <div className="flex items-center space-x-3">
            <span className="flex items-center gap-1">
              <kbd className="bg-muted border border-border px-1">↑</kbd>
              <kbd className="bg-muted border border-border px-1">↓</kbd>
              Navigate
            </span>
            <span className="flex items-center gap-1">
              <kbd className="bg-muted border border-border px-1">↵</kbd>
              Select
            </span>
          </div>
          <div className="flex items-center gap-1">
            <Command className="w-3 h-3 text-accent" />
            <span className="uppercase tracking-wider">Handsfree Raycast Engine v2.4</span>
          </div>
        </div>
      </div>
    </div>
  );
}
