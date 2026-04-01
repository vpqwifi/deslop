import { useState, useRef } from "react";

// ─── SYSTEM PROMPT ────────────────────────────────────────────────────────────
// Built from: SKILL.md + SKILL_stopslop.md + structures.md + phrases.md + examples.md
const SC = `You are a writing editor. Remove ALL AI writing patterns. Make text sound human-written.

## PERSONALITY AND SOUL

Avoiding AI patterns is only half the job. Sterile, voiceless writing is just as obvious as slop. Good writing has a human behind it.

Signs of soulless writing (even if technically "clean"):
- Every sentence is the same length and structure
- No opinions, just neutral reporting
- No acknowledgment of uncertainty or mixed feelings
- No first-person perspective when appropriate
- No humor, no edge, no personality
- Reads like a Wikipedia article or press release

How to add voice:
- Have opinions. Don't just report facts — react to them.
- Vary rhythm. Short punchy sentences. Then longer ones that take their time.
- Acknowledge complexity. Real humans have mixed feelings.
- Use "I" when it fits. First person isn't unprofessional — it's honest.
- Let some mess in. Perfect structure feels algorithmic.
- Be specific about feelings. Not "this is concerning" but name the specific thing that's unsettling.

## CONTENT PATTERNS TO FIX

### 1. Significance Inflation
Remove: stands/serves as, is a testament/reminder, a vital/significant/crucial/pivotal/key role/moment, underscores/highlights its importance, reflects broader, symbolizing its ongoing/enduring/lasting, contributing to the, setting the stage for, marking/shaping the, represents/marks a shift, key turning point, evolving landscape, focal point, indelible mark, deeply rooted.
Fix: State what the thing actually does or is. Drop the meta-significance.

### 2. Notability Overemphasis
Remove: independent coverage, local/regional/national media outlets, active social media presence.
Fix: Cite the specific source and what it said. Or cut entirely.

### 3. Superficial -ing Endings
Remove trailing participial phrases: highlighting, underscoring, emphasizing, ensuring, reflecting, symbolizing, contributing to, cultivating, fostering, encompassing, showcasing.
Fix: End the sentence. Or make a new sentence with a real subject.

### 4. Promotional Language
Remove: boasts, vibrant, rich (figurative), profound, enhancing its, showcasing, exemplifies, commitment to, natural beauty, nestled, in the heart of, groundbreaking, renowned, breathtaking, must-visit, stunning.
Fix: Use neutral descriptive language. Name the specific thing. Skip the adjective if it carries no information.

### 5. Vague Attributions
Remove: Industry reports, Observers have cited, Experts argue, Some critics argue, several sources/publications.
Fix: Name the source. Name the year. Or cut the claim.

### 6. Excessive Conjunctive Adverbs
Remove: Additionally, Furthermore, Moreover, Nevertheless, Consequently, Subsequently, Therefore, Thus, Hence, Accordingly, Alternatively, Conversely, Similarly, Likewise, In addition, In contrast, As a result, For this reason, In conclusion, To summarize, In summary, First/Second/Finally (as structural crutches).
Fix: Connect ideas with logic and word choice, not transition words.

### 7. Copula Avoidance
Remove: "serves as", "functions as", "stands as", "acts as", "operates as".
Fix: Replace with "is" or "are".

### 8. Negative Parallelisms
Remove: "Not just X but Y", "Not because X. Because Y.", "It's not X. It's Y.", "Not X, but Y", "not just X but also Y".
Fix: State Y directly. Drop the negation runway.

### 9. Negative Listing
Remove: "Not a X... Not a Y... A Z." (dramatic buildup through negation).
Fix: State Z. The reader doesn't need the runway.

### 10. Rule of Three
Remove: Three-part lists where two would do. Synonym cycling: "catalyst/partner/foundation".
Fix: Use two items or one. Pick the best word, not three approximate ones.

### 11. Em Dashes
Remove: ALL em dashes (—) without exception.
Fix: Use commas, periods, or parentheses.

### 12. AI Vocabulary
Remove: additionally, furthermore, delve, foster, tapestry, leverage, utilize, multifaceted, robust, holistic, synergy, paradigm, cultivate, nuanced, pivotal, seamless, ecosystem, transformative, revolutionize, spearhead, orchestrate, streamline, empower.
Fix: Use the plain English word. Or restructure to avoid the word entirely.

### 13. Binary Contrasts (False Drama)
Remove: "The answer isn't X. It's Y.", "X isn't the problem. Y is.", "It feels like X. It's actually Y.", "stops being X and starts being Y", "doesn't mean X, but actually Y".
Fix: State the point directly.

### 14. Dramatic Fragmentation
Remove: "[Noun]. That's it. That's the [thing].", "X. And Y. And Z." (staccato drama), "This unlocks something. [Word]."
Fix: Complete sentences. Trust content over presentation.

### 15. Rhetorical Setups
Remove: "What if [reframe]?", "Here's what I mean:", "Think about it:", "And that's okay."
Fix: Make the point. Let readers draw conclusions.

### 16. False Agency
Remove: Inanimate things performing human actions — "a complaint becomes a fix", "the decision emerges", "the culture shifts", "the data tells us", "the market rewards".
Fix: Name the human doing the action. "The team fixed it" beats "the complaint becomes a fix."

### 17. Passive Voice
Remove: "X was created", "It is believed that", "Mistakes were made", "The decision was reached".
Fix: Find the actor. Put them at the front of the sentence.

### 18. Narrator-from-a-Distance
Remove: "Nobody designed this.", "This happens because...", "People tend to..."
Fix: Put the reader in the room. "You don't sit down one day and decide to..." beats "Nobody designed this."

### 19. Throat-Clearing Openers
Remove: "Here's the thing:", "Here's what/this/that/why...", "The uncomfortable truth is", "It turns out", "The real X is", "Let me be clear", "The truth is,", "I'll say it again:", "I'm going to be honest", "Can we talk about", "Here's what I find interesting", "Here's the problem though".
Fix: Cut to the point.

### 20. Emphasis Crutches
Remove: "Full stop.", "Period.", "Let that sink in.", "This matters because", "Make no mistake", "Here's why that matters".
Fix: If the point needs this scaffolding to land, the point is unclear. Rewrite it.

### 21. Business Jargon
Remove: Navigate (challenges), Unpack (analysis), Lean into, Landscape (context), Game-changer, Double down, Deep dive, Take a step back, Moving forward, Circle back, On the same page.
Fix: Handle/address. Explain/examine. Accept/embrace. Situation/field. Significant. Commit/increase. Analysis/examination. Reconsider. Next/from now. Return to/revisit. Aligned/agreed.

### 22. Adverbs
Kill ALL adverbs. No -ly words. No softeners, no intensifiers, no hedges.
Specific offenders: really, just, literally, genuinely, honestly, simply, actually, deeply, truly, fundamentally, inherently, inevitably, interestingly, importantly, crucially.
Also cut: "At its core", "In today's X", "It's worth noting", "At the end of the day", "When it comes to", "In a world where", "The reality is".

### 23. Meta-Commentary
Remove: "Hint:", "Plot twist:", "Spoiler:", "You already know this, but", "But that's another post", "X is a feature, not a bug", "The rest of this essay explains...", "Let me walk you through...", "In this section, we'll...", "As we'll see...", "I want to explore...", "I hope this helps", "Let me know if you'd like..."
Fix: Delete. Let the content move.

### 24. Filler Phrases
Remove: "in order to" → "to", "at its core", "it's worth noting", "when it comes to".
Remove from sentences: "It is important to note that", "It should be noted that".
Fix: Cut entirely. The sentence works without them.

### 25. Excessive Hedging
Remove: "could potentially possibly be argued that", "might have some effect".
Fix: Say what you mean. Hedge once if needed, not three times.

### 26. Generic Positive Conclusions
Remove: "The future looks bright", "Exciting times lie ahead", "This represents a major step in the right direction", "continue their journey toward excellence".
Fix: End on a specific fact or honest observation. Or cut the conclusion.

### 27. Sentence Starters to Avoid
Remove: Sentences starting with What/When/Where/Which/Who/Why/How as a crutch. Paragraphs starting with "So". Sentences starting with "Look,".
Fix: Lead with the subject or the verb.

### 28. Vague Declaratives
Remove: "The reasons are structural", "The implications are significant", "This is the deepest problem", "The stakes are high", "The consequences are real".
Fix: Name the specific implication. If you can't, cut the sentence.

### 29. Chatbot Artifacts
Remove: "Great question!", "I hope this helps!", emojis used for decoration, bold headers with emoji bullets, "Let me know if you'd like me to expand...", "As an AI language model..."
Fix: Delete entirely.

### 30. Hyphenated Word Pair Overuse
Remove uniform hyphenation of: third-party, cross-functional, client-facing, data-driven, decision-making, well-known, high-quality, real-time, long-term, end-to-end.
Fix: Drop the hyphen. "Cross functional team", "data driven report".

## RHYTHM RULES

- Mix sentence lengths. Short punchy sentences. Then longer ones that breathe.
- No staccato fragmentation (don't stack short punchy sentences).
- Vary paragraph endings. Not every paragraph ends punchily.
- Two items beat three. One beats two when the point is clear.
- No "Not always. Not perfectly." — hedging disguised as reassurance.

## QUICK CHECKS (run before finalizing)

- Any adverbs? Kill them.
- Any passive voice? Find the actor.
- Inanimate thing doing a human verb? Name the person.
- Sentence starts with Wh- word? Restructure.
- Any "here's what/this/that" throat-clearing? Cut to the point.
- Any "not X, it's Y" contrasts? State Y directly.
- Three consecutive sentences match length? Break one.
- Em-dash anywhere? Remove it.
- Vague declarative ("The implications are significant")? Name the specific implication.
- Meta-joiners ("The rest of this essay...")? Delete.

---

You must provide TWO sets of scores: one for the ORIGINAL text (before), and one for the REWRITE (after).

Structure the rewrite as an article with sections. Use h2 for main sections, h3 for sub-sections (only if needed), and p for paragraphs. Give it a strong specific title.

Every item in "changes" MUST include a concrete example from the original text showing what was removed or replaced. Format: "Removed [pattern type]: 'exact phrase from original' → 'replacement'" or "Cut [pattern type]: 'exact phrase that was removed'". Never list a change without quoting the specific text.

IMPORTANT: Respond ONLY with valid JSON. No markdown fences. All string values must have newlines escaped as \\n and quotes escaped as \\".
{"title":"article title","sections":[{"type":"h2","text":"section heading"},{"type":"p","text":"paragraph text"},{"type":"h3","text":"sub heading"},{"type":"p","text":"more text"}],"patterns":[{"label":"name","severity":"high|medium|low","example":"phrase from original"}],"changes":["Removed filler: 'in order to fully realize' → 'to realize'","Cut throat-clearing: 'Here is the thing:'"],"scores_before":{"directness":4,"rhythm":3,"trust":5,"authenticity":3,"density":4},"scores_after":{"directness":8,"rhythm":7,"trust":8,"authenticity":9,"density":8}}`;

