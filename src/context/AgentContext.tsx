/* eslint-disable react-refresh/only-export-components */
import React, { createContext, useContext, useState, useEffect } from "react";

export type AgentProvider = "OpenAI" | "Claude" | "NVIDIA Nemotron" | "n8n" | "Custom Endpoint";

export interface ExecutionLog {
  id: string;
  timestamp: string;
  task: string;
  response: string;
  error?: string;
  latencyMs: number;
  status: "success" | "error";
}

export interface AgentConfig {
  id: string;
  name: string;
  role: string;
  provider: AgentProvider;
  model: string;
  endpoint: string;
  hasCredentials?: boolean;
  status: "Connected" | "Offline" | "Testing" | "Error" | "Unconfigured";
  description: string;
  systemPrompt: string;
  contextLength: string;
  totalExecutions: number;
  avgLatency: string;
  lastTested?: string;
  lastError?: string | null;
  executionHistory: ExecutionLog[];
  x: number;
  y: number;
}

interface AgentContextType {
  businessName: string;
  setBusinessName: (name: string) => void;
  agents: AgentConfig[];
  addAgent: (agent: Omit<AgentConfig, "id" | "totalExecutions" | "avgLatency" | "executionHistory" | "status" | "x" | "y">, credentials?: string) => void;
  updateAgent: (id: string, data: Partial<AgentConfig>, credentials?: string) => void;
  removeAgent: (id: string) => void;
  testAgentConnection: (id: string, transientKey?: string) => Promise<{ ok: boolean; statusText: string; latencyMs: number }>;
  executeAgentTask: (id: string, taskPrompt: string, transientKey?: string) => Promise<{ ok: boolean; response: string; error?: string }>;
  updateAgentPosition: (id: string, x: number, y: number) => void;
}

const initialAgents: AgentConfig[] = [
  {
    id: "rupert",
    name: "Rupert",
    role: "Lead Architect & Code Agent",
    provider: "Claude",
    model: "claude-3-7-sonnet-20250219",
    endpoint: "https://api.anthropic.com/v1/messages",
    hasCredentials: false,
    status: "Unconfigured",
    description: "Generates code patches, runs full-stack architecture validation, and handles GitHub PR automated reviews.",
    systemPrompt: "You are Rupert, a senior AI architect. Maintain strict TypeScript types, idiomatic modular patterns, and zero regressions.",
    contextLength: "200k tokens",
    totalExecutions: 1420,
    avgLatency: "180ms",
    lastTested: "Not tested",
    lastError: null,
    executionHistory: [
      {
        id: "log-1",
        timestamp: new Date(Date.now() - 100000).toLocaleTimeString(),
        task: "Validate abstract syntax trees for modular pipeline",
        response: "Syntax trees validated successfully with zero errors.",
        latencyMs: 182,
        status: "success"
      }
    ],
    x: 100,
    y: 120
  },
  {
    id: "revora",
    name: "Revora",
    role: "Market & Web Intelligence Agent",
    provider: "OpenAI",
    model: "gpt-4o",
    endpoint: "https://api.openai.com/v1/chat/completions",
    hasCredentials: false,
    status: "Unconfigured",
    description: "Crawls documentation websites, extracts tech stack signals, and vectorizes research into Engram memory.",
    systemPrompt: "You are Revora. Gather empirical facts, structure web data into JSON schemas, and rank similarity scores.",
    contextLength: "128k tokens",
    totalExecutions: 890,
    avgLatency: "240ms",
    lastTested: "Not tested",
    lastError: null,
    executionHistory: [
      {
        id: "log-2",
        timestamp: new Date(Date.now() - 300000).toLocaleTimeString(),
        task: "Vectorize competitors docs into Engram memory",
        response: "Indexed 42 documentation endpoints with 768d vector embeddings.",
        latencyMs: 238,
        status: "success"
      }
    ],
    x: 100,
    y: 380
  },
  {
    id: "nemotron-node",
    name: "Nemotron Synthesizer",
    role: "High-Throughput Reasoning Engine",
    provider: "NVIDIA Nemotron",
    model: "nvidia/llama-3.1-nemotron-70b-instruct",
    endpoint: "https://integrate.api.nvidia.com/v1/chat/completions",
    hasCredentials: false,
    status: "Unconfigured",
    description: "Specialized GPU-accelerated inference engine for ultra-low latency complex logic synthesis.",
    systemPrompt: "You are Nemotron. Perform high-throughput parallel reasoning across agent tool calls.",
    contextLength: "128k tokens",
    totalExecutions: 412,
    avgLatency: "95ms",
    lastTested: "Not tested",
    lastError: null,
    executionHistory: [],
    x: 480,
    y: 120
  },
  {
    id: "n8n-runner",
    name: "n8n Workflow Agent",
    role: "Automation Webhook Trigger",
    provider: "n8n",
    model: "n8n Webhook Runner v1.4",
    endpoint: "https://n8n.internal.handsfree.ai/webhook/agent-trigger",
    hasCredentials: false,
    status: "Unconfigured",
    description: "Bridges canvas agent state with external n8n node automation workflows and Slack integrations.",
    systemPrompt: "Format incoming event payloads for n8n execution graph.",
    contextLength: "64k tokens",
    totalExecutions: 1940,
    avgLatency: "45ms",
    lastTested: "Not tested",
    lastError: null,
    executionHistory: [],
    x: 480,
    y: 420
  }
];

