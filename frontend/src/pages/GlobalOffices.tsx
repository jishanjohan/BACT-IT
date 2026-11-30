import { useState } from "react";
import { ArrowUpRight, Mail, MapPin } from "lucide-react";
import { Link } from "react-router-dom";
import PageIntro from "@/components/PageIntro";
import SectionHeading from "@/components/SectionHeading";
import { contactDetails, offices, whatsapp } from "@/lib/site-data";
import { SiWhatsapp } from "@icons-pack/react-simple-icons";

const officeImage =
  "https://images.unsplash.com/photo-1580894899378-92e56886cd4d?auto=format&fit=crop&w=1300&q=85";

type ServiceItem = { name: string; to?: string };
type ServiceGroup = { title: string; to?: string; items: ServiceItem[] };

type CountryContent = {
  slug: string;
  countryNames: string[];
  countryLabel: string;
  city: string;
  eyebrow: string;
  title: string;
  description: string;
  imageAlt: string;
  storyTitle: string;
  storyParagraphs: string[];
  reasons: { title: string; description: string }[];
};

const sw = "/services/software-solutions";
const ai = "/services/ai-solutions";
const cyber = "/services/cybersecurity";

const serviceGroups: ServiceGroup[] = [
  {
    title: "Custom Software with AI Features",
    to: sw,
    items: [
      { name: "ERP Solutions", to: `${sw}/erp-software` },
      { name: "CRM Solutions", to: `${sw}/crm-software` },
      { name: "HRM & HRIS Solutions", to: `${sw}/hrm-hris-software` },
      { name: "Inventory & Warehouse Management", to: `${sw}/inventory-warehouse-management-software` },
      { name: "E-commerce Solutions", to: `${sw}/ecommerce-website-development` },
      { name: "POS & Accounting Software", to: `${sw}/pos-accounting-software` },
      { name: "School & Learning Management Systems", to: `${sw}/school-management-lms-software` },
      { name: "Learning Management Software (LMS)", to: `${sw}/learning-management-system-lms` },
      { name: "Hospital Management Systems", to: `${sw}/hospital-management-software` },
      { name: "Custom Software Development", to: `${sw}/custom-software-development` },
      { name: "Business Intelligence & Data Analytics", to: `${sw}/business-intelligence-data-analytics` },
    ],
  },
  {
    title: "AI Solutions",
    to: ai,
    items: [
      { name: "AI Engineering", to: ai },
      { name: "AI Automation", to: `${ai}/ai-workflow-automation` },
      { name: "AI Agent Development", to: `${ai}/ai-agents-development` },
      { name: "AI Chatbots & Virtual Assistants", to: `${ai}/ai-chatbot-development` },
      { name: "AI Workflow Integration", to: `${ai}/ai-erp-crm-hrm-integration` },
      { name: "Predictive Analytics & Forecasting", to: `${ai}/predictive-analytics-forecasting` },
      { name: "AI-Powered Business Search", to: `${ai}/ai-business-search` },
      { name: "Intelligent Document Processing", to: `${ai}/intelligent-document-processing` },
      { name: "AI Reporting & Summarization", to: `${ai}/ai-reporting-summarization` },
      { name: "AI Business Insights", to: `${ai}/ai-business-insights` },
      { name: "Knowledge Assistants with RAG", to: `${ai}/rag-knowledge-assistant` },
      { name: "AI-Powered Customer Support", to: `${ai}/ai-customer-support` },
      { name: "Data Analytics & Visualization", to: `${ai}/ai-data-analytics-visualization` },
    ],
  },
  {
    title: "Digital Solutions",
    items: [
      { name: "Website Design & Development" },
      { name: "Website Maintenance & Management" },
      { name: "Social Platform Management" },
      { name: "Digital Content & Campaign Management" },
      { name: "Search Engine Optimization (SEO, AEO & GEO)" },
    ],
  },
  {
    title: "Cyber Security Solutions",
    to: cyber,
    items: [
      { name: "Vulnerability Assessment & Penetration Testing (VAPT)", to: cyber },
      { name: "Network Traffic Monitoring", to: cyber },
    ],
  },
  {
    title: "IT Training",
    to: "/courses",
    items: [
      { name: "Networking", to: "/courses/networking-ccna-ccnp-training" },
      { name: "Server Administration", to: "/courses/server-administration-windows-linux-training" },
      { name: "Cybersecurity", to: "/courses/cybersecurity-ceh-chfi-soc-training" },
      { name: "Advanced Certifications", to: "/courses/cissp-cisa-cism-lead-auditor-training" },
      { name: "Data Analytics", to: "/courses/data-analytics-power-bi-excel-training" },
      { name: "Programming", to: "/courses/programming-python-java-c-courses" },
      { name: "Database Administration", to: "/courses/database-administration-training" },
      { name: "Cloud", to: "/courses/cloud-aws-azure-gcp-training" },
      { name: "Microsoft Office", to: "/courses/microsoft-office-training" },
    ],
  },
];

