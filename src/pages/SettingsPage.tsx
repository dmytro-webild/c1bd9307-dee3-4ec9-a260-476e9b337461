import { useState } from "react";
import OSShell from "@/components/os/OSShell";
import { useAgents } from "@/context/AgentContext";
import {
  Settings,
  Sliders,
  Command,
  Save,
  Check,
  Type,
  Sparkles
} from "lucide-react";
import NameWipeLoader from "@/components/showcase/NameWipeLoader";

export default function SettingsPage() {
  const { businessName, setBusinessName } = useAgents();
  const [localName, setLocalName] = useState(businessName);
  const [saved, setSaved] = useState(false);
  const [themeTheme, setThemeTheme] = useState("Dark Graphite (Linear/Raycast)");
  const [vectorDbUrl, setVectorDbUrl] = useState("https://engram.handsfree.internal/v1");
  const [previewLoaderKey, setPreviewLoaderKey] = useState<number | null>(null);

  const handleNameChange = (val: string) => {
    setLocalName(val);
    setBusinessName(val);
  };

  const handleSave = () => {
    setBusinessName(localName);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <OSShell>
      {previewLoaderKey !== null && (
        <NameWipeLoader
          key={previewLoaderKey}
          name={localName || "HANDSFREE"}
          onComplete={() => setPreviewLoaderKey(null)}
        />
      )}

      <div className="flex-1 overflow-y-auto p-6 bg-background space-y-6 max-w-4xl">
        <div className="flex items-center justify-between border-b border-border pb-4">
          <div>
            <h1 className="text-xl font-light text-foreground flex items-center gap-2">
              <Settings className="w-5 h-5 text-accent" />
              Handsfree OS Settings
            </h1>
            <p className="text-xs text-muted-foreground font-mono mt-1 uppercase tracking-wider">
              Configure business identity, AI agent security tokens, dark graphite UI theme, and application preferences.
            </p>
          </div>

          <button
            onClick={handleSave}
            className="btn-primary"
          >
            {saved ? <Check className="w-4 h-4 text-background" /> : <Save className="w-4 h-4 text-background" />}
            <span className="btn-label">{saved ? "Saved Settings" : "Save Changes"}</span>
          </button>
        </div>

        <div className="space-y-6 font-sans text-xs">
          {/* Business Identity & Loader Animation */}
          <div className="bg-[color-mix(in_srgb,var(--background)_85%,transparent)] border border-border p-5 space-y-4 backdrop-blur-md">
            <h3 className="font-medium text-sm text-foreground flex items-center gap-2">
              <Type className="w-4 h-4 text-accent" />
              Business Identity & Loader Animation
            </h3>

            <div className="space-y-3">
              <div>
                <label className="text-[10px] font-mono text-muted-foreground uppercase tracking-wider">Displayed Business Name (Oversized Loading Typography)</label>
                <div className="flex gap-3 mt-1.5">
                  <input
                    type="text"
                    value={localName}
                    onChange={(e) => handleNameChange(e.target.value)}
                    placeholder="HANDSFREE"
                    className="flex-1 bg-background border border-border p-2.5 text-foreground font-mono text-xs focus:outline-none focus:border-accent"
                  />
                  <button
                    onClick={() => setPreviewLoaderKey(Date.now())}
                    className="px-4 py-2 bg-muted hover:bg-accent hover:text-background border border-border font-mono text-xs text-accent uppercase tracking-wider transition-colors flex items-center gap-1.5"
                  >
                    <Sparkles className="w-3.5 h-3.5" />
                    Preview Loader
                  </button>
                </div>
                <p className="text-[11px] text-muted-foreground mt-1.5 font-mono">
                  This business name is displayed during full-screen letter reveal loading animations across the OS.
                </p>
              </div>
            </div>
          </div>

          {/* General Section */}
          <div className="bg-[color-mix(in_srgb,var(--background)_85%,transparent)] border border-border p-5 space-y-4 backdrop-blur-md">
            <h3 className="font-medium text-sm text-foreground flex items-center gap-2">
              <Sliders className="w-4 h-4 text-accent" />
              General Preferences
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="text-[10px] font-mono text-muted-foreground uppercase tracking-wider">Dark Graphite Aesthetic</label>
                <select
                  value={themeTheme}
                  onChange={(e) => setThemeTheme(e.target.value)}
                  className="w-full bg-background border border-border p-2 text-foreground font-mono focus:outline-none focus:border-accent mt-1"
                >
                  <option>Dark Graphite (Linear/Raycast)</option>
                  <option>Midnight Indigo Accent</option>
                  <option>OLED Pure Black</option>
                </select>
              </div>

              <div>
                <label className="text-[10px] font-mono text-muted-foreground uppercase tracking-wider">Engram Vector Endpoint</label>
                <input
                  type="text"
                  value={vectorDbUrl}
                  onChange={(e) => setVectorDbUrl(e.target.value)}
                  className="w-full bg-background border border-border p-2 text-foreground font-mono focus:outline-none focus:border-accent mt-1"
                />
              </div>
            </div>
          </div>

          {/* Keyboard Shortcuts */}
          <div className="bg-[color-mix(in_srgb,var(--background)_85%,transparent)] border border-border p-5 space-y-4 backdrop-blur-md">
            <h3 className="font-medium text-sm text-foreground flex items-center gap-2">
              <Command className="w-4 h-4 text-accent" />
              Keyboard Keybindings
            </h3>

            <div className="grid grid-cols-2 gap-3 font-mono text-[11px]">
              <div className="flex justify-between items-center bg-background p-2.5 border border-border">
                <span className="text-muted-foreground">Raycast Command Palette</span>
                <span className="bg-accent/10 text-accent px-2 py-0.5 border border-accent/30 uppercase tracking-wider">Cmd + K</span>
              </div>
              <div className="flex justify-between items-center bg-background p-2.5 border border-border">
                <span className="text-muted-foreground">Go to Canvas</span>
                <span className="bg-accent/10 text-accent px-2 py-0.5 border border-accent/30 uppercase tracking-wider">G then C</span>
              </div>
              <div className="flex justify-between items-center bg-background p-2.5 border border-border">
                <span className="text-muted-foreground">Trigger Agent Run</span>
                <span className="bg-accent/10 text-accent px-2 py-0.5 border border-accent/30 uppercase tracking-wider">Cmd + Enter</span>
              </div>
              <div className="flex justify-between items-center bg-background p-2.5 border border-border">
                <span className="text-muted-foreground">Toggle Left Sidebar</span>
                <span className="bg-accent/10 text-accent px-2 py-0.5 border border-accent/30 uppercase tracking-wider">Cmd + \</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </OSShell>
  );
}
