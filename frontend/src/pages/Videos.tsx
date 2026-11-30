import { VideoGrid } from "@/components/MediaCards";
import { videos } from "@/lib/media-data";

export default function Videos() {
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
      <section className="page-container" style={{ paddingBottom: 80 }}>
        <VideoGrid items={videos} />
      </section>
    </div>
  );
}