import { useEffect, useState } from "react";
import { useBlogs } from "@/lib/use-blogs";
import { youtubeId } from "@/pages/Videos";

const API = "https://bact-it.vercel.app/api";

const card: React.CSSProperties = {
  background: "#fff",
  border: "1px solid #e2e8f0",
  borderRadius: 14,
  overflow: "hidden",
  boxShadow: "0 4px 14px rgba(15,23,42,0.06)",
  textDecoration: "none",
  color: "inherit",
  display: "block",
};

const grid: React.CSSProperties = { display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(280px,1fr))", gap: 20 };

function Header({ title, link }: { title: string; link: string }) {
  return (
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
      <h2 style={{ fontSize: 28, margin: 0, color: "#0f172a" }}>{title}</h2>
      <a href={link} style={{ color: "#2563eb", fontWeight: 700, textDecoration: "none" }}>View all →</a>
    </div>
  );
}

export default function AboutMedia() {
  const blogs = useBlogs();
  const [videos, setVideos] = useState<any[]>([]);

  useEffect(() => {
    fetch(`${API}/media/videos`)
      .then((r) => (r.ok ? r.json() : []))
      .then(setVideos)
      .catch(() => {});
  }, []);

  return (
    <section style={{ background: "#f8fafc", padding: "60px 20px" }}>
      <div style={{ maxWidth: 1150, margin: "0 auto" }}>
        <Header title="Latest from our Blog" link="/blog" />
        <div style={grid}>
          {blogs.slice(0, 3).map((b) => (
            <a key={b.slug} href={`/blog/${b.slug}`} style={card}>
              {b.image && <img src={b.image} alt={b.title} style={{ width: "100%", height: 170, objectFit: "cover" }} />}
              <div style={{ padding: 18 }}>
                <h3 style={{ margin: "0 0 8px", fontSize: 18, color: "#0f172a" }}>{b.title}</h3>
                <p style={{ margin: 0, color: "#64748b", fontSize: 14, lineHeight: 1.6 }}>{b.excerpt || ""}</p>
              </div>
            </a>
          ))}
        </div>

        <div style={{ height: 50 }} />

        <Header title="Videos" link="/videos" />
        {videos.length === 0 ? (
          <div style={{ ...card, padding: 30, textAlign: "center", color: "#64748b" }}>
            New training videos are coming soon. Stay tuned!
          </div>
        ) : (
          <div style={grid}>
            {videos.slice(0, 3).map((v) => (
              <a key={v.video_id} href="/videos" style={card}>
                <img
                  src={`https://img.youtube.com/vi/${youtubeId(v.youtube_url)}/hqdefault.jpg`}
                  alt={v.title}
                  style={{ width: "100%", height: 170, objectFit: "cover" }}
                />
                <div style={{ padding: 18 }}>
                  <h3 style={{ margin: 0, fontSize: 18, color: "#0f172a" }}>▶ {v.title}</h3>
                </div>
              </a>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}