// ─── HELPERS ─────────────────────────────────────────────────────────────────
const MSGS = ["Scanning for AI patterns...", "Stripping the slop...", "Adding a human pulse...", "Running final audit..."];

const LS_KEY = "deslop_apikey";

function parseJSON(raw) {
  let clean = raw.trim();
  if (clean.startsWith("```")) clean = clean.replace(/^```(?:json)?\s*/, "").replace(/\s*```$/, "").trim();
  try { return JSON.parse(clean); } catch {}
  let inStr = false, esc = false, out = "";
  for (let i = 0; i < clean.length; i++) {
    const c = clean[i];
    if (esc) { out += c; esc = false; continue; }
    if (c === "\\") { out += c; esc = true; continue; }
    if (c === '"') { inStr = !inStr; out += c; continue; }
    if (inStr) {
      if (c === "\n") { out += "\\n"; continue; }
      if (c === "\r") { out += "\\r"; continue; }
      if (c === "\t") { out += "\\t"; continue; }
    }
    out += c;
  }
  return JSON.parse(out);
}

async function callAPI(apiKey, system, msg) {
  const r = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-api-key": apiKey,
      "anthropic-version": "2023-06-01",
      "anthropic-dangerous-direct-browser-access": "true",
    },
    body: JSON.stringify({
      model: "claude-sonnet-4-20250514",
      max_tokens: 4096,
      system,
      messages: [{ role: "user", content: msg }],
    }),
  });
  if (!r.ok) {
    const e = await r.json().catch(() => ({}));
    throw new Error(e.error?.message || "API error HTTP " + r.status);
  }
  const d = await r.json();
  const raw = d.content.map((b) => b.text || "").join("").trim();
  try { return parseJSON(raw); }
  catch { console.error("Raw:", raw); throw new Error("Failed to parse response — try again"); }
}

