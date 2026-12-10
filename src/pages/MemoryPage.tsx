import { useState } from "react";
import OSShell from "@/components/os/OSShell";
import {
  Brain,
  Search,
  Plus
} from "lucide-react";

interface VectorCollection {
  name: string;
  count: number;
  dim: string;
  similarity: string;
  description: string;
}

export default function MemoryPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [collections] = useState<VectorCollection[]>([
    {
      name: "github-pr-context",
      count: 48200,
      dim: "768d",
      similarity: "Cosine (0.94 avg)",
      description: "Code diffs, pull request comments, and AST graph nodes."
    },
    {
      name: "api-documentation-vectors",
      count: 62400,
      dim: "768d",
      similarity: "Cosine (0.96 avg)",
      description: "Scraped API specifications for Anthropic, OpenAI, GitHub, n8n."
    },
    {
      name: "agent-conversation-history",
      count: 31000,
      dim: "768d",
      similarity: "Cosine (0.91 avg)",
      description: "Long-term episodic dialogue history across Rupert, Revora, and user."
    },
    {
      name: "gtm-playbook-knowledge",
      count: 12400,
      dim: "768d",
      similarity: "Cosine (0.95 avg)",
      description: "Strategic benchmarks, target audience profiles, and copy templates."
    }
  ]);

  return (
    <OSShell>
      <div className="flex-1 overflow-y-auto p-6 bg-background space-y-6">
        <div className="flex items-center justify-between border-b border-border pb-4">
          <div>
            <h1 className="text-xl font-light text-foreground flex items-center gap-2">
              <Brain className="w-5 h-5 text-accent" />
              Engram Context Vector Memory
            </h1>
            <p className="text-xs text-muted-foreground font-mono mt-1 uppercase tracking-wider">
              Shared vector database graph storing persistent agent state, document embeddings, and context.
            </p>
          </div>

          <button className="btn-primary">
            <Plus className="w-4 h-4" />
            <span className="btn-label">Add Memory Vector</span>
          </button>
        </div>

        {/* Vector Search query box */}
        <div className="bg-[color-mix(in_srgb,var(--background)_85%,transparent)] border border-border p-4 font-sans space-y-3 backdrop-blur-md">
          <label className="text-xs font-mono text-muted-foreground uppercase tracking-wider">Semantic Context Query Simulator</label>
          <div className="flex items-center space-x-2 bg-background border border-border px-3 py-2">
            <Search className="w-4 h-4 text-accent" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Query memory graph (e.g. 'How does Rupert handle n8n webhook errors?')..."
              className="w-full bg-transparent text-sm text-foreground focus:outline-none placeholder:text-muted-foreground"
            />
            <button className="bg-muted hover:bg-accent hover:text-background text-accent font-mono text-xs px-3 py-1.5 transition-colors uppercase tracking-wider border border-border">
              Query
            </button>
          </div>
        </div>

        {/* Vector Collections Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 font-sans">
          {collections.map((col, idx) => (
            <div key={idx} className="bg-[color-mix(in_srgb,var(--background)_85%,transparent)] border border-border hover:border-accent/40 p-5 space-y-3 transition-all backdrop-blur-md">
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs text-accent font-medium">#{col.name}</span>
                <span className="text-[10px] font-mono bg-accent/10 px-2 py-0.5 text-accent border border-accent/30 uppercase tracking-wider">
                  {col.count.toLocaleString()} vectors
                </span>
              </div>

              <p className="text-xs text-muted-foreground leading-relaxed">{col.description}</p>

              <div className="flex items-center justify-between text-xs font-mono text-muted-foreground pt-3 border-t border-border">
                <span>Dimensions: {col.dim}</span>
                <span className="text-accent">{col.similarity}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </OSShell>
  );
}