/* ---------- Technologies ---------- */
const dev = (n: string, f: string) => `https://cdn.jsdelivr.net/gh/devicons/devicon/icons/${n}/${n}-${f}.svg`;
const si = (n: string) => `https://cdn.simpleicons.org/${n}`;

type Tech = { name: string; logo: string };
const techGroups: { title: string; items: Tech[] }[] = [
  {
    title: "Frontend",
    items: [
      { name: "React", logo: dev("react", "original") },
      { name: "Next.js", logo: dev("nextjs", "original") },
      { name: "TypeScript", logo: dev("typescript", "original") },
      { name: "JavaScript", logo: dev("javascript", "original") },
      { name: "Vite", logo: dev("vitejs", "original") },
      { name: "Tailwind CSS", logo: dev("tailwindcss", "original") },
      { name: "HTML5", logo: dev("html5", "original") },
      { name: "CSS3", logo: dev("css3", "original") },
      { name: "Flutter", logo: dev("flutter", "original") },
      { name: "React Native", logo: dev("react", "original") },
    ],
  },
  {
    title: "Backend",
    items: [
      { name: "Node.js", logo: dev("nodejs", "original") },
      { name: "Python", logo: dev("python", "original") },
      { name: "FastAPI", logo: dev("fastapi", "original") },
      { name: "Django", logo: dev("django", "plain") },
      { name: "PHP", logo: dev("php", "original") },
      { name: "Laravel", logo: dev("laravel", "original") },
      { name: "Java / Spring Boot", logo: dev("spring", "original") },
      { name: ".NET / C#", logo: dev("csharp", "original") },
    ],
  },
  {
    title: "Database",
    items: [
      { name: "MongoDB", logo: dev("mongodb", "original") },
      { name: "PostgreSQL", logo: dev("postgresql", "original") },
      { name: "MySQL", logo: dev("mysql", "original") },
      { name: "SQL Server", logo: dev("microsoftsqlserver", "original") },
      { name: "Oracle", logo: dev("oracle", "original") },
      { name: "Redis", logo: dev("redis", "original") },
    ],
  },
  {
    title: "Cloud & DevOps",
    items: [
      { name: "AWS", logo: dev("amazonwebservices", "original-wordmark") },
      { name: "Microsoft Azure", logo: dev("azure", "original") },
      { name: "Google Cloud", logo: dev("googlecloud", "original") },
      { name: "Vercel", logo: dev("vercel", "original") },
      { name: "Docker", logo: dev("docker", "original") },
      { name: "Kubernetes", logo: dev("kubernetes", "original") },
      { name: "GitHub Actions", logo: dev("githubactions", "original") },
      { name: "Cloudflare", logo: dev("cloudflare", "original") },
    ],
  },
  {
    title: "AI & Automation",
    items: [
      { name: "OpenAI GPT", logo: si("openai") },
      { name: "Google Gemini", logo: si("googlegemini") },
      { name: "Anthropic Claude", logo: si("anthropic") },
      { name: "LangChain", logo: si("langchain") },
      { name: "n8n", logo: si("n8n") },
      { name: "TensorFlow", logo: dev("tensorflow", "original") },
      { name: "PyTorch", logo: dev("pytorch", "original") },
      { name: "RAG & Vector Databases", logo: si("pinecone") },
    ],
  },
];