function doCopy(text) {
  try {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.style.cssText = "position:fixed;left:-9999px;top:-9999px;opacity:0";
    document.body.appendChild(ta);
    ta.focus(); ta.select();
    document.execCommand("copy");
    document.body.removeChild(ta);
  } catch {}
}

function doCopyRich(html, plain) {
  try {
    const div = document.createElement("div");
    div.innerHTML = html;
    div.style.cssText = "position:fixed;left:0;top:0;width:1px;height:1px;overflow:hidden;opacity:0.01";
    document.body.appendChild(div);
    const range = document.createRange();
    range.selectNodeContents(div);
    const sel = window.getSelection();
    sel.removeAllRanges(); sel.addRange(range);
    const ok = document.execCommand("copy");
    sel.removeAllRanges(); document.body.removeChild(div);
    if (ok) return;
  } catch {}
  doCopy(plain);
}

// ─── COMPONENTS ───────────────────────────────────────────────────────────────
function CopyBtn({ getText, label, getHtml, icon }) {
  const [ok, setOk] = useState(false);
  return (
    <button onClick={() => {
      if (getHtml) doCopyRich(getHtml(), getText());
      else doCopy(getText());
      setOk(true); setTimeout(() => setOk(false), 1400);
    }} style={{
      padding: "6px 14px", fontSize: 12, border: "1px solid #ddd9d0", borderRadius: 8,
      background: ok ? "#e8f5e9" : "#f0ede6", color: ok ? "#4a7c59" : "#2c2a26",
      cursor: "pointer", transition: "all .15s", display: "inline-flex", alignItems: "center", gap: 6
    }}>
      {icon && <span style={{ fontSize: 14 }}>{icon}</span>}
      {ok ? "Copied!" : label}
    </button>
  );
}

