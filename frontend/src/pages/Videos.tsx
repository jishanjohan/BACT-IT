import { useEffect, useState } from "react";
import { VideoGrid } from "@/components/MediaCards";
import { videos } from "@/lib/media-data";

const API = "https://bact-it.vercel.app/api";

type ApiVideo = { video_id: string; title: string; youtube_url: string; description: string };

export const youtubeId = (url: string) =>
  url.match(/(?:v=|youtu\.be\/|embed\/|shorts\/)([\w-]{11})/)?.[1] ?? "";

export default function Videos() {
  const [items, setItems] = useState<ApiVideo[]>([]);

  useEffect(() => {
    fetch(`${API}/media/videos`)
      .then((r) => (r.ok ? r.json() : []))
      .then(setItems)
      .catch(() => {});
  }, []);

  return (
    <div data-testid="videos-page">
      <section
        style={{
          background: "linear-gradient(135deg, #0b2345 0%, #0e3a6b 60%, #00658f 100%)",
          color: "#fff",
          padding: "96px 0 72px",
          textAlign: "center",
        }}
      >
        <div className="page-container" style={{ maxWidth: 820, margin: "0 auto" }}>
          <span style={{ fontSize: ".8rem", fontWeight: 700, letterSpacing: ".1em", textTransform: "uppercase", color: "#5fd4ff" }}>
            BACT IT Videos
          </span>
          <h1 style={{ fontSize: "clamp(1.9rem, 4vw, 3rem)", margin: "14px 0", color: "#fff" }}>
            Career Guidance &amp; Training Videos
          </h1>
          <p style={{ color: "rgba(255,255,255,.85)", margin: 0 }}>
            Watch practical tips on IT careers, training and technology.
          </p>
        </div>
      </section>

      <section className="page-container" style={{ padding: "48px 0 80px" }}>
        {items.length > 0 ? (
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(320px,1fr))", gap: 24 }}>
            {items.map((v) => (
              <article
                key={v.video_id}
                style={{ background: "#fff", border: "1px solid #e2e8f0", borderRadius: 16, overflow: "hidden", boxShadow: "0 4px 14px rgba(15,23,42,.06)" }}
              >
                <div style={{ position: "relative", paddingTop: "56.25%" }}>
                  <iframe
                    src={`https://www.youtube.com/embed/${youtubeId(v.youtube_url)}`}
                    title={v.title}
                    allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    loading="lazy"
                    style={{ position: "absolute", inset: 0, width: "100%", height: "100%", border: 0 }}
                  />
                </div>
                <div style={{ padding: 18 }}>
                  <h3 style={{ margin: "0 0 6px", fontSize: 18, color: "#0b2345" }}>{v.title}</h3>
                  {v.description && <p style={{ margin: 0, color: "#64748b", fontSize: 14, lineHeight: 1.6 }}>{v.description}</p>}
                </div>
              </article>
            ))}
          </div>
        ) : (
          <VideoGrid items={videos} />
        )}
      </section>
    </div>
  );
}