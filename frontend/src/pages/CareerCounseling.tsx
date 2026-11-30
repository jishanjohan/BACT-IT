import { useState } from "react";
import { courseGuides } from "../lib/career-courses";
import { careerPaths } from "../lib/career-paths";

const box: React.CSSProperties = {
  background: "#ffffff",
  border: "1px solid #e2e8f0",
  borderRadius: 14,
  padding: 22,
  boxShadow: "0 4px 14px rgba(15,23,42,0.06)",
};

function List({ title, items }: { title: string; items: string[] }) {
  return (
    <div style={{ marginTop: 12 }}>
      <div style={{ fontWeight: 700, color: "#0f172a", fontSize: 14 }}>{title}</div>
      <ul style={{ margin: "6px 0 0 18px", color: "#475569", fontSize: 14, lineHeight: 1.7 }}>
        {items.map((i) => (
          <li key={i}>{i}</li>
        ))}
      </ul>
    </div>
  );
}

export default function CareerCounseling() {
  const [openCourse, setOpenCourse] = useState<string | null>(courseGuides[0].id);
  const groups = Array.from(new Set(careerPaths.map((c) => c.group)));
  const [group, setGroup] = useState(groups[0]);

  return (
    <div style={{ background: "#f8fafc", minHeight: "100vh" }}>
      <section
        style={{
          backgroundImage: "linear-gradient(rgba(15,23,42,0.8),rgba(30,58,138,0.8)), url('https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=1600&q=80')", backgroundSize: "cover", backgroundPosition: "center",
          color: "#fff",
          padding: "80px 20px 60px",
          textAlign: "center",
        }}
      >
        <div style={{ fontSize: 13, letterSpacing: 2, opacity: 0.8 }}>BACT IT · CAREER COUNSELING</div>
        <h1 style={{ fontSize: 40, margin: "12px 0" }}>Build Your Career in IT</h1>
        <p style={{ maxWidth: 680, margin: "0 auto", opacity: 0.9, lineHeight: 1.7 }}>
          Find the right course, see where it can take you, and follow a clear roadmap to
          become a cybersecurity expert, developer, cloud architect, AI engineer and more.
        </p>
        <a
          href="/contact"
          style={{
            display: "inline-block",
            marginTop: 24,
            background: "#f59e0b",
            color: "#0f172a",
            padding: "12px 26px",
            borderRadius: 10,
            fontWeight: 700,
            textDecoration: "none",
          }}
        >
          Book Free Career Counseling
        </a>
      </section>

      <div style={{ maxWidth: 1150, margin: "0 auto", padding: "50px 20px" }}>
        <h2 style={{ fontSize: 30, color: "#0f172a", marginBottom: 6 }}>Course Guide</h2>
        <p style={{ color: "#64748b", marginBottom: 24 }}>
          Click a course to see what you need first, what you can do after, where you can work,
          and what to learn next.
        </p>

        <div style={{ display: "grid", gap: 14 }}>
          {courseGuides.map((c) => {
            const open = openCourse === c.id;
            return (
              <div key={c.id} style={box}>
                <button
                  onClick={() => setOpenCourse(open ? null : c.id)}
                  style={{
                    width: "100%",
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    background: "none",
                    border: "none",
                    cursor: "pointer",
                    textAlign: "left",
                    padding: 0,
                  }}
                >
                  <span>
                    <span style={{ fontSize: 19, fontWeight: 700, color: "#0f172a" }}>{c.name}</span>
                    <span style={{ marginLeft: 10, color: "#2563eb", fontSize: 14 }}>{c.includes}</span>
                  </span>
                  <span style={{ fontSize: 22, color: "#2563eb" }}>{open ? "−" : "+"}</span>
                </button>
                {open && (
                  <div
                    style={{
                      display: "grid",
                      gridTemplateColumns: "repeat(auto-fit,minmax(230px,1fr))",
                      gap: 10,
                      marginTop: 8,
                    }}
                  >
                    <List title="Before you start" items={c.prerequisites} />
                    <List title="After the course you can" items={c.afterCourse} />
                    <List title="Where you can work" items={c.jobs} />
                    <List title="Next advanced courses" items={c.nextCourses} />
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <h2 style={{ fontSize: 30, color: "#0f172a", margin: "60px 0 6px" }}>Career Roadmaps</h2>
        <p style={{ color: "#64748b", marginBottom: 20 }}>
          Choose a field to see how to become a professional, step by step.
        </p>

        <div style={{ display: "flex", flexWrap: "wrap", gap: 10, marginBottom: 24 }}>
          {groups.map((g) => (
            <button
              key={g}
              onClick={() => setGroup(g)}
              style={{
                padding: "10px 18px",
                borderRadius: 999,
                border: "1px solid #2563eb",
                background: group === g ? "#2563eb" : "#fff",
                color: group === g ? "#fff" : "#2563eb",
                fontWeight: 600,
                cursor: "pointer",
              }}
            >
              {g}
            </button>
          ))}
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit,minmax(320px,1fr))",
            gap: 18,
          }}
        >
          {careerPaths
            .filter((p) => p.group === group)
            .map((p) => (
              <div key={p.id} style={box}>
                <h3 style={{ margin: 0, fontSize: 19, color: "#0f172a" }}>{p.title}</h3>
                <p style={{ color: "#475569", fontSize: 14, lineHeight: 1.6 }}>{p.whatTheyDo}</p>
                <div style={{ fontWeight: 700, color: "#0f172a", fontSize: 14 }}>How to become one</div>
                <ol style={{ margin: "6px 0 0 18px", color: "#475569", fontSize: 14, lineHeight: 1.7 }}>
                  {p.steps.map((s) => (
                    <li key={s}>{s}</li>
                  ))}
                </ol>
                <List title="Certifications" items={p.certifications} />
                <div
                  style={{
                    marginTop: 14,
                    background: "#eff6ff",
                    borderRadius: 10,
                    padding: 12,
                    fontSize: 14,
                    color: "#1e3a8a",
                  }}
                >
                  <b>Future: </b>
                  {p.future}
                </div>
              </div>
            ))}
        </div>

        <div style={{ ...box, marginTop: 50, textAlign: "center", color: "#fff", padding: "60px 22px", backgroundImage: "linear-gradient(rgba(15,23,42,0.75),rgba(30,58,138,0.75)), url('https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=1600&q=80')", backgroundSize: "cover", backgroundPosition: "center" }}>
          <h3 style={{ marginTop: 0, color: "#0f172a" }}>Not sure which path is right for you?</h3>
          <p style={{ color: "#64748b" }}>Talk to our career counselors. We will help you choose.</p>
          <a
            href="/contact"
            style={{
              display: "inline-block",
              background: "#2563eb",
              color: "#fff",
              padding: "12px 26px",
              borderRadius: 10,
              fontWeight: 700,
              textDecoration: "none",
            }}
          >
            Contact Us
          </a>
        </div>
      </div>
    </div>
  );
}