import { useState } from "react";
import OSShell from "@/components/os/OSShell";
import { useAgents, type AgentConfig, type AgentProvider } from "@/context/AgentContext";
import {
  Bot,
  Cpu,
  Plus,
  Zap,
  Sparkles,
  Shield,
  Key,
  Globe,
  Trash2,
  RefreshCw,
  AlertTriangle,
  Send,
  History,
  X,
  Lock,
  Check
} from "lucide-react";

export default function AgentsPage() {
  const {
    agents,
    addAgent,
    updateAgent,
    removeAgent,
    testAgentConnection,
    executeAgentTask
  } = useAgents();

  const [selectedAgentId, setSelectedAgentId] = useState<string>(agents[0]?.id || "");
  const [activeTab, setActiveTab] = useState<"assign" | "logs" | "config">("assign");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingAgent, setEditingAgent] = useState<AgentConfig | null>(null);

  // Modal Form state
  const [formName, setFormName] = useState("");
  const [formRole, setFormRole] = useState("");
  const [formProvider, setFormProvider] = useState<AgentProvider>("OpenAI");
  const [formModel, setFormModel] = useState("gpt-4o");
  const [formEndpoint, setFormEndpoint] = useState("https://api.openai.com/v1/chat/completions");
  const [formCredentials, setFormCredentials] = useState("");
  const [formPrompt, setFormPrompt] = useState("");
  const [formContextLength, setFormContextLength] = useState("128k tokens");
  const [formDescription, setFormDescription] = useState("");

  // Task execution state
  const [taskPrompt, setTaskPrompt] = useState("");
  const [isExecutingTask, setIsExecutingTask] = useState(false);
  const [taskResponse, setTaskResponse] = useState<string | null>(null);
  const [taskError, setTaskError] = useState<string | null>(null);

  // Connection testing state per agent
  const [testingId, setTestingId] = useState<string | null>(null);

  const selectedAgent = agents.find((a) => a.id === selectedAgentId) || agents[0];

  const handleOpenAddModal = () => {
    setEditingAgent(null);
    setFormName("");
    setFormRole("");
    setFormProvider("OpenAI");
    setFormModel("gpt-4o");
    setFormEndpoint("https://api.openai.com/v1/chat/completions");
    setFormCredentials("");
    setFormPrompt("You are an autonomous AI agent operating within the Handsfree OS.");
    setFormContextLength("128k tokens");
    setFormDescription("Autonomous AI agent connected to Handsfree system backend.");
    setIsModalOpen(true);
  };

  const handleOpenEditModal = (agent: AgentConfig) => {
    setEditingAgent(agent);
    setFormName(agent.name);
    setFormRole(agent.role);
    setFormProvider(agent.provider);
    setFormModel(agent.model);
    setFormEndpoint(agent.endpoint);
    setFormCredentials("");
    setFormPrompt(agent.systemPrompt);
    setFormContextLength(agent.contextLength);
    setFormDescription(agent.description);
    setIsModalOpen(true);
  };

  const handleSaveModal = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formName.trim()) return;

    if (editingAgent) {
      updateAgent(
        editingAgent.id,
        {
          name: formName,
          role: formRole,
          provider: formProvider,
          model: formModel,
          endpoint: formEndpoint,
          systemPrompt: formPrompt,
          contextLength: formContextLength,
          description: formDescription
        },
        formCredentials
      );
    } else {
      addAgent(
        {
          name: formName,
          role: formRole,
          provider: formProvider,
          model: formModel,
          endpoint: formEndpoint,
          systemPrompt: formPrompt,
          contextLength: formContextLength,
          description: formDescription
        },
        formCredentials
      );
    }
    setIsModalOpen(false);
  };

  const handleProviderChange = (provider: AgentProvider) => {
    setFormProvider(provider);
    if (provider === "OpenAI") {
      setFormModel("gpt-4o");
      setFormEndpoint("https://api.openai.com/v1/chat/completions");
    } else if (provider === "Claude") {
      setFormModel("claude-3-7-sonnet-20250219");
      setFormEndpoint("https://api.anthropic.com/v1/messages");
    } else if (provider === "NVIDIA Nemotron") {
      setFormModel("nvidia/llama-3.1-nemotron-70b-instruct");
      setFormEndpoint("https://integrate.api.nvidia.com/v1/chat/completions");
    } else if (provider === "n8n") {
      setFormModel("n8n Webhook Runner v1.4");
      setFormEndpoint("https://n8n.internal.handsfree.ai/webhook/agent-trigger");
    } else {
      setFormModel("custom-model-v1");
      setFormEndpoint("https://api.handsfree.ai/v1/custom-agent");
    }
  };

  const handleTestConnection = async (id: string, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    setTestingId(id);
    await testAgentConnection(id);
    setTestingId(null);
  };

  const handleRunTask = async () => {
    if (!selectedAgent || !taskPrompt.trim()) return;
    setIsExecutingTask(true);
    setTaskResponse(null);
    setTaskError(null);

    const result = await executeAgentTask(selectedAgent.id, taskPrompt);

    setIsExecutingTask(false);
    if (result.ok) {
      setTaskResponse(result.response);
    } else {
      setTaskError(result.error || "Failed to execute agent task.");
    }
  };

  return (
    <OSShell>
      <div className="flex-1 overflow-y-auto p-6 lg:p-8 bg-background space-y-8 font-sans">
        {/* Header & Supported Providers */}
        <div className="flex flex-col md:flex-row md:items-center justify-between border-b border-border pb-6 gap-6">
          <div className="space-y-1">
            <p className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-muted-foreground">
              [ AGENT MANAGEMENT ]
            </p>
            <h1 className="font-heading font-light text-[length:var(--text-h2)] text-foreground flex items-center gap-3">
              <Bot className="w-6 h-6 text-accent" />
              AI Agent Integration Center
            </h1>
            <p className="font-mono text-[length:var(--text-small)] text-muted-foreground uppercase tracking-[0.02em] max-w-3xl">
              Connect, test, and orchestrate OpenAI, Claude, NVIDIA Nemotron, n8n, and custom API endpoints.
            </p>
          </div>

          <div className="flex items-center space-x-4">
            <div className="hidden lg:flex items-center space-x-2 font-mono text-[length:var(--text-label)] text-muted-foreground border border-border px-3.5 py-2 bg-[color-mix(in_srgb,var(--background)_85%,transparent)] backdrop-blur-[14px]">
              <span className="text-accent uppercase tracking-wider">APIs:</span>
              <span className="bg-accent/10 text-accent px-2 py-0.5 border border-accent/20">OpenAI</span>
              <span className="bg-accent/10 text-accent px-2 py-0.5 border border-accent/20">Claude</span>
              <span className="bg-accent/10 text-accent px-2 py-0.5 border border-accent/20">Nemotron</span>
              <span className="bg-accent/10 text-accent px-2 py-0.5 border border-accent/20">n8n</span>
            </div>

            <button onClick={handleOpenAddModal} className="btn-primary">
              <Plus className="w-4 h-4 text-background" />
              <span className="btn-label">Connect New Agent</span>
            </button>
          </div>
        </div>

        {/* Agents Grid + Execution Inspector */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left 2 Cols: Connected Agent Cards */}
          <div className="lg:col-span-2 space-y-4">
            {agents.map((agent) => {
              const isSelected = selectedAgent?.id === agent.id;
              const isTesting = testingId === agent.id;

              return (
                <div
                  key={agent.id}
                  onClick={() => {
                    setSelectedAgentId(agent.id);
                    setTaskResponse(null);
                    setTaskError(null);
                  }}
                  className={`kit-card p-6 border transition-all cursor-pointer relative ${
                    isSelected
                      ? "border-accent bg-[color-mix(in_srgb,var(--background)_95%,transparent)] shadow-[0_0_25px_rgba(79,232,149,0.1)]"
                      : "border-border hover:border-accent/40"
                  }`}
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-center space-x-3.5">
                      <div className="p-3 bg-muted/60 text-accent border border-border shrink-0">
                        <Bot className="w-5 h-5" />
                      </div>
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <h3 className="font-heading font-light text-[length:var(--text-h3)] text-foreground">
                            {agent.name}
                          </h3>
                          <span
                            className={`font-mono text-[length:var(--text-label)] px-2.5 py-0.5 uppercase tracking-[var(--label-tracking)] border ${
                              agent.status === "Connected"
                                ? "bg-accent/10 text-accent border-accent/30"
                                : agent.status === "Testing"
                                ? "bg-amber-950/60 text-amber-300 border-amber-700/50 animate-pulse"
                                : agent.status === "Error" || agent.status === "Offline"
                                ? "bg-red-950/60 text-red-400 border-red-800/50"
                                : "bg-muted text-muted-foreground border-border"
                            }`}
                          >
                            {agent.status}
                          </span>

                          <span className="font-mono text-[length:var(--text-label)] px-2.5 py-0.5 bg-muted text-foreground border border-border uppercase tracking-[var(--label-tracking)]">
                            {agent.provider}
                          </span>
                        </div>
                        <p className="font-mono text-[length:var(--text-label)] text-muted-foreground mt-1 uppercase tracking-[var(--label-tracking)]">
                          {agent.role}
                        </p>
                      </div>
                    </div>

                    {/* Action buttons */}
                    <div className="flex items-center space-x-2 shrink-0">
                      <button
                        onClick={(e) => handleTestConnection(agent.id, e)}
                        disabled={isTesting}
                        className={`flex items-center space-x-1.5 px-3 py-1.5 font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] transition-colors border ${
                          isTesting
                            ? "bg-amber-950/60 text-amber-300 border-amber-700/50 animate-pulse"
                            : "bg-muted hover:bg-accent hover:text-background text-accent border-border"
                        }`}
                        title="Test Connection with API Endpoint"
                      >
                        <RefreshCw className={`w-3.5 h-3.5 ${isTesting ? "animate-spin" : ""}`} />
                        <span>{isTesting ? "Testing..." : "Test Status"}</span>
                      </button>

                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          handleOpenEditModal(agent);
                        }}
                        className="p-1.5 bg-muted hover:bg-border text-muted-foreground hover:text-foreground border border-border transition-colors"
                        title="Configure API Endpoint & Keys"
                      >
                        <Key className="w-4 h-4" />
                      </button>

                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          removeAgent(agent.id);
                        }}
                        className="p-1.5 bg-muted hover:bg-red-950/50 text-muted-foreground hover:text-red-400 border border-border transition-colors"
                        title="Remove Agent"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  <p className="text-[length:var(--text-body)] text-muted-foreground mt-4 leading-relaxed font-sans">
                    {agent.description}
                  </p>

                  {/* Endpoint & Last Error Notice */}
                  <div className="mt-4 bg-muted/30 p-3 border border-border font-mono text-[length:var(--text-small)] space-y-1.5">
                    <div className="flex items-center justify-between text-muted-foreground gap-4">
                      <span className="flex items-center gap-2 truncate">
                        <Globe className="w-3.5 h-3.5 text-accent shrink-0" />
                        <span className="truncate">{agent.endpoint}</span>
                      </span>
                      <span className="shrink-0 text-accent font-medium">{agent.model}</span>
                    </div>

                    {agent.lastError && (
                      <div className="flex items-start gap-2 text-red-400 pt-2 border-t border-border text-[length:var(--text-label)]">
                        <AlertTriangle className="w-3.5 h-3.5 shrink-0 mt-0.5" />
                        <span className="leading-tight">{agent.lastError}</span>
                      </div>
                    )}
                  </div>

                  {/* Metadata Footer */}
                  <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[length:var(--text-label)] text-muted-foreground mt-4 pt-4 border-t border-border">
                    <span className="flex items-center gap-1.5 text-accent">
                      <Cpu className="w-3.5 h-3.5" />
                      Context: {agent.contextLength}
                    </span>
                    <span>Executions: {agent.totalExecutions}</span>
                    <span>Avg Latency: {agent.avgLatency}</span>
                    <span>Last Tested: {agent.lastTested || "Never"}</span>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Right Col: Selected Agent Integration Inspector & Task Console */}
          {selectedAgent && (
            <div className="kit-card p-6 border border-border space-y-6 flex flex-col">
              <div className="flex items-center justify-between border-b border-border pb-4">
                <div className="flex items-center space-x-2.5">
                  <Sparkles className="w-4 h-4 text-accent" />
                  <h3 className="font-heading font-light text-[length:var(--text-h3)] text-foreground">
                    {selectedAgent.name}
                  </h3>
                </div>
                <span className="font-mono text-[length:var(--text-label)] text-accent border border-accent/30 bg-accent/10 px-2 py-0.5 uppercase tracking-[var(--label-tracking)]">
                  {selectedAgent.provider}
                </span>
              </div>

              {/* Tabs */}
              <div className="flex border-b border-border font-mono text-[length:var(--text-label)]">
                <button
                  onClick={() => setActiveTab("assign")}
                  className={`flex-1 py-2.5 text-center uppercase tracking-[var(--label-tracking)] border-b-2 transition-colors ${
                    activeTab === "assign"
                      ? "border-accent text-accent font-medium bg-accent/5"
                      : "border-transparent text-muted-foreground hover:text-foreground"
                  }`}
                >
                  <Send className="w-3.5 h-3.5 inline mr-1.5" />
                  Assign Task
                </button>
                <button
                  onClick={() => setActiveTab("logs")}
                  className={`flex-1 py-2.5 text-center uppercase tracking-[var(--label-tracking)] border-b-2 transition-colors ${
                    activeTab === "logs"
                      ? "border-accent text-accent font-medium bg-accent/5"
                      : "border-transparent text-muted-foreground hover:text-foreground"
                  }`}
                >
                  <History className="w-3.5 h-3.5 inline mr-1.5" />
                  Logs ({selectedAgent.executionHistory?.length || 0})
                </button>
                <button
                  onClick={() => setActiveTab("config")}
                  className={`flex-1 py-2.5 text-center uppercase tracking-[var(--label-tracking)] border-b-2 transition-colors ${
                    activeTab === "config"
                      ? "border-accent text-accent font-medium bg-accent/5"
                      : "border-transparent text-muted-foreground hover:text-foreground"
                  }`}
                >
                  <Key className="w-3.5 h-3.5 inline mr-1.5" />
                  Endpoint
                </button>
              </div>

              {/* TAB 1: Assign Task & Live Response */}
              {activeTab === "assign" && (
                <div className="space-y-4 flex-1 flex flex-col">
                  <div>
                    <label className="font-mono text-[length:var(--text-label)] text-muted-foreground uppercase tracking-[var(--label-tracking)] block mb-1.5">
                      System Prompt & Instructions
                    </label>
                    <div className="bg-background border border-border p-3 font-mono text-[length:var(--text-small)] text-accent leading-relaxed max-h-28 overflow-y-auto">
                      {selectedAgent.systemPrompt}
                    </div>
                  </div>

                  <div className="flex-1 flex flex-col space-y-2">
                    <label className="font-mono text-[length:var(--text-label)] text-muted-foreground uppercase tracking-[var(--label-tracking)]">
                      Assign Prompt Task to {selectedAgent.name}
                    </label>
                    <textarea
                      value={taskPrompt}
                      onChange={(e) => setTaskPrompt(e.target.value)}
                      placeholder={`e.g. Execute ${selectedAgent.provider} agent task for module verification...`}
                      className="w-full bg-background border border-border p-3 text-foreground font-mono text-[length:var(--text-small)] focus:outline-none focus:border-accent min-h-[100px] resize-none"
                    />

                    <button
                      onClick={handleRunTask}
                      disabled={isExecutingTask || !taskPrompt.trim()}
                      className={`btn-primary w-full ${isExecutingTask ? "opacity-75 cursor-not-allowed" : ""}`}
                    >
                      {isExecutingTask ? (
                        <>
                          <RefreshCw className="w-4 h-4 text-background animate-spin" />
                          <span className="btn-label">Dispatching Request...</span>
                        </>
                      ) : (
                        <>
                          <Zap className="w-4 h-4 text-background fill-current" />
                          <span className="btn-label">Dispatch Task to Agent</span>
                        </>
                      )}
                    </button>
                  </div>

                  {/* Task Result / Response Output */}
                  {taskResponse && (
                    <div className="bg-background border border-accent p-3.5 space-y-2 font-mono text-[length:var(--text-small)]">
                      <div className="flex items-center justify-between text-accent border-b border-border pb-1.5 text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)]">
                        <span className="flex items-center gap-1.5">
                          <Check className="w-3.5 h-3.5 text-accent" /> Task Response Received
                        </span>
                        <span>{selectedAgent.avgLatency}</span>
                      </div>
                      <div className="text-foreground whitespace-pre-wrap max-h-48 overflow-y-auto leading-relaxed">
                        {taskResponse}
                      </div>
                    </div>
                  )}

                  {taskError && (
                    <div className="bg-red-950/40 border border-red-800 p-3.5 space-y-1.5 font-mono text-[length:var(--text-small)]">
                      <div className="flex items-center gap-1.5 text-red-400 font-medium text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)]">
                        <AlertTriangle className="w-3.5 h-3.5 shrink-0" /> Execution Error
                      </div>
                      <p className="text-red-300 leading-tight">{taskError}</p>
                    </div>
                  )}
                </div>
              )}

              {/* TAB 2: Execution History & Errors */}
              {activeTab === "logs" && (
                <div className="space-y-3 font-mono text-[length:var(--text-small)] flex-1 overflow-y-auto max-h-[440px] pr-1">
                  {selectedAgent.executionHistory && selectedAgent.executionHistory.length > 0 ? (
                    selectedAgent.executionHistory.map((log) => (
                      <div
                        key={log.id}
                        className={`p-3.5 border space-y-2 bg-background ${
                          log.status === "success" ? "border-border" : "border-red-900"
                        }`}
                      >
                        <div className="flex items-center justify-between text-[length:var(--text-label)] text-muted-foreground border-b border-border pb-1.5">
                          <span>{log.timestamp}</span>
                          <span
                            className={
                              log.status === "success" ? "text-accent" : "text-red-400 font-medium"
                            }
                          >
                            {log.latencyMs}ms | {log.status.toUpperCase()}
                          </span>
                        </div>
                        <div>
                          <span className="text-[length:var(--text-label)] text-muted-foreground uppercase tracking-[var(--label-tracking)] block mb-0.5">Task:</span>
                          <p className="text-foreground">{log.task}</p>
                        </div>
                        {log.response && (
                          <div>
                            <span className="text-[length:var(--text-label)] text-accent uppercase tracking-[var(--label-tracking)] block mb-0.5">Output:</span>
                            <pre className="text-muted-foreground whitespace-pre-wrap max-h-28 overflow-y-auto">
                              {log.response}
                            </pre>
                          </div>
                        )}
                        {log.error && (
                          <div className="text-red-400">
                            <span className="font-medium block uppercase tracking-[var(--label-tracking)] text-[length:var(--text-label)]">Error Details:</span>
                            <p>{log.error}</p>
                          </div>
                        )}
                      </div>
                    ))
                  ) : (
                    <div className="text-center py-12 text-muted-foreground font-mono text-[length:var(--text-small)] uppercase tracking-wider">
                      No execution logs recorded yet for {selectedAgent.name}.
                    </div>
                  )}
                </div>
              )}

              {/* TAB 3: Credentials & Endpoint Config */}
              {activeTab === "config" && (
                <div className="space-y-4 font-mono text-[length:var(--text-small)]">
                  <div>
                    <label className="text-[length:var(--text-label)] text-muted-foreground uppercase tracking-[var(--label-tracking)] block mb-1">Provider & Model</label>
                    <div className="bg-background border border-border p-3 text-foreground flex justify-between items-center">
                      <span>{selectedAgent.provider}</span>
                      <span className="text-accent">{selectedAgent.model}</span>
                    </div>
                  </div>

                  <div>
                    <label className="text-[length:var(--text-label)] text-muted-foreground uppercase tracking-[var(--label-tracking)] block mb-1">API Endpoint URL</label>
                    <div className="bg-background border border-border p-3 text-accent break-all">
                      {selectedAgent.endpoint}
                    </div>
                  </div>

                  <div>
                    <label className="text-[length:var(--text-label)] text-muted-foreground uppercase tracking-[var(--label-tracking)] block mb-1">Secure API Credentials Status</label>
                    <div className="bg-background border border-border p-3 flex items-center justify-between">
                      <span className="flex items-center gap-2 text-muted-foreground">
                        <Lock className="w-3.5 h-3.5 text-accent" />
                        {selectedAgent.hasCredentials ? "Encrypted API Token Set" : "No Credentials Configured"}
                      </span>
                      <span className="text-[length:var(--text-label)] bg-accent/10 text-accent px-2 py-0.5 border border-accent/30 uppercase tracking-[var(--label-tracking)]">
                        Server-Only
                      </span>
                    </div>
                    <p className="text-[length:var(--text-label)] text-muted-foreground mt-1.5 leading-normal">
                      Credentials are sent securely directly to API target endpoints. Never persisted in browser local storage.
                    </p>
                  </div>

                  <button
                    onClick={() => handleOpenEditModal(selectedAgent)}
                    className="btn-secondary w-full"
                  >
                    <span className="btn-label">Edit Agent Configuration & Credentials</span>
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Modal: Add or Edit Agent */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4">
          <div className="kit-card bg-background border border-border w-full max-w-xl p-6 lg:p-8 space-y-6 shadow-2xl relative font-sans">
            <div className="flex items-center justify-between border-b border-border pb-4">
              <h2 className="font-heading font-light text-[length:var(--text-h3)] text-foreground flex items-center gap-2.5">
                <Bot className="w-5 h-5 text-accent" />
                {editingAgent ? `Configure ${editingAgent.name}` : "Connect New AI Agent"}
              </h2>
              <button
                onClick={() => setIsModalOpen(false)}
                className="p-1.5 text-muted-foreground hover:text-foreground transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveModal} className="space-y-4 text-[length:var(--text-small)] font-sans">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="font-mono text-[length:var(--text-label)] text-muted-foreground uppercase tracking-[var(--label-tracking)] block mb-1">
                    Agent Name
                  </label>
                  <input
                    type="text"
                    required
                    value={formName}
                    onChange={(e) => setFormName(e.target.value)}
                    placeholder="e.g. Rupert Prime"
                    className="w-full bg-background border border-border p-3 text-foreground font-mono focus:outline-none focus:border-accent"
                  />
                </div>

                <div>
                  <label className="font-mono text-[length:var(--text-label)] text-muted-foreground uppercase tracking-[var(--label-tracking)] block mb-1">
                    Role & Specialty
                  </label>
                  <input
                    type="text"
                    required
                    value={formRole}
                    onChange={(e) => setFormRole(e.target.value)}
                    placeholder="e.g. Software Architect"
                    className="w-full bg-background border border-border p-3 text-foreground font-mono focus:outline-none focus:border-accent"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="font-mono text-[length:var(--text-label)] text-muted-foreground uppercase tracking-[var(--label-tracking)] block mb-1">
                    Provider
                  </label>
                  <select
                    value={formProvider}
                    onChange={(e) => handleProviderChange(e.target.value as AgentProvider)}
                    className="w-full bg-background border border-border p-3 text-foreground font-mono focus:outline-none focus:border-accent"
                  >
                    <option value="OpenAI">OpenAI</option>
                    <option value="Claude">Claude (Anthropic)</option>
                    <option value="NVIDIA Nemotron">NVIDIA Nemotron</option>
                    <option value="n8n">n8n Workflow Engine</option>
                    <option value="Custom Endpoint">Custom Endpoint</option>
                  </select>
                </div>

                <div>
                  <label className="font-mono text-[length:var(--text-label)] text-muted-foreground uppercase tracking-[var(--label-tracking)] block mb-1">
                    Model Identifier
                  </label>
                  <input
                    type="text"
                    value={formModel}
                    onChange={(e) => setFormModel(e.target.value)}
                    placeholder="e.g. gpt-4o / claude-3-7-sonnet"
                    className="w-full bg-background border border-border p-3 text-foreground font-mono focus:outline-none focus:border-accent"
                  />
                </div>
              </div>

              <div>
                <label className="font-mono text-[length:var(--text-label)] text-muted-foreground uppercase tracking-[var(--label-tracking)] block mb-1">
                  API Endpoint URL
                </label>
                <input
                  type="text"
                  required
                  value={formEndpoint}
                  onChange={(e) => setFormEndpoint(e.target.value)}
                  placeholder="https://api.openai.com/v1/chat/completions"
                  className="w-full bg-background border border-border p-3 text-foreground font-mono focus:outline-none focus:border-accent"
                />
              </div>

              <div>
                <label className="font-mono text-[length:var(--text-label)] text-muted-foreground uppercase tracking-[var(--label-tracking)] flex items-center justify-between mb-1">
                  <span>API Key / Security Credentials</span>
                  <span className="text-[length:var(--text-label)] text-accent flex items-center gap-1">
                    <Shield className="w-3.5 h-3.5" /> Encrypted Transport
                  </span>
                </label>
                <input
                  type="password"
                  value={formCredentials}
                  onChange={(e) => setFormCredentials(e.target.value)}
                  placeholder={editingAgent?.hasCredentials ? "•••••••••••• (Leave blank to keep existing)" : "Enter API key or Bearer token..."}
                  className="w-full bg-background border border-border p-3 text-foreground font-mono focus:outline-none focus:border-accent"
                />
                <p className="font-mono text-[length:var(--text-label)] text-muted-foreground mt-1">
                  Credentials are passed directly in server request headers. Never stored in browser storage.
                </p>
              </div>

              <div>
                <label className="font-mono text-[length:var(--text-label)] text-muted-foreground uppercase tracking-[var(--label-tracking)] block mb-1">
                  System Prompt Instructions
                </label>
                <textarea
                  value={formPrompt}
                  onChange={(e) => setFormPrompt(e.target.value)}
                  className="w-full bg-background border border-border p-3 text-foreground font-mono text-[length:var(--text-small)] focus:outline-none focus:border-accent h-24 resize-none"
                />
              </div>

              <div className="flex justify-end items-center gap-3 pt-4 border-t border-border">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="btn-secondary"
                >
                  <span className="btn-label">Cancel</span>
                </button>
                <button type="submit" className="btn-primary">
                  <span className="btn-label">{editingAgent ? "Update Configuration" : "Deploy Agent"}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </OSShell>
  );
}