const layoutCss = `
.go-grid { display:flex; flex-wrap:wrap; justify-content:center; gap:20px; }
.go-grid > * { flex:0 0 calc(33.333% - 14px); box-sizing:border-box; }
@media (max-width: 960px) { .go-grid > * { flex-basis: calc(50% - 10px); } }
@media (max-width: 620px) { .go-grid > * { flex-basis: 100%; } }
.go-card { background:#fff; border:1px solid #e2e8f0; border-radius:16px; padding:24px;
  box-shadow:0 4px 14px rgba(15,23,42,.06); display:flex; flex-direction:column; transition:transform .2s, box-shadow .2s; }
.go-card:hover { transform:translateY(-4px); box-shadow:0 12px 28px rgba(15,23,42,.12); }
.go-num { color:#2563eb; font-weight:800; font-size:14px; }
.go-card h3 { margin:8px 0 12px; font-size:19px; }
.go-card h3 a { color:#0f172a; text-decoration:none; }
.go-list { list-style:none; padding:0; margin:0; flex:1; }
.go-list li { padding:6px 0; border-bottom:1px dashed #e2e8f0; font-size:14.5px; }
.go-list a, .go-list span { color:#475569; text-decoration:none; }
.go-list a:hover { color:#2563eb; }
.go-more { margin-top:14px; align-self:flex-start; background:none; border:none; color:#2563eb;
  font-weight:700; cursor:pointer; padding:0; font-size:14.5px; }
.go-tech { display:grid; grid-template-columns:repeat(auto-fill,minmax(110px,1fr)); gap:12px; }
.go-chip { display:flex; flex-direction:column; align-items:center; gap:8px; padding:14px 8px;
  border:1px solid #e2e8f0; border-radius:12px; background:#f8fafc; text-align:center; font-size:13px; color:#334155; }
.go-chip img { width:36px; height:36px; object-fit:contain; }
`;

const PREVIEW = 5;

function ServiceCard({ group, index }: { group: ServiceGroup; index: number }) {
  const [open, setOpen] = useState(false);
  const shown = open ? group.items : group.items.slice(0, PREVIEW);
  const extra = group.items.length - PREVIEW;
  return (
    <article className="go-card">
      <span className="go-num">0{index + 1}</span>
      <h3>{group.to ? <Link to={group.to}>{group.title}</Link> : group.title}</h3>
      <ul className="go-list" style={{ minHeight: PREVIEW * 34 }}>
        {shown.map((item) => (
          <li key={item.name}>
            {item.to ? <Link to={item.to}>{item.name}</Link> : <span>{item.name}</span>}
          </li>
        ))}
      </ul>
      {extra > 0 ? (
        <button className="go-more" onClick={() => setOpen(!open)}>
          {open ? "Show less ↑" : `Read more (+${extra}) ↓`}
        </button>
      ) : (
        <div style={{ height: 32 }} />
      )}
    </article>
  );
}

function TechLogo({ tech }: { tech: Tech }) {
  const [ok, setOk] = useState(true);
  return (
    <div className="go-chip">
      {ok && <img src={tech.logo} alt={`${tech.name} logo`} loading="lazy" onError={() => setOk(false)} />}
      <span>{tech.name}</span>
    </div>
  );
}

/* ---------- Country content ---------- */
const australia: CountryContent = {
  slug: "australia",
  countryNames: ["australia"],
  countryLabel: "Australia",
  city: "Sydney",
  eyebrow: "BACT IT Australia",
  title: "Software, Web Design & Development, IT Training and Cyber Security Solutions Company in Australia",
  description:
    "Custom software, AI solutions, digital solutions, cyber security and IT training for Australian businesses, from our office in Sydney.",
  imageAlt: "BACT IT team planning a software and IT services project for an Australian business",
  storyTitle: "A Sydney-Based Partner With a Global Development Team",
  storyParagraphs: [
    "BACT IT (Business Application & Communication Technology) is a custom software development company and cutting-edge IT solutions and services provider, helping businesses across Australia build modern websites, custom software and secure IT systems, as well as providing cyber security solutions.",
    "Our office in Sydney gives you a local point of contact, while our engineering team in Dhaka, Bangladesh, gives you the capacity to deliver faster and at a competitive cost.",
    "We work with businesses in Sydney, Melbourne, Brisbane, Perth, Adelaide and across Australia, from local retailers and clinics to schools, logistics firms and growing startups. Our team understands Australian business needs, including data privacy, secure systems and reliable support across Australian time zones.",
  ],
  reasons: [
    { title: "A Local Office in Sydney", description: "A point of contact in Australia for meetings, planning and support." },
    {
      title: "Cost-Effective Delivery",
      description: "Our development team in Dhaka lets us offer competitive pricing without cutting corners on quality.",
    },
    {
      title: "Progress Outside Your Business Hours",
      description: "The time difference between Australia and Bangladesh means work can continue while your office is closed.",
    },
    { title: "One Partner for Everything", description: "Software, AI, digital solutions, security and training from a single team." },
  ],
};

