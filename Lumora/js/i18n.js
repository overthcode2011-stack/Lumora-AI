// Internationalization for Lumora AI.
// Knowledge / system core is always English. UI and response language follow the user's choice.
const STR = {
  es: {
    brand: "Lumora",
    newChat: "Nuevo chat",
    searchPlaceholder: "Buscar chats por nombre",
    guest: "Guest",
    titleNew: "Nuevo chat",
    connecting: "Conectando…",
    thinking: "Pensando",
    investigating: "Investigando",
    readingFile: "Leyendo el archivo",
    readingDocs: "Leyendo la documentación",
    coding: "Codeando",
    writing: "Escribiendo",
    placeholder: "Pregunta, adjunta un archivo o crea algo…",
    think: "Pensar",
    search: "Buscar",
    send: "Enviar",
    stop: "Detener",
    suggestSite: "Crea un sitio web",
    suggestScript: "Escribe un script",
    suggestFile: "Edita un archivo",
    hint: "Lumora puede cometer errores. Verifica la información importante.",
    hero: "¿Qué vamos a crear hoy?",
    settings: "Configuración",
    memory: "Memoria y entrenamiento",
    exportMem: "Exportar memoria (.lua)",
    exportMemDesc: "Lo que Lumora recuerda, para guardarlo en tu repo.",
    exportData: "Exportar datos de entrenamiento",
    exportDataDesc: "Respuestas con «Me gusta», sin datos personales.",
    forget: "Olvidar lo aprendido",
    forgetDesc: "Borra los recuerdos que pidió guardar el usuario.",
    data: "Datos",
    wipe: "Borrar todos los chats",
    wipeDesc: "Solo en este dispositivo. No se puede deshacer.",
    language: "Idioma de la interfaz",
    langEs: "Español",
    langEn: "English",
    langNote: "El conocimiento interno está en inglés. La interfaz y las respuestas siguen este idioma.",
    developer: "Modo desarrollador",
    devLocked: "Bloqueado",
    devUnlocked: "Activo",
    devKey: "Clave de desarrollador",
    devKeyPlaceholder: "Introduce la clave…",
    unlock: "Desbloquear",
    lock: "Bloquear",
    mcp: "MCP (Model Context Protocol)",
    mcpUrl: "URL del servidor MCP",
    mcpConnect: "Conectar",
    mcpDisconnect: "Desconectar",
    mcpStatus: "Estado",
    mcpTools: "Herramientas disponibles",
    mcpNone: "Sin conexión MCP",
    contextBoost: "Contexto ampliado (dev)",
    contextBoostDesc: "Más historial y tokens cuando el modelo lo permite.",
    thinkOn: "Pensar activado: verás el razonamiento (más lento).",
    thinkOff: "Pensar desactivado: respuestas directas y rápidas.",
    webOn: "Buscar activado: Lumora consultará internet y páginas.",
    webOff: "Buscar desactivado.",
    freePlan: "Plan gratuito",
    noModel: "Todavía no hay un modelo listo.",
    chatDeleted: "Este chat se eliminó: Lumora AI no crea vínculos afectivos. Puedes empezar uno nuevo para seguir con tus proyectos.",
    copy: "Copiar",
    copied: "Copiado",
    download: "Descargar",
    preview: "Vista previa",
    reasoned: "Razonamiento",
    thoughtFor: "Pensó durante",
    seconds: "s",
    attachFile: "Adjuntar archivo",
    attachFileDesc: "Texto o código, hasta ~5000 tokens",
    createSite: "Crear un sitio web",
    createSiteDesc: "Lumora arma la página por ti",
    basedOn: "Basados en modelos abiertos Qwen (Apache 2.0)",
    wrongKey: "Clave incorrecta.",
    unlocked: "Modo desarrollador activado.",
    locked: "Modo desarrollador desactivado.",
    mcpConnected: "MCP conectado.",
    mcpFailed: "No se pudo conectar al MCP.",
    mcpDisconnected: "MCP desconectado.",
  },
  en: {
    brand: "Lumora",
    newChat: "New chat",
    searchPlaceholder: "Search chats by name",
    guest: "Guest",
    titleNew: "New chat",
    connecting: "Connecting…",
    thinking: "Thinking",
    investigating: "Researching",
    readingFile: "Reading the file",
    readingDocs: "Reading documentation",
    coding: "Coding",
    writing: "Writing",
    placeholder: "Ask, attach a file, or create something…",
    think: "Think",
    search: "Search",
    send: "Send",
    stop: "Stop",
    suggestSite: "Create a website",
    suggestScript: "Write a script",
    suggestFile: "Edit a file",
    hint: "Lumora can make mistakes. Verify important information.",
    hero: "What are we building today?",
    settings: "Settings",
    memory: "Memory & training",
    exportMem: "Export memory (.lua)",
    exportMemDesc: "What Lumora remembers, ready for your repo.",
    exportData: "Export training data",
    exportDataDesc: "Liked answers only, no personal data.",
    forget: "Forget learned facts",
    forgetDesc: "Clears memories the user asked to keep.",
    data: "Data",
    wipe: "Delete all chats",
    wipeDesc: "On this device only. Cannot be undone.",
    language: "Interface language",
    langEs: "Español",
    langEn: "English",
    langNote: "Internal knowledge is in English. UI and answers follow this language.",
    developer: "Developer mode",
    devLocked: "Locked",
    devUnlocked: "Active",
    devKey: "Developer key",
    devKeyPlaceholder: "Enter key…",
    unlock: "Unlock",
    lock: "Lock",
    mcp: "MCP (Model Context Protocol)",
    mcpUrl: "MCP server URL",
    mcpConnect: "Connect",
    mcpDisconnect: "Disconnect",
    mcpStatus: "Status",
    mcpTools: "Available tools",
    mcpNone: "No MCP connection",
    contextBoost: "Extended context (dev)",
    contextBoostDesc: "More history and tokens when the model allows it.",
    thinkOn: "Think on: you will see reasoning (slower).",
    thinkOff: "Think off: direct and fast answers.",
    webOn: "Search on: Lumora will query the web and pages.",
    webOff: "Search off.",
    freePlan: "Free plan",
    noModel: "No model is ready yet.",
    chatDeleted: "This chat was closed: Lumora AI does not form emotional bonds. Start a new chat to continue your projects.",
    copy: "Copy",
    copied: "Copied",
    download: "Download",
    preview: "Preview",
    reasoned: "Reasoning",
    thoughtFor: "Thought for",
    seconds: "s",
    attachFile: "Attach file",
    attachFileDesc: "Text or code, up to ~5000 tokens",
    createSite: "Create a website",
    createSiteDesc: "Lumora builds the page for you",
    basedOn: "Based on open Qwen models (Apache 2.0)",
    wrongKey: "Incorrect key.",
    unlocked: "Developer mode enabled.",
    locked: "Developer mode disabled.",
    mcpConnected: "MCP connected.",
    mcpFailed: "Could not connect to MCP.",
    mcpDisconnected: "MCP disconnected.",
  }
};

