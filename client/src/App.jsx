import { useState } from "react";
import ContentCard from "./components/ContentCard";
import LoadingOrb from "./components/LoadingOrb";

const TONES = [
  { id: "professional", label: "Professional", emoji: "💼" },
  { id: "casual", label: "Casual", emoji: "😊" },
  { id: "funny", label: "Funny", emoji: "😄" },
];

const PLATFORMS = [
  { id: "blog", name: "Blog Post", desc: "Long-form article, ~600-800 words", icon: "📝" },
  { id: "linkedin", name: "LinkedIn", desc: "Engagement-optimised post + hashtags", icon: "💼" },
  { id: "twitter", name: "Tweet Thread", desc: "5-tweet thread with char count", icon: "🐦" },
];

export default function App() {
  const [topic, setTopic] = useState("");
  const [tone, setTone] = useState("professional");
  const [platforms, setPlatforms] = useState(["blog", "linkedin", "twitter"]);
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState(null);
  const [error, setError] = useState("");

  function togglePlatform(id) {
    setPlatforms((prev) =>
      prev.includes(id) ? prev.filter((p) => p !== id) : [...prev, id]
    );
  }

  async function handleGenerate() {
    if (!topic.trim() || platforms.length === 0) return;
    setLoading(true);
    setError("");
    setResults(null);

    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ topic: topic.trim(), tone, platforms }),
      });
      const json = await res.json();
      if (!res.ok || !json.success) throw new Error(json.error || "Unknown error");
      setResults(json.data);
    } catch (err) {
      setError(err.message || "Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  async function handleRegenerate(platform) {
    try {
      const res = await fetch("/api/generate/single", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ topic: topic.trim(), tone, platform }),
      });
      const json = await res.json();
      if (!res.ok || !json.success) throw new Error(json.error || "Failed to regenerate");
      setResults((prev) => ({ ...prev, ...json.data }));
    } catch (err) {
      setError(err.message);
    }
  }

  const canGenerate = topic.trim().length > 0 && platforms.length > 0 && !loading;

  const enabledResults = results
    ? Object.entries(results).filter(([key]) => platforms.includes(key))
    : [];

  return (
    <>
      {/* Background glows */}
      <div className="bg-glow bg-glow-1" />
      <div className="bg-glow bg-glow-2" />
      <div className="bg-glow bg-glow-3" />

      <div className="app-shell">
        {/* LEFT PANEL */}
        <aside className="left-panel">
          {/* Logo */}
          <div className="logo">
            <div className="logo-icon">✦</div>
            <div>
              <div className="logo-text">Inkforge</div>
              <div className="logo-sub">AI Content Studio</div>
            </div>
          </div>

          {/* Topic */}
          <div className="form-section">
            <label className="form-label">Topic</label>
            <textarea
              className="topic-input"
              placeholder="e.g. Why TypeScript is essential for modern web development..."
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
            />
          </div>

          {/* Tone */}
          <div className="form-section">
            <label className="form-label">Tone</label>
            <div className="tone-grid">
              {TONES.map((t) => (
                <div
                  key={t.id}
                  className={`tone-pill ${tone === t.id ? "active" : ""}`}
                  onClick={() => setTone(t.id)}
                >
                  <span className="tone-emoji">{t.emoji}</span>
                  {t.label}
                </div>
              ))}
            </div>
          </div>

          {/* Platforms */}
          <div className="form-section">
            <label className="form-label">Platforms</label>
            <div className="platform-grid">
              {PLATFORMS.map((p) => {
                const checked = platforms.includes(p.id);
                return (
                  <div
                    key={p.id}
                    className={`platform-item ${checked ? "checked" : ""}`}
                    onClick={() => togglePlatform(p.id)}
                  >
                    <div className="platform-checkbox">
                      <svg className="check-icon" viewBox="0 0 10 10" fill="none">
                        <path d="M1.5 5l2.5 2.5 4.5-5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </div>
                    <div className="platform-info">
                      <div className="platform-name">{p.name}</div>
                      <div className="platform-desc">{p.desc}</div>
                    </div>
                    <span className="platform-icon">{p.icon}</span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Generate */}
          <button
            className="generate-btn"
            onClick={handleGenerate}
            disabled={!canGenerate}
          >
            <span className="btn-inner">
              {loading ? (
                <>⟳ Generating content...</>
              ) : (
                <>✦ Generate {platforms.length > 0 ? `${platforms.length} Format${platforms.length > 1 ? "s" : ""}` : "Content"}</>
              )}
            </span>
          </button>

          {/* Stats when results exist */}
          {results && !loading && (
            <div style={{ marginTop: "auto", padding: "12px", background: "var(--surface-2)", borderRadius: "10px", border: "1px solid var(--border)" }}>
              <p style={{ fontSize: "11px", color: "var(--text-muted)", fontFamily: "var(--font-display)", letterSpacing: "0.5px", textTransform: "uppercase", marginBottom: "6px" }}>Last generated</p>
              <p style={{ fontSize: "13px", color: "var(--text-secondary)", lineHeight: 1.5 }}>{topic.slice(0, 60)}{topic.length > 60 ? "..." : ""}</p>
              <p style={{ fontSize: "11px", color: "var(--text-muted)", marginTop: "4px" }}>
                {tone} · {platforms.join(", ")}
              </p>
            </div>
          )}
        </aside>

        {/* RIGHT PANEL */}
        <main className="right-panel">
          <div className="right-header">
            <div>
              <h1 className="right-title">
                {results ? "Your Content" : loading ? "Generating..." : "Content Output"}
              </h1>
              <p className="right-subtitle">
                {results
                  ? `${enabledResults.length} format${enabledResults.length !== 1 ? "s" : ""} ready — copy and publish`
                  : loading
                  ? "Hold tight, the AI is crafting your content"
                  : "Configure your inputs on the left and hit Generate"}
              </p>
            </div>
          </div>

          {error && (
            <div className="error-banner">
              ⚠ {error}
            </div>
          )}

          {loading && <LoadingOrb />}

          {!loading && !results && (
            <div className="empty-state">
              <div className="empty-orb">✦</div>
              <p className="empty-title">Nothing here yet</p>
              <p className="empty-desc">
                Enter a topic, pick a tone and platforms, then click Generate. Your blog post, LinkedIn post, and tweet thread will appear here instantly.
              </p>
            </div>
          )}

          {!loading && results && (
            <div className="cards-grid">
              {enabledResults.map(([key, data], i) => (
                <ContentCard
                  key={key}
                  platform={key}
                  data={data}
                  topic={topic}
                  tone={tone}
                  onRegenerate={handleRegenerate}
                  animDelay={i * 80}
                />
              ))}
            </div>
          )}
        </main>
      </div>
    </>
  );
}