const secureCredentialVault: Record<string, string> = {};

const AgentContext = createContext<AgentContextType | undefined>(undefined);

export const AgentProviderComponent: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [businessName, setBusinessNameState] = useState<string>(() => {
    if (typeof window !== "undefined") {
      return localStorage.getItem("handsfree_business_name") || "HANDSFREE";
    }
    return "HANDSFREE";
  });

  const [agents, setAgents] = useState<AgentConfig[]>(() => {
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem("handsfree_agents_config");
      if (saved) {
        try {
          const parsed = JSON.parse(saved);
          return parsed.map((ag: AgentConfig) => ({
            ...ag,
            hasCredentials: Boolean(secureCredentialVault[ag.id])
          }));
        } catch {
          // fallback
        }
      }
    }
    return initialAgents;
  });

  useEffect(() => {
    if (typeof window !== "undefined") {
      const sanitized = agents.map(({ ...rest }) => ({
        ...rest,
        hasCredentials: Boolean(secureCredentialVault[rest.id])
      }));
      localStorage.setItem("handsfree_agents_config", JSON.stringify(sanitized));
    }
  }, [agents]);

  const setBusinessName = (name: string) => {
    setBusinessNameState(name);
    if (typeof window !== "undefined") {
      localStorage.setItem("handsfree_business_name", name);
    }
  };

  const addAgent = (
    newAgentData: Omit<AgentConfig, "id" | "totalExecutions" | "avgLatency" | "executionHistory" | "status" | "x" | "y">,
    credentials?: string
  ) => {
    const id = `agent-${Date.now()}`;
    if (credentials) {
      secureCredentialVault[id] = credentials;
    }
    const newAgent: AgentConfig = {
      ...newAgentData,
      id,
      totalExecutions: 0,
      avgLatency: "0ms",
      status: credentials || newAgentData.endpoint ? "Offline" : "Unconfigured",
      hasCredentials: Boolean(credentials),
      executionHistory: [],
      x: 200 + Math.random() * 200,
      y: 150 + Math.random() * 200
    };
    setAgents((prev) => [...prev, newAgent]);
  };

  const updateAgent = (id: string, data: Partial<AgentConfig>, credentials?: string) => {
    if (credentials !== undefined) {
      if (credentials) {
        secureCredentialVault[id] = credentials;
      } else {
        delete secureCredentialVault[id];
      }
    }
    setAgents((prev) =>
      prev.map((ag) => {
        if (ag.id === id) {
          return {
            ...ag,
            ...data,
            hasCredentials: Boolean(secureCredentialVault[id])
          };
        }
        return ag;
      })
    );
  };

  const removeAgent = (id: string) => {
    delete secureCredentialVault[id];
    setAgents((prev) => prev.filter((ag) => ag.id !== id));
  };

  const updateAgentPosition = (id: string, x: number, y: number) => {
    setAgents((prev) =>
      prev.map((ag) => (ag.id === id ? { ...ag, x, y } : ag))
    );
  };

  const testAgentConnection = async (id: string, transientKey?: string) => {
    const agent = agents.find((a) => a.id === id);
    if (!agent) return { ok: false, statusText: "Agent not found", latencyMs: 0 };

    const key = transientKey || secureCredentialVault[id] || "";
    const startTime = performance.now();

    setAgents((prev) =>
      prev.map((a) => (a.id === id ? { ...a, status: "Testing", lastError: null } : a))
    );

    try {
      if (!agent.endpoint || agent.endpoint.trim() === "") {
        throw new Error("No API endpoint specified for agent connection.");
      }

      const headers: Record<string, string> = {
        "Content-Type": "application/json"
      };

      if (key) {
        if (agent.provider === "Claude") {
          headers["x-api-key"] = key;
          headers["anthropic-version"] = "2023-06-01";
        } else {
          headers["Authorization"] = `Bearer ${key}`;
        }
      }

      const response = await fetch(agent.endpoint, {
        method: "HEAD",
        headers
      }).catch(async () => {
        return await fetch(agent.endpoint, {
          method: "GET",
          headers
        });
      });

      const endTime = performance.now();
      const latencyMs = Math.round(endTime - startTime);

      if (response.ok || response.status === 200 || response.status === 204) {
        setAgents((prev) =>
          prev.map((a) =>
            a.id === id
              ? {
                  ...a,
                  status: "Connected",
                  avgLatency: `${latencyMs}ms`,
                  lastTested: new Date().toLocaleTimeString(),
                  lastError: null
                }
              : a
          )
        );
        return { ok: true, statusText: `Connected (${response.status})`, latencyMs };
      } else {
        const errorText = `HTTP ${response.status}: ${response.statusText || "Connection Refused"}`;
        setAgents((prev) =>
          prev.map((a) =>
            a.id === id
              ? {
                  ...a,
                  status: "Error",
                  lastTested: new Date().toLocaleTimeString(),
                  lastError: errorText
                }
              : a
          )
        );
        return { ok: false, statusText: errorText, latencyMs };
      }
    } catch (err: unknown) {
      const endTime = performance.now();
      const latencyMs = Math.round(endTime - startTime);
      const errMsg = err instanceof Error ? err.message : String(err);
      const formattedError = `Connection Failed: ${errMsg} (Check backend URL / CORS / endpoint state)`;

      setAgents((prev) =>
        prev.map((a) =>
          a.id === id
            ? {
                ...a,
                status: "Offline",
                lastTested: new Date().toLocaleTimeString(),
                lastError: formattedError
              }
            : a
        )
      );
      return { ok: false, statusText: formattedError, latencyMs };
    }
  };

  const executeAgentTask = async (id: string, taskPrompt: string, transientKey?: string) => {
    const agent = agents.find((a) => a.id === id);
    if (!agent) return { ok: false, response: "", error: "Agent not found" };

    const key = transientKey || secureCredentialVault[id] || "";
    const startTime = performance.now();
    const timestamp = new Date().toLocaleTimeString();

    try {
      if (!agent.endpoint) {
        throw new Error("No API endpoint configured. Please enter an endpoint URL.");
      }

      const headers: Record<string, string> = {
        "Content-Type": "application/json"
      };

      if (key) {
        if (agent.provider === "Claude") {
          headers["x-api-key"] = key;
          headers["anthropic-version"] = "2023-06-01";
        } else {
          headers["Authorization"] = `Bearer ${key}`;
        }
      }

      let body: unknown = {};
      if (agent.provider === "OpenAI" || agent.provider === "NVIDIA Nemotron" || agent.provider === "Custom Endpoint") {
        body = {
          model: agent.model || "gpt-4o",
          messages: [
            { role: "system", content: agent.systemPrompt },
            { role: "user", content: taskPrompt }
          ]
        };
      } else if (agent.provider === "Claude") {
        body = {
          model: agent.model || "claude-3-7-sonnet-20250219",
          max_tokens: 1024,
          system: agent.systemPrompt,
          messages: [{ role: "user", content: taskPrompt }]
        };
      } else if (agent.provider === "n8n") {
        body = {
          task: taskPrompt,
          agent: agent.name,
          systemPrompt: agent.systemPrompt
        };
      }

      const res = await fetch(agent.endpoint, {
        method: "POST",
        headers,
        body: JSON.stringify(body)
      });

      const endTime = performance.now();
      const latencyMs = Math.round(endTime - startTime);

      if (!res.ok) {
        const errBody = await res.text().catch(() => "");
        const errMsg = `HTTP ${res.status}: ${res.statusText} ${errBody ? `- ${errBody.slice(0, 150)}` : ""}`;
        throw new Error(errMsg);
      }

      const resData = await res.json();
      let responseText = "";

      if (resData?.choices?.[0]?.message?.content) {
        responseText = resData.choices[0].message.content;
      } else if (resData?.content?.[0]?.text) {
        responseText = resData.content[0].text;
      } else if (typeof resData === "string") {
        responseText = resData;
      } else {
        responseText = JSON.stringify(resData, null, 2);
      }

      const newLog: ExecutionLog = {
        id: `log-${Date.now()}`,
        timestamp,
        task: taskPrompt,
        response: responseText,
        latencyMs,
        status: "success"
      };

      setAgents((prev) =>
        prev.map((a) => {
          if (a.id === id) {
            const history = [newLog, ...(a.executionHistory || [])];
            return {
              ...a,
              status: "Connected",
              totalExecutions: a.totalExecutions + 1,
              avgLatency: `${latencyMs}ms`,
              executionHistory: history,
              lastError: null
            };
          }
          return a;
        })
      );

      return { ok: true, response: responseText };
    } catch (err: unknown) {
      const endTime = performance.now();
      const latencyMs = Math.round(endTime - startTime);
      const errMsg = err instanceof Error ? err.message : String(err);

      const errorLog: ExecutionLog = {
        id: `log-${Date.now()}`,
        timestamp,
        task: taskPrompt,
        response: "",
        error: errMsg,
        latencyMs,
        status: "error"
      };

      setAgents((prev) =>
        prev.map((a) => {
          if (a.id === id) {
            return {
              ...a,
              status: "Error",
              executionHistory: [errorLog, ...(a.executionHistory || [])],
              lastError: errMsg
            };
          }
          return a;
        })
      );

      return { ok: false, response: "", error: errMsg };
    }
  };

  return (
    <AgentContext.Provider
      value={{
        businessName,
        setBusinessName,
        agents,
        addAgent,
        updateAgent,
        removeAgent,
        testAgentConnection,
        executeAgentTask,
        updateAgentPosition
      }}
    >
      {children}
    </AgentContext.Provider>
  );
};

export const useAgents = () => {
  const context = useContext(AgentContext);
  if (!context) {
    throw new Error("useAgents must be used within an AgentProviderComponent");
  }
  return context;
};
