import { useState } from "react";
import OSShell from "@/components/os/OSShell";
import {
  Plug,
  Plus,
  RefreshCw
} from "lucide-react";

interface Integration {
  id: string;
  name: string;
  category: string;
  status: "Connected" | "Configured" | "Disconnected";
  description: string;
  apiKeyStatus: string;
  lastPing: string;
}

export default function IntegrationsPage() {
  const [integrations] = useState<Integration[]>([
    {
      id: "github",
      name: "GitHub Developer App",
      category: "Version Control",
      status: "Connected",
      description: "Auto PR creation, webhook event listening, and repository code diff syncing.",
      apiKeyStatus: "OAuth Verified",
      lastPing: "12s ago"
    },
    {
      id: "n8n",
      name: "n8n Automation Engine",
      category: "Workflow Runner",
      status: "Connected",
      description: "Triggers visual node flows, webhooks, and multi-service event orchestration.",
      apiKeyStatus: "Webhook Secret Valid",
      lastPing: "45s ago"
    },
    {
      id: "anthropic",
      name: "Anthropic Claude API",
      category: "AI Model Provider",
      status: "Connected",
      description: "Powers Rupert agent's reasoning, code synthesis, and architectural design.",
      apiKeyStatus: "sk-ant-...8fa3",
      lastPing: "2s ago"
    },
    {
      id: "openai",
      name: "OpenAI API",
      category: "AI Model Provider",
      status: "Connected",
      description: "Powers Revora agent market web search and text embedding models.",
      apiKeyStatus: "sk-proj-...90b1",
      lastPing: "1m ago"
    },
    {
      id: "slack",
      name: "Slack Notification Webhook",
      category: "Messaging",
      status: "Connected",
      description: "Sends automated alerts and build reports to #handsfree-ops channel.",
      apiKeyStatus: "Bot Token Active",
      lastPing: "5m ago"
    }
  ]);

  const [testingId, setTestingId] = useState<string | null>(null);

  const handlePingTest = (id: string) => {
    setTestingId(id);
    setTimeout(() => {
      setTestingId(null);
    }, 1200);
  };

  return (
    <OSShell>
      <div className="flex-1 overflow-y-auto p-6 bg-background space-y-6">
        <div className="flex items-center justify-between border-b border-border pb-4">
          <div>
            <h1 className="text-xl font-light text-foreground flex items-center gap-2">
              <Plug className="w-5 h-5 text-accent" />
              Integrations & Services Manager
            </h1>
            <p className="text-xs text-muted-foreground font-mono mt-1 uppercase tracking-wider">
              Connect external AI model providers, webhooks, GitHub repositories, and automation engines.
            </p>
          </div>

          <button className="btn-primary">
            <Plus className="w-4 h-4" />
            <span className="btn-label">Add Integration</span>
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 font-sans">
          {integrations.map((item) => {
            const isTesting = testingId === item.id;
            return (
              <div key={item.id} className="bg-[color-mix(in_srgb,var(--background)_85%,transparent)] border border-border hover:border-accent/40 p-5 space-y-4 transition-all backdrop-blur-md">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <span className="w-1.5 h-1.5 bg-accent animate-pulse" />
                    <h3 className="font-medium text-sm text-foreground">{item.name}</h3>
                  </div>
                  <span className="text-[10px] font-mono px-2 py-0.5 bg-accent/10 text-accent border border-accent/30 uppercase tracking-wider">
                    {item.category}
                  </span>
                </div>

                <p className="text-xs text-muted-foreground leading-relaxed">{item.description}</p>

                <div className="bg-background border border-border p-2.5 font-mono text-[11px] space-y-1">
                  <div className="flex justify-between text-muted-foreground uppercase text-[10px] tracking-wider">
                    <span>Key Status:</span>
                    <span className="text-accent">{item.apiKeyStatus}</span>
                  </div>
                  <div className="flex justify-between text-muted-foreground uppercase text-[10px] tracking-wider">
                    <span>Latency Ping:</span>
                    <span className="text-foreground">{item.lastPing}</span>
                  </div>
                </div>

                <button
                  onClick={() => handlePingTest(item.id)}
                  disabled={isTesting}
                  className="w-full bg-muted hover:bg-accent hover:text-background border border-border text-accent font-mono text-xs py-1.5 transition-colors flex items-center justify-center space-x-2 uppercase tracking-wider"
                >
                  <RefreshCw className={`w-3.5 h-3.5 ${isTesting ? "animate-spin" : ""}`} />
                  <span>{isTesting ? "Testing Ping..." : "Test Connection"}</span>
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </OSShell>
  );
}
