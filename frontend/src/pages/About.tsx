import { useEffect, useRef, useState } from "react";
import { ShieldCheck, Cpu, Users, Clock, Award, Headphones } from "lucide-react";
import { Link } from "react-router-dom";
import AboutMedia from "../components/AboutMedia";
import AboutFoundation from "../components/AboutFoundation";
import AboutLeaders from "../components/AboutLeaders";

const stats = [
  { value: 15, label: "Corporate Trainings" },
  { value: 10, label: "Companies Served" },
  { value: 10, label: "Software Products" },
];

const reasons = [
  { icon: Cpu, title: "Custom software with AI", text: "Solutions built around your business, with smart AI features." },
  { icon: ShieldCheck, title: "Security first", text: "Every solution is designed with cybersecurity in mind." },
  { icon: Users, title: "Expert team", text: "Experienced developers, engineers and certified trainers." },
  { icon: Award, title: "Professional IT training", text: "Industry-standard courses from basics to advanced certifications." },
  { icon: Clock, title: "On-time delivery", text: "Clear plans, regular updates and delivery when promised." },
  { icon: Headphones, title: "24/7 support", text: "We stay with you after launch, whenever you need us." },
];

function CountUp({ to }: { to: number }) {
  const [n, setN] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      obs.disconnect();
      let cur = 0;
      const t = setInterval(() => {
        cur += 1;
        setN(cur);
        if (cur >= to) clearInterval(t);
      }, 1200 / to);
    });
    obs.observe(el);
    return () => obs.disconnect();
  }, [to]);
  return <span ref={ref}>{n}</span>;
}

const card: React.CSSProperties = {
  background: "#fff",
  border: "1px solid #e2e8f0",
  borderRadius: 14,
  padding: 24,
  boxShadow: "0 4px 14px rgba(15,23,42,0.06)",
};

const wrap: React.CSSProperties = { maxWidth: 1150, margin: "0 auto", padding: "0 20px" };

export default function About() {
  return (
    <div data-testid="about-page">
      {/* Hero */}
      <section
        className="about-hero"
        style={{
          backgroundImage:
            "linear-gradient(rgba(15,23,42,0.78),rgba(30,58,138,0.78)), url('https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=1600&q=80')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          color: "#fff",
          padding: "110px 20px 90px",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          textAlign: "center",
        }}
      >
        <div style={{ fontSize: 13, letterSpacing: 2, opacity: 0.85 }}>ABOUT BACT IT · SINCE 2022</div>
        <h1 style={{ fontSize: 42, margin: "14px auto", maxWidth: 820 }}>
          Technology with purpose, built around your needs.
        </h1>
        <p style={{ maxWidth: 720, margin: "0 auto", lineHeight: 1.7, opacity: 0.92, textAlign: "center" }}>
          BACT IT (Business Application &amp; Communication Technology) is a global technology company headquartered
          in Dhaka, Bangladesh, with offices in Sydney, Australia and New York, USA. We deliver custom software with AI
          features, AI solutions, digital solutions, cybersecurity and professional IT training.
        </p>
        <div style={{ marginTop: 28, display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
          <Link
            to="/services"
            style={{ background: "#f59e0b", color: "#0f172a", padding: "12px 24px", borderRadius: 10, fontWeight: 700, textDecoration: "none" }}
          >
            Explore Services
          </Link>
          <Link
            to="/contact"
            style={{ border: "2px solid #fff", color: "#fff", padding: "10px 22px", borderRadius: 10, fontWeight: 700, textDecoration: "none" }}
          >
            Start a Consultation
          </Link>
        </div>
      </section>

      {/* Stats */}
      <section style={{ padding: "50px 0", background: "#f8fafc" }}>
        <div style={{ ...wrap, display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(200px,1fr))", gap: 18 }}>
          {stats.map((s) => (
            <div key={s.label} style={{ ...card, textAlign: "center" }}>
              <div style={{ fontSize: 40, fontWeight: 800, color: "#2563eb" }}>
                <CountUp to={s.value} />+
              </div>
              <div style={{ color: "#475569", fontWeight: 600 }}>{s.label}</div>
            </div>
          ))}
          <div style={{ ...card, textAlign: "center" }}>
            <div style={{ fontSize: 40, fontWeight: 800, color: "#2563eb" }}>24/7</div>
            <div style={{ color: "#475569", fontWeight: 600 }}>Support</div>
          </div>
        </div>
      </section>

      {/* Why choose */}
      <section style={{ padding: "60px 0" }}>
        <div style={wrap}>
          <h2 style={{ fontSize: 30, textAlign: "center", color: "#0f172a" }}>Why choose BACT IT</h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(300px,1fr))", gap: 18, marginTop: 28 }}>
            {reasons.map(({ icon: Icon, title, text }) => (
              <div key={title} style={card}>
                <div style={{ width: 48, height: 48, borderRadius: 12, background: "#eff6ff", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <Icon size={24} color="#2563eb" />
                </div>
                <h3 style={{ margin: "14px 0 6px", fontSize: 18, color: "#0f172a" }}>{title}</h3>
                <p style={{ margin: 0, color: "#64748b", lineHeight: 1.6 }}>{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Foundation, Mission & Vision, Core Values */}
      <AboutFoundation />

      {/* Leadership */}
      <AboutLeaders />

      {/* Blog & Videos */}
      <AboutMedia />
    </div>
  );
}