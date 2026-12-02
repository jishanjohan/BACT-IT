import { useEffect, useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import LeaderAvatar from "@/components/LeaderAvatar";
import { leadership } from "@/lib/site-data";

const LINES = 6;

function LeaderCard({ leader, index }: { leader: any; index: number }) {
  const [open, setOpen] = useState(false);
  const [isLong, setIsLong] = useState(false);
  const textRef = useRef<HTMLDivElement>(null);
  const paras: string[] = [...leader.bio, ...leader.message];

  useEffect(() => {
    const el = textRef.current;
    if (el && !open) setIsLong(el.scrollHeight > el.clientHeight + 2);
  }, [open]);

  return (
    <div style={{ background: "rgba(255,255,255,0.08)", borderRadius: 14, padding: 24, display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", height: "100%", boxSizing: "border-box" }}>
      <LeaderAvatar leader={leader} testId={`about-leader-${index + 1}-avatar`} />
      <h3 style={{ margin: "14px 0 4px", fontSize: 19 }}>{leader.name}</h3>
      <div style={{ color: "#f59e0b", fontWeight: 700, fontSize: 14 }}>{leader.role}</div>

      {/* same height link row for every card */}
      <div style={{ height: 24, marginTop: 6 }}>
        {leader.link && (
          <a href={leader.link.href} target="_blank" rel="noreferrer" style={{ color: "#93c5fd", fontSize: 14, textDecoration: "none", whiteSpace: "nowrap", display: "inline-flex", alignItems: "center", gap: 4 }}>
            {leader.link.label} <ArrowUpRight size={14} aria-hidden="true" />
          </a>
        )}
      </div>

      <div
        ref={textRef}
        style={{
          marginTop: 10,
          textAlign: "left",
          width: "100%",
          flexGrow: 1,
          opacity: 0.85,
          lineHeight: 1.6,
          fontSize: 15,
          ...(open
            ? {}
            : { display: "-webkit-box", WebkitLineClamp: LINES, WebkitBoxOrient: "vertical" as const, overflow: "hidden", maxHeight: `${LINES * 1.6}em` }),
        }}
      >
        {paras.map((p, i) => (
          <p key={i} style={{ margin: "0 0 10px" }}>{p}</p>
        ))}
      </div>

      <div style={{ width: "100%", textAlign: "left", height: 28, marginTop: 12 }}>
        {(isLong || open) && (
          <button onClick={() => setOpen(!open)} style={{ background: "none", border: "none", color: "#f59e0b", fontWeight: 700, cursor: "pointer", padding: 0, fontSize: 15 }}>
            {open ? "Show less" : "Read more"}
          </button>
        )}
      </div>
    </div>
  );
}

export default function AboutLeaders() {
  return (
    <section id="authority" data-testid="about-leadership-section" style={{ padding: "60px 0", background: "linear-gradient(135deg,#0f172a,#1e3a8a)", color: "#fff" }}>
      <div style={{ maxWidth: 1150, margin: "0 auto", padding: "0 20px" }}>
        <p style={{ textAlign: "center", color: "#f59e0b", fontWeight: 700, letterSpacing: 2, fontSize: 13, textTransform: "uppercase", margin: 0 }}>Leadership</p>
        <h2 style={{ fontSize: 30, textAlign: "center", margin: "8px 0 0" }}>The People Leading BACT IT</h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(240px,1fr))", gap: 18, marginTop: 28, alignItems: "stretch" }}>
          {leadership.map((leader, index) => (
            <LeaderCard key={leader.name} leader={leader} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}