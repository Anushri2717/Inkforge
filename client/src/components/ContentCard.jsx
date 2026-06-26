import { useState } from "react";

function TweetItem({ tweet, index, total }) {
  const charCount = tweet.length;
  const charClass = charCount > 280 ? "over" : charCount > 240 ? "near" : "ok";

  return (
    <div className="tweet-item">
      <span className="tweet-num">{index + 1}/{total}</span>
      <div style={{ flex: 1 }}>
        <p className="tweet-text">{tweet}</p>
        <p className={`tweet-chars ${charClass}`}>{charCount}/280</p>
      </div>
    </div>
  );
}

export default function ContentCard({ platform, data, topic, tone, onRegenerate, animDelay = 0 }) {
  const [copied, setCopied] = useState(false);
  const [regenLoading, setRegenLoading] = useState(false);

  const badgeClass = {
    blog: "badge-blog",
    linkedin: "badge-linkedin",
    twitter: "badge-twitter",
  }[platform];

  const platformLabel = { blog: "Blog Post", linkedin: "LinkedIn", twitter: "Tweet Thread" }[platform];
  const platformIcon = { blog: "📝", linkedin: "💼", twitter: "🐦" }[platform];

  function getFullText() {
    if (platform === "blog") return `${data.title}\n\n${data.content}`;
    if (platform === "linkedin") return data.content;
    if (platform === "twitter") return data.tweets.join("\n\n");
    return "";
  }

  async function handleCopy() {
    await navigator.clipboard.writeText(getFullText());
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  async function handleRegen() {
    if (regenLoading) return;
    setRegenLoading(true);
    await onRegenerate(platform);
    setRegenLoading(false);
  }

  return (
    <div className="content-card" style={{ animationDelay: `${animDelay}ms` }}>
      <div className="card-header">
        <div className="card-meta">
          <span className={`card-badge ${badgeClass}`}>
            {platformIcon} {platformLabel}
          </span>
          {platform === "blog" && (
            <span className="char-count-tag">~{getFullText().split(" ").length} words</span>
          )}
        </div>
        <div className="card-actions">
          <button
            className={`icon-btn regen ${regenLoading ? "loading" : ""}`}
            onClick={handleRegen}
            disabled={regenLoading}
            title="Regenerate this format"
          >
            {regenLoading ? "⟳ Generating..." : "↻ Regenerate"}
          </button>
          <button
            className={`icon-btn ${copied ? "copied" : ""}`}
            onClick={handleCopy}
            title="Copy to clipboard"
          >
            {copied ? "✓ Copied!" : "⎘ Copy"}
          </button>
        </div>
      </div>

      <div className="card-body">
        {platform === "blog" && (
          <>
            <h3 className="blog-post-title">{data.title}</h3>
            <div className="divider" style={{ marginBottom: 12 }} />
            <p className="blog-content">{data.content}</p>
          </>
        )}

        {platform === "linkedin" && (
          <p className="linkedin-content">{data.content}</p>
        )}

        {platform === "twitter" && (
          <div className="tweet-list">
            {data.tweets.map((tweet, i) => (
              <TweetItem key={i} tweet={tweet} index={i} total={data.tweets.length} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}