let lang = "es";
try {
  const saved = localStorage.getItem("lumora_lang");
  if (saved === "en" || saved === "es") lang = saved;
} catch {}

export function getLang() { return lang; }
export function setLang(l) {
  if (l !== "es" && l !== "en") return;
  lang = l;
  try { localStorage.setItem("lumora_lang", l); } catch {}
}
export function t(key) {
  return (STR[lang] && STR[lang][key]) || (STR.en[key]) || key;
}
export function applyUI() {
  const set = (id, prop, val) => {
    const el = document.getElementById(id);
    if (!el) return;
    if (prop === "text") el.textContent = val;
    else if (prop === "html") el.innerHTML = val;
    else if (prop === "placeholder") el.placeholder = val;
    else if (prop === "aria") el.setAttribute("aria-label", val);
    else if (prop === "title") el.title = val;
  };
  // Sidebar
  const brand = document.querySelector(".brand");
  if (brand) brand.innerHTML = t("brand") + " <em>AI</em>";
  const newBtn = document.getElementById("new");
  if (newBtn) newBtn.innerHTML = `<svg class="i"><use href="#i-plus"/></svg>${t("newChat")}`;
  set("q", "placeholder", t("searchPlaceholder"));
  // Main
  set("in", "placeholder", t("placeholder"));
  set("tThink", "title", t("think"));
  const thinkLb = document.querySelector("#tThink .lb");
  if (thinkLb) thinkLb.textContent = t("think");
  set("tWeb", "title", t("search"));
  const webLb = document.querySelector("#tWeb .lb");
  if (webLb) webLb.textContent = t("search");
  set("send", "aria", t("send"));
  const hint = document.querySelector(".hint");
  if (hint) hint.textContent = t("hint");
  // Suggest buttons
  document.querySelectorAll("#suggest button").forEach(btn => {
    const a = btn.dataset.a;
    if (a === "site") btn.innerHTML = `<svg class="i"><use href="#i-code"/></svg>${t("suggestSite")}`;
    if (a === "script") btn.innerHTML = `<svg class="i"><use href="#i-edit"/></svg>${t("suggestScript")}`;
    if (a === "file") btn.innerHTML = `<svg class="i"><use href="#i-clip"/></svg>${t("suggestFile")}`;
  });
  // Modal
  set("mt", "text", t("settings"));
  // Dynamic parts are refreshed when modal opens
}
