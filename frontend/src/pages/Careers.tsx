import { useState } from "react";
import { GraduationCap, TrendingUp, Users, Award, Globe, HeartHandshake, Rocket, Laptop, MapPin, Briefcase, Mail, ChevronDown } from "lucide-react";

const EMAIL = "career@bactit.com";

const wrap = { maxWidth: 1150, margin: "0 auto", padding: "0 20px" };
const label = { textAlign: "center" as const, color: "#f59e0b", fontWeight: 700, letterSpacing: 2, fontSize: 13, textTransform: "uppercase" as const, margin: 0 };
const h2 = (dark = false) => ({ fontSize: 30, textAlign: "center" as const, margin: "8px 0 0", color: dark ? "#fff" : "#0f172a" });
const card = { background: "#fff", border: "1px solid #e2e8f0", borderRadius: 14, padding: 24, boxShadow: "0 4px 14px rgba(15,23,42,0.06)" };
const btn = { display: "inline-flex", alignItems: "center", gap: 8, background: "#f59e0b", color: "#0f172a", padding: "11px 22px", borderRadius: 10, fontWeight: 700, textDecoration: "none", border: "none", cursor: "pointer", fontSize: 15 };
const btnOutline = { ...btn, background: "transparent", color: "#fff", border: "2px solid rgba(255,255,255,0.6)", padding: "9px 18px" };

const benefits = [
  { icon: GraduationCap, title: "Continuous learning", text: "Free access to our professional IT training and regular skill-building sessions." },
  { icon: TrendingUp, title: "Career growth", text: "Clear growth paths, performance reviews and fast promotion for strong performers." },
  { icon: Users, title: "Great work environment", text: "A friendly, supportive team where your ideas are heard and valued." },
  { icon: Award, title: "Attractive benefits", text: "Competitive salary, sales incentives, festival bonuses and performance rewards." },
  { icon: Globe, title: "Global exposure", text: "Work with clients and teams across Bangladesh, Australia and the USA." },
  { icon: Rocket, title: "Future-ready skills", text: "Hands-on experience with AI, software, cybersecurity and modern IT solutions." },
  { icon: HeartHandshake, title: "Long-term security", text: "We invest in people who grow with us and build careers, not just jobs." },
  { icon: Laptop, title: "Modern tools", text: "The tools, technology and support you need to do your best work." },
];

const jobs = [
  {
    title: "International Sales & Marketing Officer",
    location: "Dhaka / Remote",
    type: "Full-time",
    text: "Promote BACT IT's software, AI and IT services to clients in Australia, the USA and other international markets.",
    duties: [
      "Find and approach potential clients in Australia, the USA and other international markets",
      "Run online outreach through LinkedIn, email and other digital channels",
      "Present our services, prepare proposals and follow up on leads",
      "Build long-term relationships with international clients",
      "Meet monthly sales and lead-generation targets",
    ],
    reqs: [
      "Bachelor's degree in any discipline (Business or IT preferred)",
      "Excellent spoken and written English",
      "Experience in international or B2B sales is a plus",
      "Comfortable working across different time zones",
    ],
  },
  {
    title: "Software Sales & Marketing Officer",
    location: "Dhaka, Bangladesh",
    type: "Full-time",
    text: "Sell our custom software, ERP, CRM, HRM and AI solutions to local businesses and organizations.",
    duties: [
      "Identify businesses that need ERP, CRM, HRM, POS and custom software",
      "Visit clients, understand their needs and give product demos",
      "Prepare quotations and proposals with the technical team",
      "Follow up and close deals",
      "Keep good relations with existing clients for repeat business",
    ],
    reqs: [
      "Bachelor's degree in Business, IT or a related field",
      "Good communication and presentation skills",
      "Basic understanding of software products",
      "Software sales experience is preferred",
    ],
  },
  {
    title: "Training Sales & Marketing Officer",
    location: "Dhaka, Bangladesh",
    type: "Full-time",
    text: "Market our professional IT training programs to students, professionals and corporate clients.",
    duties: [
      "Promote our IT training courses to students and working professionals",
      "Approach companies for corporate training programs",
      "Counsel interested learners and help them choose the right course",
      "Organize seminars, workshops and university campaigns",
      "Reach enrollment targets",
    ],
    reqs: [
      "Bachelor's degree in any discipline",
      "Strong communication and counseling skills",
      "Interest in IT and education",
      "Experience in training or education sales is a plus",
    ],
  },
  {
    title: "ICT Infrastructure Solution Sales & Marketing Officer",
    location: "Dhaka, Bangladesh",
    type: "Full-time",
    text: "Sell networking, data center, server and cybersecurity solutions to corporate and institutional clients.",
    duties: [
      "Promote networking, server, data center and cybersecurity solutions",
      "Meet corporate, bank and institutional clients to understand their needs",
      "Work with engineers to prepare technical proposals and BOQs",
      "Take part in tenders and RFPs",
      "Close deals and manage client relationships",
    ],
    reqs: [
      "Bachelor's degree in CSE, EEE, IT or Business",
      "Basic knowledge of networking and IT infrastructure",
      "Good negotiation and communication skills",
      "ICT solution sales experience is preferred",
    ],
  },
  {
    title: "Infrastructure Solution Executive",
    location: "Dhaka, Bangladesh",
    type: "Full-time",
    text: "Support clients with planning, proposals and delivery of IT infrastructure solutions.",
    duties: [
      "Understand client requirements for network, server and security setups",
      "Help design solutions and prepare technical documents",
      "Coordinate with vendors and the delivery team",
      "Support installation, testing and handover",
      "Provide after-sales technical support",
    ],
    reqs: [
      "Bachelor's degree in CSE, EEE or IT",
      "Knowledge of networking, servers and basic security",
      "Certifications like CCNA or similar are a plus",
      "Good problem-solving skills",
    ],
  },
];

