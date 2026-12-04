import {parseLua} from "./lua.js";
import {getLang} from "./i18n.js";
let R;
export async function loadRules(){R=parseLua(await (await fetch("lua/rules.lua")).text());return R;}
export const rules=()=>R;
// Short prompt: essentials live in lua/rules.lua (core). Less text = faster, clearer answers.
// Knowledge is English; response language follows UI language.
export function systemPrompt(facts,extra="",model="",opts={}){
  const lang = getLang();
  const langLine = lang === "en"
    ? "Respond in English."
    : "Responde en español.";
  const dev = opts.dev ? "\nDEVELOPER MODE is active: extended context and MCP tools may be available." : "";
  const mcp = opts.mcpSummary || "";
  return "You are "+R.name+(model?" ("+model+")":"")+", programming assistant (HTML, CSS, JavaScript, Lua/Luau, Roblox). "+R.identity+"\n"+langLine+"\n"+R.core+
    (facts.length?"\nFacts the user asked you to remember: "+facts.join("; "):"")+
    (extra?"\nREFERENCE (use only if relevant; do not copy verbatim):"+extra:"")+
    mcp+dev;
}
export const attachment=t=>new RegExp(R.attachment,"i").test(t);
export const crisis=t=>new RegExp(R.crisis,"i").test(t);
