const wrap = { maxWidth: 1200, margin: "0 auto", padding: "0 24px" };
const label = { textAlign: "center" as const, color: "#f59e0b", fontWeight: 700, letterSpacing: 2, fontSize: 13, textTransform: "uppercase" as const, margin: 0 };
const grid = { display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(240px,1fr))", gap: 18, marginTop: 28 };

const identity = [
  { title: "Build", color: "#60a5fa", text: "We design and develop custom software, websites and AI-powered solutions that fit the way your business works. From idea to launch, we turn your goals into reliable digital products." },
  { title: "Protect", color: "#34d399", text: "Security is built into everything we do. Through cybersecurity services, VAPT and strong IT infrastructure, we keep your systems, data and customers safe from evolving threats." },
  { title: "Empower", color: "#f59e0b", text: "We share what we know. Our professional IT training prepares students and corporate teams with real, job-ready skills to lead the technology of tomorrow." },
];

const values = [
  { title: "Trust before sales", text: "We earn your trust first. The business follows." },
  { title: "Client is our first priority", text: "Your goals guide every decision we make." },
  { title: "24/7 support", text: "Our team is here whenever you need us." },
  { title: "Fair price, premium service", text: "Top-quality work at a price that makes sense." },
  { title: "Long-term partnership", text: "We grow with you, well beyond the first project." },
  { title: "Expert consulting", text: "Honest advice to find the right solution for your business." },
];

const strong = { color: "#0f172a" };

export default function AboutFoundation() {
  return (
    <>
      {/* 1. Operational Identity — navy */}
      <section style={{ padding: "60px 0", background: "linear-gradient(135deg,#0f172a,#1e3a8a)", color: "#fff" }}>
        <div style={wrap}>
          <p style={label}>Foundation</p>
          <h2 style={{ fontSize: 30, textAlign: "center", margin: "8px 0 0" }}>Our Operational Identity</h2>
          <div style={grid}>
            {identity.map((c, i) => (
              <div key={c.title} style={{ background: "rgba(255,255,255,0.08)", borderRadius: 14, padding: 22 }}>
                <div style={{ color: "#f59e0b", fontWeight: 800 }}>0{i + 1}</div>
                <h3 style={{ margin: "8px 0", fontSize: 20, fontWeight: 800, color: c.color }}>{c.title}</h3>
                <p style={{ margin: 0, opacity: 0.85, lineHeight: 1.6 }}>{c.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 2. Mission & Vision — white */}
      <section style={{ padding: "60px 0", background: "#fff" }}>
        <div style={wrap}>
          <p style={label}>Strategic Intent</p>
          <h2 style={{ fontSize: 30, textAlign: "center", margin: "8px 0 0", color: "#0f172a" }}>Mission &amp; Vision</h2>
          <div style={{ ...grid, gridTemplateColumns: "repeat(auto-fit,minmax(300px,1fr))" }}>
            <div style={{ borderRadius: 14, padding: 26, border: "1px solid #e2e8f0", borderTop: "4px solid #1e3a8a", boxShadow: "0 4px 14px rgba(15,23,42,0.06)" }}>
              <h3 style={{ margin: 0, fontSize: 22, color: "#1e3a8a" }}>Our Vision</h3>
              <p style={{ margin: "12px 0 0", color: "#475569", lineHeight: 1.7 }}>
                To be a leading force in shaping the digital future by becoming a{" "}
                <strong style={strong}>trusted and forward-thinking provider of IT education and technology solutions</strong>,
                empowering organizations and individuals to build a{" "}
                <strong style={strong}>skilled, secure, innovative, and digitally enabled society</strong>.
              </p>
            </div>
            <div style={{ borderRadius: 14, padding: 26, border: "1px solid #e2e8f0", borderTop: "4px solid #f59e0b", boxShadow: "0 4px 14px rgba(15,23,42,0.06)" }}>
              <h3 style={{ margin: 0, fontSize: 22, color: "#d97706" }}>Our Mission</h3>
              <p style={{ margin: "12px 0 0", color: "#475569", lineHeight: 1.7 }}>
                To empower individuals and organizations through our <strong style={strong}>services</strong>, enabling them
                to thrive in the digital economy, improve operational efficiency, and contribute to{" "}
                <strong style={strong}>technological advancement in Bangladesh and beyond</strong>.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Core Values — light blue, 3 per row */}
      <section style={{ padding: "60px 0", background: "#eff6ff" }}>
        <div style={wrap}>
          <p style={label}>Foundational Principles</p>
          <h2 style={{ fontSize: 30, textAlign: "center", margin: "8px 0 0", color: "#0f172a" }}>Our Core Values</h2>
          <div style={{ ...grid, gridTemplateColumns: "repeat(auto-fit,minmax(320px,1fr))" }}>
            {values.map((c, i) => (
              <div key={c.title} style={{ background: "#fff", borderRadius: 14, padding: 22, boxShadow: "0 4px 14px rgba(15,23,42,0.06)" }}>
                <div style={{ color: "#f59e0b", fontWeight: 800 }}>0{i + 1}</div>
                <h3 style={{ margin: "8px 0", fontSize: 18, color: "#0f172a" }}>{c.title}</h3>
                <p style={{ margin: 0, color: "#475569", lineHeight: 1.6 }}>{c.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}