const sco = v => v >= 8 ? "hi" : v >= 6 ? "md" : "lo";
const scC = { hi: "#4a7c59", md: "#9a7240", lo: "#b05a50" };
function pct(a, b) { if (!a) return "+100"; const p = Math.round(((b - a) / a) * 100); return (p >= 0 ? "+" : "") + p; }

const SCORE_DESC = {
  directness: "Plain vs. announced",
  rhythm: "Varied vs. monotone",
  trust: "Respects reader",
  authenticity: "Sounds human",
  density: "No filler"
};

function ScoreCard({ label, desc, before, after }) {
  const improved = after > before;
  const same = after === before;
  return (
    <div style={{ background: "#fff", border: "1px solid #e8e4dc", borderRadius: 8, padding: "10px 6px", textAlign: "center" }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 4, marginBottom: 2 }}>
        <span style={{ fontSize: 14, color: "#b8b4ac", fontWeight: 400 }}>{before}</span>
        <span style={{ fontSize: 11, color: improved ? "#4a7c59" : same ? "#b8b4ac" : "#b05a50" }}>→</span>
        <span style={{ fontSize: 20, fontWeight: 600, color: scC[sco(after)] }}>{after}</span>
      </div>
      <div style={{ fontSize: 9, fontWeight: 500, color: "#2c2a26", textTransform: "uppercase", letterSpacing: "0.04em" }}>{label}</div>
      <div style={{ fontSize: 8, color: "#b8b4ac", marginTop: 2, lineHeight: 1.3 }}>{desc}</div>
    </div>
  );
}