const usa: CountryContent = {
  slug: "usa",
  countryNames: ["usa", "us", "united states", "united states of america"],
  countryLabel: "USA",
  city: "New York",
  eyebrow: "BACT IT USA",
  title: "Software, Web Design & Development, IT Training and Cyber Security Solutions Company in the USA",
  description:
    "Custom software, AI solutions, digital solutions, cyber security and IT training for US companies, from our office in New York.",
  imageAlt: "BACT IT team building custom software and AI projects for US companies",
  storyTitle: "A New York-Based Partner With a Global Development Team",
  storyParagraphs: [
    "BACT IT (Business Application & Communication Technology) is a custom software development company and cutting-edge IT solutions and services provider, helping businesses across the USA build modern websites, custom software and secure IT systems, as well as providing cyber security solutions.",
    "Our office in New York gives you a local point of contact, while our engineering team in Dhaka, Bangladesh, gives you the capacity to deliver faster and at a competitive cost.",
    "From New York to California, Texas, Florida and across the United States, we help startups, small businesses and enterprises turn ideas into working software. US companies choose us for offshore development pricing combined with clear communication, regular progress updates and meetings scheduled around US business hours.",
  ],
  reasons: [
    { title: "An Office in New York", description: "A point of contact in the USA for meetings, planning and support." },
    {
      title: "Cost-Effective Delivery",
      description: "Our development team in Dhaka lets us offer competitive pricing without cutting corners on quality.",
    },
    {
      title: "Round-the-Clock Progress",
      description: "Because Dhaka is on the other side of the world, development can move forward overnight.",
    },
    { title: "One Partner for Everything", description: "Software, AI, digital solutions, security and training from a single team." },
  ],
};

function findOffice(content: CountryContent) {
  return offices.find((office) => content.countryNames.includes(office.country.trim().toLowerCase()));
}

