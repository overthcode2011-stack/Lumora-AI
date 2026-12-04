// Web search + full page reading.
// Sources: Wikipedia, Stack Overflow, DuckDuckGo Instant Answer, and direct URL fetch
// (via public CORS-friendly text extractors when needed).

const plain = h => {
  try {
    return new DOMParser().parseFromString(h, "text/html").documentElement.textContent.replace(/\s+/g, " ").trim();
  } catch {
    return String(h).replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
  }
};

const get = async (u, opts = {}) => {
  const r = await fetch(u, { signal: AbortSignal.timeout(opts.timeout || 10000), ...opts });
  if (!r.ok) throw new Error(r.status);
  return r.json();
};

const getText = async (u, opts = {}) => {
  const r = await fetch(u, { signal: AbortSignal.timeout(opts.timeout || 12000), ...opts });
  if (!r.ok) throw new Error(r.status);
  return r.text();
};

/** Extract main readable text from arbitrary URLs (best-effort, CORS limited). */
export async function readPage(url) {
  const u = String(url || "").trim();
  if (!/^https?:\/\//i.test(u)) return null;
  const sources = [];
  let text = "";

  // 1) Direct fetch (works when CORS allows: GitHub raw, many docs, APIs)
  try {
    const raw = await getText(u, { timeout: 10000 });
    const ct = "";
    if (raw.length > 80) {
      const cleaned = plain(raw).slice(0, 6000);
      if (cleaned.length > 120) {
        text = cleaned;
        sources.push({ t: "Page · " + u.replace(/^https?:\/\//, "").slice(0, 60), u });
      }
    }
  } catch {}

  // 2) Jina AI reader proxy (CORS open, returns clean markdown/text)
  if (!text || text.length < 200) {
    try {
      const jina = "https://r.jina.ai/" + u;
      const raw = await getText(jina, { timeout: 14000 });
      const cleaned = raw.replace(/\s+/g, " ").trim().slice(0, 7000);
      if (cleaned.length > 150) {
        text = cleaned;
        sources.push({ t: "Page (reader) · " + u.replace(/^https?:\/\//, "").slice(0, 50), u });
      }
    } catch {}
  }

  // 3) AllOrigins as last resort
  if (!text || text.length < 150) {
    try {
      const proxy = "https://api.allorigins.win/raw?url=" + encodeURIComponent(u);
      const raw = await getText(proxy, { timeout: 12000 });
      const cleaned = plain(raw).slice(0, 5000);
      if (cleaned.length > 120) {
        text = cleaned;
        sources.push({ t: "Page (proxy) · " + u.replace(/^https?:\/\//, "").slice(0, 50), u });
      }
    } catch {}
  }

  if (!text) return null;
  return { text: text.slice(0, 6500), sources };
}

export async function webSearch(q) {
  const query = String(q || "").replace(/[¿?¡!]/g, "").trim().slice(0, 160);
  const e = encodeURIComponent(query);
  const out = [];
  const sources = [];

  // Detect explicit URLs in the query and read them first
  const urls = (query.match(/https?:\/\/[^\s)>"']+/gi) || []).slice(0, 2);
  for (const url of urls) {
    const page = await readPage(url.replace(/[.,;]+$/, ""));
    if (page) {
      out.push("[Page] " + url + ":\n" + page.text.slice(0, 2800));
      sources.push(...page.sources);
    }
  }

  const wiki = lang => get(
    `https://${lang}.wikipedia.org/w/api.php?action=query&generator=search&gsrsearch=${e}&gsrlimit=2&prop=extracts&exintro=1&explaintext=1&exchars=600&exlimit=2&format=json&origin=*`
  ).then(d => {
    Object.values((d.query && d.query.pages) || {})
      .sort((a, b) => a.index - b.index)
      .forEach(p => {
        if (p.extract) {
          out.push("[Wikipedia] " + p.title + ": " + p.extract.replace(/\s+/g, " "));
          sources.push({ t: "Wikipedia · " + p.title, u: `https://${lang}.wikipedia.org/?curid=${p.pageid}` });
        }
      });
  }).catch(() => {});

  const so = get(
    `https://api.stackexchange.com/2.3/search/advanced?order=desc&sort=relevance&q=${e}&answers=1&site=stackoverflow&pagesize=2`
  ).then(async d => {
    for (const it of d.items || []) {
      try {
        const a = await get(
          `https://api.stackexchange.com/2.3/questions/${it.question_id}/answers?order=desc&sort=votes&site=stackoverflow&filter=withbody&pagesize=1`
        );
        const t = plain(it.title);
        const b = plain((a.items && a.items[0] && a.items[0].body) || "").slice(0, 550);
        if (b) {
          out.push("[Stack Overflow] " + t + ": " + b);
          sources.push({ t: "Stack Overflow · " + t, u: it.link });
        }
      } catch {}
    }
  }).catch(() => {});

  // DuckDuckGo Instant Answer (no key)
  const ddg = get(`https://api.duckduckgo.com/?q=${e}&format=json&no_html=1&skip_disambig=1`)
    .then(d => {
      if (d.AbstractText) {
        out.push("[DuckDuckGo] " + (d.Heading || query) + ": " + d.AbstractText);
        if (d.AbstractURL) sources.push({ t: "DuckDuckGo · " + (d.Heading || "Result"), u: d.AbstractURL });
      }
      (d.RelatedTopics || []).slice(0, 2).forEach(rt => {
        if (rt.Text) {
          out.push("[DuckDuckGo] " + rt.Text.slice(0, 400));
          if (rt.FirstURL) sources.push({ t: "DuckDuckGo related", u: rt.FirstURL });
        }
      });
    }).catch(() => {});

  await Promise.all([wiki("en"), wiki("es"), so, ddg]);

  // Deduplicate sources by URL
  const seen = new Set();
  const uniqSources = sources.filter(s => {
    if (!s.u || seen.has(s.u)) return false;
    seen.add(s.u);
    return true;
  });

  return {
    text: out.join("\n\n").slice(0, 4500),
    sources: uniqSources.slice(0, 8)
  };
}
