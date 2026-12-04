// Minimal browser MCP client (HTTP + SSE style endpoints).
// Compatible with MCP servers that expose /tools/list and /tools/call (or SSE transport).
// Full stdio MCP is not possible in pure browser; this targets HTTP/SSE gateways.

let connected = false;
let baseUrl = "";
let tools = [];
let lastError = "";

const timeout = (ms) => AbortSignal.timeout(ms);

export function isConnected() { return connected; }
export function getTools() { return tools.slice(); }
export function getBaseUrl() { return baseUrl; }
export function getLastError() { return lastError; }

export async function connect(url) {
  lastError = "";
  baseUrl = String(url || "").replace(/\/$/, "");
  if (!baseUrl) {
    connected = false;
    tools = [];
    lastError = "Empty URL";
    return false;
  }
  try {
    // Try common MCP HTTP patterns
    let list = null;
    // 1) JSON-RPC style
    try {
      const r = await fetch(baseUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json", "Accept": "application/json" },
        body: JSON.stringify({ jsonrpc: "2.0", id: 1, method: "tools/list", params: {} }),
        signal: timeout(12000)
      });
      if (r.ok) {
        const j = await r.json();
        list = (j.result && j.result.tools) || j.tools || null;
      }
    } catch {}
    // 2) REST /tools
    if (!list) {
      try {
        const r = await fetch(baseUrl + "/tools", { signal: timeout(10000) });
        if (r.ok) {
          const j = await r.json();
          list = j.tools || j || null;
        }
      } catch {}
    }
    // 3) /mcp/tools or /sse
    if (!list) {
      try {
        const r = await fetch(baseUrl + "/mcp/tools", { signal: timeout(10000) });
        if (r.ok) {
          const j = await r.json();
          list = j.tools || j || null;
        }
      } catch {}
    }
    if (!Array.isArray(list)) {
      // Accept empty list as "connected but no tools"
      tools = [];
      connected = true;
      try { localStorage.setItem("lumora_mcp_url", baseUrl); } catch {}
      return true;
    }
    tools = list.map(t => ({
      name: t.name || t.id || "tool",
      description: t.description || "",
      inputSchema: t.inputSchema || t.parameters || {}
    }));
    connected = true;
    try { localStorage.setItem("lumora_mcp_url", baseUrl); } catch {}
    return true;
  } catch (e) {
    lastError = e.message || String(e);
    connected = false;
    tools = [];
    return false;
  }
}

export function disconnect() {
  connected = false;
  tools = [];
  baseUrl = "";
  lastError = "";
  try { localStorage.removeItem("lumora_mcp_url"); } catch {}
}

export async function callTool(name, args = {}) {
  if (!connected || !baseUrl) throw new Error("MCP not connected");
  // JSON-RPC tools/call
  try {
    const r = await fetch(baseUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json", "Accept": "application/json" },
      body: JSON.stringify({
        jsonrpc: "2.0",
        id: Date.now(),
        method: "tools/call",
        params: { name, arguments: args }
      }),
      signal: timeout(30000)
    });
    if (r.ok) {
      const j = await r.json();
      if (j.result) return j.result;
      if (j.content) return j;
    }
  } catch {}
  // REST fallback
  const r2 = await fetch(baseUrl + "/tools/call", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name, arguments: args }),
    signal: timeout(30000)
  });
  if (!r2.ok) throw new Error("MCP call failed: " + r2.status);
  return r2.json();
}

export function toolsSummary() {
  if (!connected) return "";
  if (!tools.length) return "\nMCP: connected to " + baseUrl + " (no tools listed).";
  return "\nMCP TOOLS (you may request the app to call them when useful):\n" +
    tools.map(t => "- " + t.name + (t.description ? ": " + t.description.slice(0, 120) : "")).join("\n");
}

// Auto-restore last URL (does not auto-connect until user/dev enables)
export function savedUrl() {
  try { return localStorage.getItem("lumora_mcp_url") || ""; } catch { return ""; }
}