function CountryPage({ content }: { content: CountryContent }) {
  const office = findOffice(content);
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "BACT IT",
    alternateName: "Business Application & Communication Technology",
    url: "https://www.bactit.com",
    logo: "https://www.bactit.com/logo-horizontal.png",
    email: contactDetails.email,
    areaServed: content.countryLabel,
    ...(office && {
      address: { "@type": "PostalAddress", streetAddress: office.address, addressCountry: content.countryLabel },
    }),
  };

  return (
    <div data-testid={`${content.slug}-page`}>
      <style>{layoutCss}</style>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
            <section
        style={{
          backgroundImage: `linear-gradient(rgba(15,23,42,0.78),rgba(30,58,138,0.72)), url('${
            content.slug === "australia"
              ? "https://images.unsplash.com/photo-1506973035872-a4ec16b8e8d9?auto=format&fit=crop&w=1600&q=80"
              : "https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?auto=format&fit=crop&w=1600&q=80"
          }')`,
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
        <div style={{ fontSize: 13, letterSpacing: 2, opacity: 0.85 }}>
          {content.eyebrow.toUpperCase()} · {content.city.toUpperCase()} OFFICE
        </div>
        <h1 style={{ fontSize: 40, margin: "14px auto", maxWidth: 900, lineHeight: 1.25 }}>{content.title}</h1>
        <p style={{ maxWidth: 720, margin: "0 auto", lineHeight: 1.7, opacity: 0.92 }}>{content.description}</p>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 10, justifyContent: "center", marginTop: 24, maxWidth: 900 }}>
          {["Custom Software with AI", "AI Solutions & Automation", "Website Design & Development", "Cyber Security (VAPT)", "IT Training", "SEO & Digital Marketing"].map((s) => (
            <span
              key={s}
              style={{
                background: "rgba(255,255,255,0.12)",
                border: "1px solid rgba(255,255,255,0.3)",
                borderRadius: 999,
                padding: "8px 16px",
                fontSize: 14,
                fontWeight: 600,
              }}
            >
              ✓ {s}
            </span>
          ))}
        </div>
        <div style={{ marginTop: 28, display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
          <Link to="/contact" style={{ background: "#f59e0b", color: "#0f172a", padding: "12px 24px", borderRadius: 10, fontWeight: 700, textDecoration: "none" }}>
            Book a Free Consultation
          </Link>
          <a href={whatsapp.href} target="_blank" rel="noreferrer" style={{ border: "2px solid #fff", color: "#fff", padding: "10px 22px", borderRadius: 10, fontWeight: 700, textDecoration: "none" }}>
            WhatsApp Us
          </a>
        </div>
      </section>

      <section className="section-block about-story" data-testid={`${content.slug}-story-section`}>
        <div className="page-container about-story-grid">
          <div className="about-story-aside">
            <span className="eyebrow">{content.city} Office</span>
            <p>Business Application &amp; Communication Technology</p>
          </div>
          <div className="about-story-copy">
            <h2>{content.storyTitle}</h2>
            {content.storyParagraphs.map((paragraph, i) => (
              <p key={i}>{paragraph}</p>
            ))}
            <Link to="/contact" className="text-action">
              Talk to Our {content.city} Team <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* Services: 3 on top, 2 below, equal size, Read more */}
      <section className="section-block about-principles" data-testid={`${content.slug}-services-section`}>
        <div className="page-container">
          <SectionHeading
            eyebrow="Our Services"
            title={`IT Services for Businesses in ${content.countryLabel}`}
            description="One connected partner for software, AI, digital solutions, security and training."
            testId={`${content.slug}-services-heading`}
          />
          <div className="go-grid">
            {serviceGroups.map((group, index) => (
              <ServiceCard key={group.title} group={group} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* Technologies we use */}
      <section className="section-block about-principles" data-testid={`${content.slug}-tech-section`}>
        <div className="page-container">
          <SectionHeading
            eyebrow="Technologies We Use"
            title="Modern Tools for Software, Web and AI Projects"
            description="The frontend, backend, database, cloud and AI technologies our team uses to build fast, secure and scalable solutions."
            testId={`${content.slug}-tech-heading`}
          />
          <div className="go-grid">
            {techGroups.map((g) => (
              <article key={g.title} className="go-card">
                <h3>{g.title}</h3>
                <div className="go-tech">
                  {g.items.map((t) => (
                    <TechLogo key={t.name} tech={t} />
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section-block about-principles" data-testid={`${content.slug}-reasons-section`}>
        <div className="page-container">
          <SectionHeading
            eyebrow="Why BACT IT"
            title={`Why Businesses in ${content.countryLabel} Choose BACT IT`}
            description="Local communication, global delivery capacity and a single accountable team."
            testId={`${content.slug}-reasons-heading`}
          />
          <div className="principles-grid">
                        {[
              ...content.reasons.slice(0, 1),
              { title: "Cost-Effective, Premium Quality", description: "Get enterprise-grade software at offshore pricing, often 40–60% less than local agencies, with no compromise on quality." },
              { title: "On-Time Delivery, Guaranteed", description: "Clear milestones, weekly progress updates and transparent timelines, so you always know exactly where your project stands." },
              { title: "AI Built Into Every Solution", description: "We add smart automation, chatbots and analytics to your software, so you get more done with less effort." },
              { title: "Security First", description: "Every project follows secure coding practices, with VAPT testing and data protection built in from day one." },
              { title: "24/7 Support & Maintenance", description: "Our team in Dhaka works while you sleep, so issues are fixed fast and your systems stay online around the clock." },
              { title: "One Partner for Everything", description: "Software, AI, websites, digital marketing, cybersecurity and IT training, all from one accountable team." },
              { title: "Long-Term Partnership", description: "We don't just deliver and disappear. We grow with your business, with ongoing improvements and honest advice." },
            ].map((item, index) => (
              <article key={item.title} className="principle-card">
                <span>0{index + 1}</span>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section-block about-story" data-testid={`${content.slug}-office-section`}>
        <div className="page-container about-story-grid">
          <div className="about-story-aside">
            <span className="eyebrow">Contact</span>
            <p>BACT IT {content.countryLabel}</p>
          </div>
          <div className="about-story-copy">
            <h2>Visit or Contact Our {content.city} Office</h2>
            {office && (
              <p>
                <MapPin size={16} aria-hidden="true" /> {office.address}
              </p>
            )}
            <p>
              <a href={whatsapp.href} target="_blank" rel="noreferrer">
                <SiWhatsapp size={16} aria-hidden="true" /> WhatsApp {whatsapp.display}
              </a>
            </p>
            <p>
              <a href={`mailto:${contactDetails.email}`}>
                <Mail size={16} aria-hidden="true" /> {contactDetails.email}
              </a>
            </p>
            <Link to="/contact" className="text-action">
              Book a Free Consultation <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

export function AustraliaPage() {
  return <CountryPage content={australia} />;
}

export function UsaPage() {
  return <CountryPage content={usa} />;
}