const steps = [
  { title: "Send your CV", text: `Email your CV to ${EMAIL} with the position name in the subject.` },
  { title: "Shortlisting", text: "Our HR team reviews your profile and contacts shortlisted candidates." },
  { title: "Interview", text: "Meet our team in a friendly interview, in person or online." },
  { title: "Welcome aboard", text: "Receive your offer and start your journey with BACT IT." },
];

const mail = (subject: string) => `mailto:${EMAIL}?subject=${encodeURIComponent("Application: " + subject)}`;

function JobCard({ j }: { j: (typeof jobs)[number] }) {
  const [open, setOpen] = useState(false);
  const list = (title: string, items: string[]) => (
    <div style={{ flex: "1 1 300px" }}>
      <h4 style={{ margin: "0 0 8px", color: "#f59e0b", fontSize: 15 }}>{title}</h4>
      <ul style={{ margin: 0, paddingLeft: 20, lineHeight: 1.7, opacity: 0.88 }}>
        {items.map((x) => <li key={x}>{x}</li>)}
      </ul>
    </div>
  );
  return (
    <div style={{ background: "rgba(255,255,255,0.08)", borderRadius: 14, padding: 22 }}>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 16, alignItems: "center", justifyContent: "space-between" }}>
        <div style={{ flex: "1 1 420px" }}>
          <h3 style={{ margin: 0, fontSize: 19 }}>{j.title}</h3>
          <div style={{ display: "flex", gap: 18, flexWrap: "wrap", marginTop: 8, color: "#f59e0b", fontSize: 14, fontWeight: 600 }}>
            <span style={{ display: "inline-flex", alignItems: "center", gap: 6 }}><MapPin size={15} /> {j.location}</span>
            <span style={{ display: "inline-flex", alignItems: "center", gap: 6 }}><Briefcase size={15} /> {j.type}</span>
          </div>
          <p style={{ margin: "10px 0 0", opacity: 0.85, lineHeight: 1.6 }}>{j.text}</p>
        </div>
        <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
          <button onClick={() => setOpen(!open)} style={btnOutline}>
            {open ? "Hide details" : "View details"}
            <ChevronDown size={16} style={{ transform: open ? "rotate(180deg)" : "none", transition: "0.2s" }} />
          </button>
          <a href={mail(j.title)} style={btn}>Apply Now</a>
        </div>
      </div>
      {open && (
        <div style={{ display: "flex", flexWrap: "wrap", gap: 24, marginTop: 18, paddingTop: 18, borderTop: "1px solid rgba(255,255,255,0.15)" }}>
          {list("Responsibilities", j.duties)}
          {list("Requirements", j.reqs)}
        </div>
      )}
    </div>
  );
}