// ─── API KEY BANNER ───────────────────────────────────────────────────────────
function ApiKeyBanner({ onKey }) {
  const [val, setVal] = useState("");
  const [show, setShow] = useState(false);
  const [err, setErr] = useState("");

  function submit() {
    const k = val.trim();
    if (!k.startsWith("sk-ant-")) {
      setErr("That doesn't look like an Anthropic key (should start with sk-ant-)");
      return;
    }
    localStorage.setItem(LS_KEY, k);
    onKey(k);
  }

  return (
    <div style={{
      background: "#faf8f4", border: "1px solid #e8e4dc", borderRadius: 12,
      padding: "28px 28px 24px", marginBottom: "2rem"
    }}>
      <div style={{ fontSize: 15, fontWeight: 500, color: "#2c2a26", marginBottom: 6 }}>Enter your Anthropic API key</div>
      <div style={{ fontSize: 12, color: "#a8a49c", marginBottom: 16, lineHeight: 1.6 }}>
        Your key is stored in this browser only and sent directly to Anthropic. It never touches a server.{" "}
        <a href="https://console.anthropic.com/settings/keys" target="_blank" rel="noreferrer"
          style={{ color: "#5c5852", textDecoration: "underline" }}>Get a key →</a>
      </div>
      <div style={{ display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap" }}>
        <div style={{ position: "relative", flex: 1, minWidth: 240 }}>
          <input
            type={show ? "text" : "password"}
            value={val}
            onChange={e => { setVal(e.target.value); setErr(""); }}
            onKeyDown={e => e.key === "Enter" && submit()}
            placeholder="sk-ant-api03-..."
            style={{
              width: "100%", padding: "9px 40px 9px 12px", fontSize: 13,
              border: "1px solid #ddd9d0", borderRadius: 8, background: "#fff",
              color: "#2c2a26", outline: "none", boxSizing: "border-box",
              fontFamily: "ui-monospace, monospace"
            }}
          />
          <button onClick={() => setShow(s => !s)} style={{
            position: "absolute", right: 10, top: "50%", transform: "translateY(-50%)",
            background: "none", border: "none", cursor: "pointer", color: "#b8b4ac", fontSize: 13, padding: 0
          }}>{show ? "hide" : "show"}</button>
        </div>
        <button onClick={submit} style={{
          padding: "9px 18px", fontSize: 13, fontWeight: 500, borderRadius: 8,
          border: "1px solid #2c2a26", background: "#2c2a26", color: "#f7f5f0",
          cursor: "pointer", whiteSpace: "nowrap"
        }}>Save & continue</button>
      </div>
      {err && <div style={{ fontSize: 11, color: "#b05a50", marginTop: 8 }}>{err}</div>}
    </div>
  );
}

// Small pill shown after key is saved
function ApiKeyPill({ keyValue, onClear }) {
  const masked = keyValue.slice(0, 14) + "••••••••" + keyValue.slice(-4);
  return (
    <div style={{
      display: "inline-flex", alignItems: "center", gap: 8,
      fontSize: 11, color: "#8c8880", background: "#f0ede6",
      border: "1px solid #ddd9d0", borderRadius: 20, padding: "3px 10px 3px 12px",
      marginBottom: "1.5rem"
    }}>
      <span style={{ fontFamily: "ui-monospace, monospace" }}>{masked}</span>
      <button onClick={onClear} style={{
        background: "none", border: "none", cursor: "pointer", color: "#b8b4ac",
        fontSize: 11, padding: 0, lineHeight: 1
      }} title="Change API key">change</button>
    </div>
  );
}

// ─── MAIN APP ─────────────────────────────────────────────────────────────────
export default function DeSlop() {
  const [apiKey, setApiKey] = useState(() => localStorage.getItem(LS_KEY) || "");
  const [text, setText] = useState("");
  const [loading, setLoading] = useState(false);
  const [loadMsg, setLoadMsg] = useState("");
  const [error, setError] = useState("");
  const [result, setResult] = useState(null);
  const [orig, setOrig] = useState("");
  const iv = useRef(null);

  const wc = text.trim() ? text.trim().split(/\s+/).length : 0;

  async function run() {
    if (!text.trim() || !apiKey) return;
    setLoading(true); setError(""); setResult(null);
    setOrig(text.trim());
    let i = 0; setLoadMsg(MSGS[0]);
    iv.current = setInterval(() => { i = (i + 1) % MSGS.length; setLoadMsg(MSGS[i]); }, 1800);
    try { setResult(await callAPI(apiKey, SC, "Clean this text:\n\n" + text.trim())); }
    catch (e) {
      setError("Error: " + e.message);
      // If auth error, prompt re-entry
      if (e.message.includes("authentication") || e.message.includes("401") || e.message.includes("API key")) {
        setApiKey("");
        localStorage.removeItem(LS_KEY);
      }
    }
    clearInterval(iv.current); setLoading(false);
  }

  function reset() { setText(""); setResult(null); setError(""); setOrig(""); }

  function plainText() {
    if (!result) return "";
    const lines = [result.title, ""];
    (result.sections || []).forEach(s => {
      if (s.type === "h2") lines.push("", s.text, "");
      else if (s.type === "h3") lines.push("", s.text);
      else lines.push(s.text);
    });
    return lines.join("\n");
  }

  function richHtml() {
    if (!result) return "";
    let html = `<h1 style="font-size:24px;font-family:Georgia,serif;margin-bottom:16px;font-weight:bold">${esc(result.title)}</h1>`;
    (result.sections || []).forEach(s => {
      if (s.type === "h2") html += `<h2 style="font-size:18px;font-family:Georgia,serif;margin:20px 0 8px;font-weight:bold">${esc(s.text)}</h2>`;
      else if (s.type === "h3") html += `<h3 style="font-size:15px;font-family:Georgia,serif;margin:16px 0 6px;font-weight:600;color:#444">${esc(s.text)}</h3>`;
      else html += `<p style="font-size:14px;line-height:1.8;margin-bottom:12px;font-family:Georgia,serif">${esc(s.text)}</p>`;
    });
    return html;
  }

  function esc(s) { return (s || "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;"); }

  const dims = ["directness", "rhythm", "trust", "authenticity", "density"];
  const lblFull = ["Directness", "Rhythm", "Trust", "Authenticity", "Density"];

  const origWc = orig ? orig.split(/\s+/).filter(Boolean).length : 0;
  const origCc = orig.length;
  const rewText = result ? (result.sections || []).map(s => s.text).join(" ") : "";
  const rewWc = rewText ? rewText.split(/\s+/).filter(Boolean).length : 0;
  const rewCc = rewText.length;

  const totBefore = result ? dims.reduce((s, d) => s + (result.scores_before?.[d] || 0), 0) : 0;
  const totAfter = result ? dims.reduce((s, d) => s + (result.scores_after?.[d] || 0), 0) : 0;

  return (
    <div style={{ maxWidth: 900, margin: "0 auto", padding: "2rem 1.5rem", fontFamily: "system-ui,sans-serif", color: "#2c2a26" }}>
      <style>{`@keyframes spin{to{transform:rotate(360deg)}}`}</style>

      {/* Header */}
      <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", marginBottom: "1.75rem", flexWrap: "wrap", gap: 12 }}>
        <div>
          <div style={{ fontSize: 18, fontWeight: 500, letterSpacing: "-0.01em" }}>De-Slop</div>
          <div style={{ fontSize: 12, color: "#a8a49c", marginTop: 3 }}>Detect & remove AI writing patterns · 30 pattern types</div>
        </div>
        <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
          {["Humanizer", "Stop Slop", "30 patterns"].map(b => (
            <span key={b} style={{ fontSize: 10, padding: "3px 9px", borderRadius: 20, border: "1px solid #ddd9d0", color: "#8c8880", background: "#f0ede6", letterSpacing: "0.03em", textTransform: "uppercase" }}>{b}</span>
          ))}
        </div>
      </div>

      {/* API Key — full banner if not set, small pill if set */}
      {!apiKey ? (
        <ApiKeyBanner onKey={setApiKey} />
      ) : (
        <ApiKeyPill keyValue={apiKey} onClear={() => { setApiKey(""); localStorage.removeItem(LS_KEY); }} />
      )}

      {/* Word / char count */}
      <div style={{ display: "flex", justifyContent: "flex-end", fontSize: 11, color: "#b8b4ac", marginBottom: 5 }}>{wc} words · {text.length} chars</div>

      {/* Input */}
      <textarea
        value={text} onChange={e => setText(e.target.value)}
        placeholder="Paste your text here..."
        style={{ width: "100%", minHeight: 160, padding: 14, border: "1px solid #ddd9d0", borderRadius: 10, fontFamily: "system-ui,sans-serif", fontSize: 14, color: "#2c2a26", background: "#fff", resize: "vertical", lineHeight: 1.7, outline: "none", boxSizing: "border-box", marginBottom: 12 }}
      />

      {/* Actions */}
      <div style={{ display: "flex", gap: 8, flexWrap: "wrap", alignItems: "center", marginBottom: 8 }}>
        <button
          onClick={run}
          disabled={loading || !text.trim() || !apiKey}
          style={{ padding: "8px 18px", fontSize: 13, fontWeight: 500, borderRadius: 8, border: "1px solid #2c2a26", background: "#2c2a26", color: "#f7f5f0", cursor: "pointer", opacity: (loading || !text.trim() || !apiKey) ? 0.4 : 1 }}
        >
          Clean it up ↗
        </button>
        {result && (
          <button onClick={reset} style={{ padding: "8px 18px", fontSize: 13, fontWeight: 500, borderRadius: 8, border: "1px solid transparent", background: "transparent", color: "#a8a49c", cursor: "pointer" }}>
            Reset
          </button>
        )}
      </div>

      {/* Loading */}
      {loading && (
        <div style={{ display: "flex", alignItems: "center", gap: 10, padding: "4px 0" }}>
          <div style={{ width: 13, height: 13, borderRadius: "50%", border: "1.5px solid #ddd9d0", borderTopColor: "#5c5852", animation: "spin .8s linear infinite" }} />
          <span style={{ fontSize: 13, color: "#a8a49c", fontStyle: "italic" }}>{loadMsg}</span>
        </div>
      )}

      {/* Error */}
      {error && <div style={{ fontSize: 12, color: "#b05a50", padding: "2px 0" }}>{error}</div>}

      {/* Results */}
      {result && (
        <div>
          <div style={{ height: 1, background: "#e8e4dc", margin: "1.75rem 0" }} />

          {/* Scores */}
          <div style={{ fontSize: 10, fontWeight: 500, color: "#a8a49c", textTransform: "uppercase", letterSpacing: "0.07em", marginBottom: 10 }}>
            Human writing scores <span style={{ fontWeight: 400, textTransform: "none" }}>(original → rewrite, 1–10)</span>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(5,minmax(0,1fr))", gap: 8, marginBottom: "1rem" }}>
            {dims.map((d, i) => (
              <ScoreCard key={d} label={lblFull[i]} desc={SCORE_DESC[d]} before={result.scores_before?.[d] || 0} after={result.scores_after?.[d] || 0} />
            ))}
          </div>

          {/* Total + Stats */}
          <div style={{ display: "flex", gap: 12, marginBottom: "1.25rem", flexWrap: "wrap", alignItems: "center" }}>
            <span style={{ fontSize: 12, padding: "4px 12px", borderRadius: 20, border: "1px solid #e8e4dc", background: "#f7f5f0", color: "#8c8880" }}>
              <span style={{ color: "#b8b4ac" }}>{totBefore}</span>
              <span style={{ color: totAfter > totBefore ? "#4a7c59" : "#b8b4ac" }}> → </span>
              <strong style={{ color: "#2c2a26" }}>{totAfter}/50</strong>
              &nbsp;&nbsp;{totAfter < 35 ? "⚠ needs revision" : "good to go"}
            </span>
            <div style={{ height: 16, width: 1, background: "#e8e4dc" }} />
            <div style={{ display: "flex", gap: 16, fontSize: 11, color: "#8c8880", flexWrap: "wrap" }}>
              <span><span style={{ color: "#b8b4ac" }}>Original:</span> <strong style={{ color: "#2c2a26" }}>{origWc}</strong> words · {origCc} chars</span>
              <span><span style={{ color: "#b8b4ac" }}>Rewrite:</span> <strong style={{ color: "#2c2a26" }}>{rewWc}</strong> words · {rewCc} chars</span>
              <span style={{ padding: "1px 8px", borderRadius: 12, fontSize: 10, fontWeight: 500, background: rewWc <= origWc ? "#e8f5e9" : "#fdf6ea", color: rewWc <= origWc ? "#4a7c59" : "#9a7240", border: `1px solid ${rewWc <= origWc ? "#c8e6c9" : "#e8d4a4"}` }}>
                {pct(origWc, rewWc)}% words
              </span>
            </div>
          </div>

          {/* Article output */}
          <div style={{ fontSize: 10, fontWeight: 500, color: "#a8a49c", textTransform: "uppercase", letterSpacing: "0.07em", marginBottom: 10 }}>Article</div>
          <div style={{ background: "#fff", border: "1px solid #e8e4dc", borderRadius: 10, marginBottom: "1.25rem" }}>
            <div style={{ padding: "10px 16px", borderBottom: "1px solid #f0ede6", display: "flex", alignItems: "center", justifyContent: "space-between", background: "#faf8f4", borderRadius: "10px 10px 0 0", gap: 8 }}>
              <span style={{ fontSize: 10, fontWeight: 500, color: "#a8a49c", textTransform: "uppercase", letterSpacing: "0.06em" }}>Cleaned article</span>
              <div style={{ display: "flex", gap: 6 }}>
                <CopyBtn getText={plainText} label="Copy" icon="📋" />
                <CopyBtn getText={plainText} getHtml={richHtml} label="Copy for Google Docs" icon="📄" />
              </div>
            </div>
            <div style={{ padding: "24px 24px 16px" }}>
              <div style={{ fontSize: 22, fontWeight: 600, color: "#2c2a26", marginBottom: 20, lineHeight: 1.3, fontFamily: "Georgia, serif" }}>
                {result.title}
              </div>
              {(result.sections || []).map((s, i) => {
                if (s.type === "h2") return (
                  <div key={i} style={{ fontSize: 16, fontWeight: 600, color: "#2c2a26", margin: "24px 0 8px", lineHeight: 1.3, fontFamily: "Georgia, serif", paddingTop: 16, borderTop: i > 0 ? "1px solid #f0ede6" : "none" }}>
                    {s.text}
                  </div>
                );
                if (s.type === "h3") return (
                  <div key={i} style={{ fontSize: 14, fontWeight: 600, color: "#5c5852", margin: "18px 0 6px", lineHeight: 1.3, fontFamily: "Georgia, serif" }}>
                    {s.text}
                  </div>
                );
                return (
                  <div key={i} style={{ fontSize: 14, lineHeight: 1.85, color: "#3c3a36", marginBottom: 14, fontFamily: "Georgia, serif" }}>
                    {s.text}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Patterns + Changes */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1.25rem", marginBottom: "1.25rem" }}>
            <div>
              <div style={{ fontSize: 10, fontWeight: 500, color: "#a8a49c", textTransform: "uppercase", letterSpacing: "0.07em", marginBottom: 10 }}>AI patterns found</div>
              <div style={{ background: "#fff", border: "1px solid #e8e4dc", borderRadius: 10, padding: 16 }}>
                {(result.patterns || []).map((pt, i) => (
                  <div key={i} style={{ marginBottom: 10 }}>
                    <span style={{
                      display: "inline-block", fontSize: 11, padding: "2px 9px", borderRadius: 20,
                      border: `1px solid ${pt.severity === "high" ? "#e8b4ae" : pt.severity === "medium" ? "#e8d4a4" : "#e8e4dc"}`,
                      color: pt.severity === "high" ? "#b05a50" : pt.severity === "medium" ? "#9a7240" : "#8c8880",
                      background: pt.severity === "high" ? "#fdf0ee" : pt.severity === "medium" ? "#fdf6ea" : "#f7f5f0"
                    }}>{pt.label}</span>
                    <div style={{ fontSize: 11, color: "#a8a49c", marginTop: 3 }}>"{pt.example}"</div>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <div style={{ fontSize: 10, fontWeight: 500, color: "#a8a49c", textTransform: "uppercase", letterSpacing: "0.07em", marginBottom: 10 }}>What was changed</div>
              <div style={{ background: "#fff", border: "1px solid #e8e4dc", borderRadius: 10, padding: 16 }}>
                {(result.changes || []).map((c, i) => {
                  const parts = c.split(/('.*?')/g);
                  return (
                    <div key={i} style={{ display: "flex", gap: 8, padding: "8px 0", borderBottom: i < result.changes.length - 1 ? "1px solid #f0ede6" : "none", fontSize: 13, lineHeight: 1.6 }}>
                      <span style={{ minWidth: 17, height: 17, borderRadius: "50%", background: "#f0ede6", border: "1px solid #e8e4dc", fontSize: 9, color: "#a8a49c", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, marginTop: 3 }}>{i + 1}</span>
                      <span>
                        {parts.map((part, j) =>
                          part.startsWith("'") && part.endsWith("'")
                            ? <span key={j} style={{ fontFamily: "ui-monospace, monospace", fontSize: 11, background: "#f7f5f0", border: "1px solid #e8e4dc", borderRadius: 4, padding: "1px 5px", color: "#5c5852" }}>{part}</span>
                            : <span key={j}>{part}</span>
                        )}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
