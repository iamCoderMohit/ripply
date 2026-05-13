"use client";

import { useEffect, useState } from "react";

type Post = {
  id: string;
  content: string;
  hook: string;
  type: "opinion" | "thread-starter" | "tip" | "hot-take" | "story";
  estimatedLikes: number;
};

const TYPE_COLORS: Record<Post["type"], string> = {
  "opinion":        "bg-brand-blue/10 text-brand-blue",
  "thread-starter": "bg-brand-green/10 text-brand-green",
  "tip":            "bg-brand-yellow/20 text-yellow-600",
  "hot-take":       "bg-brand-coral/10 text-brand-coral",
  "story":          "bg-purple-100 text-purple-600",
};

// ── Confirm Dialog ─────────────────────────────────────────────
function ConfirmDialog({
  post,
  onConfirm,
  onCancel,
  posting,
}: {
  post: Post;
  onConfirm: () => void;
  onCancel: () => void;
  posting: boolean;
}) {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{ background: "rgba(0,0,0,0.4)", backdropFilter: "blur(4px)" }}
    >
      <div className="card p-6 w-full max-w-md">
        <h2 className="font-bold text-lg text-theme mb-1">Post to X?</h2>
        <p className="text-xs text-theme-sec mb-4">
          This will publish immediately to your X account.
        </p>

        {/* Preview */}
        <div
          className="rounded-xl p-4 mb-5 text-sm text-theme leading-relaxed"
          style={{ background: "var(--bg-subtle)", border: "1px solid var(--bd)" }}
        >
          {post.content}
        </div>

        <div className="flex items-center justify-between">
          <span className="text-xs text-theme-muted">
            {post.content.length}/280 chars
          </span>
          <div className="flex gap-2">
            <button
              onClick={onCancel}
              disabled={posting}
              className="px-4 py-2 rounded-full text-sm border border-theme text-theme-sec hover:text-theme hover:bg-theme-subtle transition-all disabled:opacity-40"
            >
              Cancel
            </button>
            <button
              onClick={onConfirm}
              disabled={posting}
              className="px-4 py-2 rounded-full text-sm font-medium flex items-center gap-2 hover:opacity-80 transition-opacity disabled:opacity-40"
              style={{ background: "var(--fg)", color: "var(--bg)" }}
            >
              {posting ? (
                <>
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="animate-spin">
                    <path d="M21 12a9 9 0 1 1-6.219-8.56" />
                  </svg>
                  Posting…
                </>
              ) : (
                <>
                  <svg width="12" height="12" viewBox="0 0 1200 1227" fill="currentColor">
                    <path d="M714.163 519.284 1160.89 0h-105.86L667.137 450.887 357.328 0H0l468.492 681.821L0 1226.37h105.866l409.625-476.152 327.181 476.152H1200L714.137 519.284z" />
                  </svg>
                  Post now
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

// ── Feed Page ──────────────────────────────────────────────────
export default function FeedPage() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState<string | null>(null);
  const [niche, setNiche] = useState("");

  // confirm dialog state
  const [confirmPost, setConfirmPost] = useState<Post | null>(null);
  const [posting, setPosting] = useState(false);
  const [postedIds, setPostedIds] = useState<Set<string>>(new Set());
  const [postError, setPostError] = useState<string | null>(null);

  async function fetchSuggestions(n: string) {
    setLoading(true);
    setPosts([]);
    try {
      const res = await fetch("/api/suggestions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ niche: n, count: 5 }),
      });
      const data = await res.json();
      setPosts(data.posts ?? []);
    } catch {
      // fail silently, user can retry
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    const n = localStorage.getItem("ripply_niche") ?? "";
    setNiche(n);
    if (n) fetchSuggestions(n);
  }, []);

  function copyPost(post: Post) {
    navigator.clipboard.writeText(post.content);
    setCopied(post.id);
    setTimeout(() => setCopied(null), 2000);
  }

  async function handlePost() {
    if (!confirmPost) return;
    setPosting(true);
    setPostError(null);

    try {
      const res = await fetch("/api/post", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ content: confirmPost.content }),
      });
      const data = await res.json();

      if (!res.ok) {
        setPostError(data.error ?? "Failed to post");
      } else {
        setPostedIds((prev) => new Set(prev).add(confirmPost.id));
        setConfirmPost(null);
      }
    } catch {
      setPostError("Something went wrong. Try again.");
    } finally {
      setPosting(false);
    }
  }

  return (
    <>
      {/* Confirm Dialog */}
      {confirmPost && (
        <ConfirmDialog
          post={confirmPost}
          onConfirm={handlePost}
          onCancel={() => { setConfirmPost(null); setPostError(null); }}
          posting={posting}
        />
      )}

      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="font-bold text-2xl text-theme">Today's suggestions</h1>
            <p className="text-sm text-theme-sec mt-0.5">
              Tailored for <span className="font-medium text-theme">{niche}</span>
            </p>
          </div>
          <button
            onClick={() => fetchSuggestions(niche)}
            disabled={loading}
            className="flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium border border-theme text-theme-sec hover:text-theme hover:bg-theme-subtle transition-all disabled:opacity-40"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={loading ? "animate-spin" : ""}>
              <path d="M21 12a9 9 0 1 1-6.219-8.56" />
            </svg>
            Refresh
          </button>
        </div>

        {/* Post error */}
        {postError && (
          <div className="mb-4 px-4 py-3 rounded-xl text-sm text-brand-coral bg-brand-coral/10 border border-brand-coral/20">
            {postError}
          </div>
        )}

        {/* Loading skeleton */}
        {loading && (
          <div className="flex flex-col gap-4">
            {[...Array(5)].map((_, i) => (
              <div key={i} className="card p-5 animate-pulse">
                <div className="h-3 bg-theme-muted/30 rounded w-16 mb-4" />
                <div className="h-4 bg-theme-muted/30 rounded w-full mb-2" />
                <div className="h-4 bg-theme-muted/30 rounded w-3/4 mb-4" />
                <div className="h-3 bg-theme-muted/20 rounded w-1/2" />
              </div>
            ))}
          </div>
        )}

        {/* Posts */}
        {!loading && posts.length > 0 && (
          <div className="flex flex-col gap-4">
            {posts.map((post) => (
              <div key={post.id} className={`card p-5 group transition-opacity ${postedIds.has(post.id) ? "opacity-50" : ""}`}>
                {/* Type badge + likes */}
                <div className="flex items-center justify-between mb-3">
                  <span className={`text-[10px] font-semibold uppercase tracking-wider px-2.5 py-1 rounded-full ${TYPE_COLORS[post.type] ?? "bg-theme-subtle text-theme-sec"}`}>
                    {post.type.replace("-", " ")}
                  </span>
                  <span className="text-xs text-theme-muted flex items-center gap-1">
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
                    </svg>
                    ~{post.estimatedLikes.toLocaleString()} likes
                  </span>
                </div>

                {/* Content */}
                <p className="text-sm text-theme leading-relaxed mb-3">{post.content}</p>

                {/* Hook */}
                <p className="text-xs text-theme-muted border-t border-theme pt-3 mb-4">
                  💡 {post.hook}
                </p>

                {/* Actions */}
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => copyPost(post)}
                    className="flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-full border border-theme text-theme-sec hover:text-theme hover:bg-theme-subtle transition-all"
                  >
                    {copied === post.id ? (
                      <>
                        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M20 6 9 17l-5-5" /></svg>
                        Copied
                      </>
                    ) : (
                      <>
                        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="9" y="9" width="13" height="13" rx="2" /><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" /></svg>
                        Copy
                      </>
                    )}
                  </button>

                  {postedIds.has(post.id) ? (
                    <span className="flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-full bg-brand-green/10 text-brand-green">
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M20 6 9 17l-5-5" /></svg>
                      Posted
                    </span>
                  ) : (
                    <button
                      onClick={() => setConfirmPost(post)}
                      className="flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-full transition-all hover:opacity-80"
                      style={{ background: "var(--fg)", color: "var(--bg)" }}
                    >
                      <svg width="12" height="12" viewBox="0 0 1200 1227" fill="currentColor">
                        <path d="M714.163 519.284 1160.89 0h-105.86L667.137 450.887 357.328 0H0l468.492 681.821L0 1226.37h105.866l409.625-476.152 327.181 476.152H1200L714.137 519.284z" />
                      </svg>
                      Post to X
                    </button>
                  )}

                  <button className="ml-auto text-xs text-theme-muted hover:text-brand-coral transition-colors">
                    Discard
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Empty state */}
        {!loading && posts.length === 0 && (
          <div className="text-center py-20">
            <p className="text-theme-muted text-sm mb-4">No suggestions yet.</p>
            <button
              onClick={() => fetchSuggestions(niche)}
              className="px-6 py-2.5 rounded-full text-sm font-medium hover:opacity-80 transition-opacity"
              style={{ background: "var(--fg)", color: "var(--bg)" }}
            >
              Generate suggestions
            </button>
          </div>
        )}
      </div>
    </>
  );
}