export default function Careers() {
  return (
    <div data-testid="careers-page">
      {/* Hero */}
      <section style={{ backgroundImage: "linear-gradient(rgba(15,23,42,0.8),rgba(30,58,138,0.8)), url('https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=1600&q=80')", backgroundSize: "cover", backgroundPosition: "center", color: "#fff", padding: "110px 20px 90px", textAlign: "center" }}>
        <div style={{ fontSize: 13, letterSpacing: 2, opacity: 0.85 }}>CAREERS AT BACT IT</div>
        <h1 style={{ fontSize: 42, margin: "14px auto", maxWidth: 820 }}>Build your future with us.</h1>
        <p style={{ maxWidth: 700, margin: "0 auto", lineHeight: 1.7, opacity: 0.92 }}>
          Join a growing global technology company and work on software, AI, cybersecurity, IT infrastructure and professional training.
        </p>
        <a href="#positions" style={{ ...btn, marginTop: 28 }}>View Open Positions</a>
      </section>

      {/* Why work with us */}
      <section style={{ padding: "60px 0" }}>
        <div style={wrap}>
          <p style={label}>Why BACT IT</p>
          <h2 style={h2()}>Why Work With Us</h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(250px,1fr))", gap: 18, marginTop: 28 }}>
            {benefits.map(({ icon: Icon, title, text }) => (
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

      {/* Open positions */}
      <section id="positions" style={{ padding: "60px 0", background: "linear-gradient(135deg,#0f172a,#1e3a8a)", color: "#fff" }}>
        <div style={wrap}>
          <p style={label}>Join the team</p>
          <h2 style={h2(true)}>Open Positions</h2>
          <div style={{ display: "grid", gap: 16, marginTop: 28 }}>
            {jobs.map((j) => <JobCard key={j.title} j={j} />)}
          </div>
        </div>
      </section>

      {/* Internship */}
      <section style={{ padding: "60px 0", background: "#fff" }}>
        <div style={{ ...wrap, maxWidth: 900 }}>
          <div style={{ ...card, borderTop: "4px solid #f59e0b", textAlign: "center", padding: 34 }}>
            <p style={label}>For students &amp; fresh graduates</p>
            <h2 style={h2()}>Internship Program</h2>
            <p style={{ color: "#475569", lineHeight: 1.7, margin: "14px auto 22px", maxWidth: 680 }}>
              Start your career with real projects in sales, marketing, software and IT. Learn from experienced professionals,
              build practical skills and get a chance to join our team full-time.
            </p>
            <a href={mail("Internship")} style={btn}>Apply for Internship</a>
          </div>
        </div>
      </section>

      {/* Application process */}
      <section style={{ padding: "60px 0", background: "#eff6ff" }}>
        <div style={wrap}>
          <p style={label}>How to apply</p>
          <h2 style={h2()}>Application Process</h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(240px,1fr))", gap: 18, marginTop: 28 }}>
            {steps.map((s, i) => (
              <div key={s.title} style={card}>
                <div style={{ color: "#f59e0b", fontWeight: 800 }}>0{i + 1}</div>
                <h3 style={{ margin: "8px 0", fontSize: 18, color: "#0f172a" }}>{s.title}</h3>
                <p style={{ margin: 0, color: "#475569", lineHeight: 1.6 }}>{s.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CV by email */}
      <section style={{ padding: "60px 20px", textAlign: "center", background: "linear-gradient(135deg,#0f172a,#1e3a8a)", color: "#fff" }}>
        <h2 style={h2(true)}>Don't see the right role?</h2>
        <p style={{ opacity: 0.88, lineHeight: 1.7, margin: "12px auto 24px", maxWidth: 620 }}>
          We're always looking for talented people. Send your CV and we'll contact you when a suitable position opens.
        </p>
        <a href={mail("General Application")} style={btn}><Mail size={18} /> {EMAIL}</a>
      </section>
    </div>
  );
}