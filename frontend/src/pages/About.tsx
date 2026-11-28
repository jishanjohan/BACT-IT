import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import LeaderAvatar from "@/components/LeaderAvatar";
import SectionHeading from "@/components/SectionHeading";
import { differentiators, leadership } from "@/lib/site-data";

type OfferItem = { name: string; to?: string };
type OfferGroup = { title: string; to?: string; items: OfferItem[] };

const sw = "/services/software-solutions";
const ai = "/services/ai-solutions";
const cyber = "/services/cybersecurity";

const offerGroups: OfferGroup[] = [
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
      { name: "Knowledge Assistants with RAG", to: `${ai}/rag-knowledge-assistant` },
      { name: "AI-Powered Customer Support", to: `${ai}/ai-customer-support` },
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
    title: "Professional IT Training",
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
  {
    title: "Flagship Product & More",
    items: [
      { name: "BAIDA Data Analytics Platform", to: "/flagship-product" },
      { name: "Study Abroad Guidance", to: "/study-abroad" },
    ],
  },
];

export default function About() {
  return (
    <div data-testid="about-page">
      <section className="section-block about-story" data-testid="about-story-section">
        <div className="page-container about-story-grid">
          <div className="about-story-aside">
            <span className="eyebrow" data-testid="about-story-eyebrow">About BACT IT</span>
            <p data-testid="about-story-aside-copy">Business Application &amp; Communication Technology</p>
          </div>
          <div className="about-story-copy">
            <h1 data-testid="about-story-title">Technology with purpose, built around your needs.</h1>
            <p data-testid="about-story-paragraph-one">
              BACT IT (Business Application &amp; Communication Technology) is a global technology solutions company
              headquartered in Dhaka, Bangladesh, with offices in Sydney, Australia and New York, USA. We deliver custom
              software with AI features, AI solutions, digital solutions, cyber security and professional IT training.
            </p>
            <p data-testid="about-story-paragraph-two">
              Our integrated approach brings these capabilities together, with solutions shaped around each organization and
              designed to evolve as needs change.
            </p>
            <Link to="/contact" className="text-action" data-testid="about-contact-link">
              Tell us what you need <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <section className="section-block about-principles" data-testid="about-offers-section">
        <div className="page-container">
          <SectionHeading
            eyebrow="What BACT IT Offers"
            title="Software, AI, digital, security and training from one team."
            description="Everything BACT IT provides for businesses in Bangladesh, Australia, the USA and worldwide."
            testId="about-offers-heading"
          />
          <div className="principles-grid" data-testid="about-offers-grid">
            {offerGroups.map((group, index) => (
              <article key={group.title} className="principle-card" data-testid={`about-offer-${index + 1}`}>
                <span>0{index + 1}</span>
                <h3>{group.to ? <Link to={group.to}>{group.title}</Link> : group.title}</h3>
                <ul className="country-service-list">
                  {group.items.map((item) => (
                    <li key={item.name}>
                      {item.to ? (
                        <Link to={item.to} className="country-service-item">
                          {item.name}
                        </Link>
                      ) : (
                        <span className="country-service-item">{item.name}</span>
                      )}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section-block about-principles" data-testid="about-principles-section">
        <div className="page-container">
          <SectionHeading
            eyebrow="Why choose BACT IT?"
            title="The way we approach technology."
            description="A clear set of principles guides how we think about solutions, security, and long-term fit."
            testId="about-principles-heading"
          />
          <div className="principles-grid" data-testid="about-principles-grid">
            {differentiators.map((item, index) => (
              <article key={item.title} className="principle-card" data-testid={`about-principle-${index + 1}`}>
                <span data-testid={`about-principle-${index + 1}-number`}>0{index + 1}</span>
                <h3 data-testid={`about-principle-${index + 1}-title`}>{item.title}</h3>
                <p data-testid={`about-principle-${index + 1}-description`}>{item.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section-block leadership-section" id="authority" data-testid="about-leadership-section">
        <div className="page-container">
          <SectionHeading
            eyebrow="Authority"
            title="The people leading BACT IT."
            description="Meet the leadership team guiding our training, services and vision."
            testId="about-leadership-heading"
          />
          <div className="leader-list" data-testid="about-leadership-list">
            {leadership.map((leader, index) => (
              <article className="leader-card" key={leader.name} data-testid={`about-leader-${index + 1}`}>
                <div className="leader-profile">
                  <LeaderAvatar leader={leader} testId={`about-leader-${index + 1}-avatar`} />
                  <div>
                    <h3 data-testid={`about-leader-${index + 1}-name`}>{leader.name}</h3>
                    <p data-testid={`about-leader-${index + 1}-role`}>{leader.role}</p>
                    {leader.link && (
                      <a
                        href={leader.link.href}
                        target="_blank"
                        rel="noreferrer"
                        className="text-action"
                        data-testid={`about-leader-${index + 1}-profile-link`}
                      >
                        {leader.link.label} <ArrowUpRight size={15} aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </div>
                {(leader.bio.length > 0 || leader.message.length > 0) && (
                  <div className="leader-copy">
                    {leader.bio.map((paragraph, i) => (
                      <p key={i} data-testid={`about-leader-${index + 1}-bio-${i + 1}`}>{paragraph}</p>
                    ))}
                    {leader.message.length > 0 && (
                      <blockquote className="leader-message" data-testid={`about-leader-${index + 1}-message`}>
                        <span className="leader-message-label">Message</span>
                        {leader.message.map((paragraph, i) => (
                          <p key={i}>{paragraph}</p>
                        ))}
                        — {leader.name}
                      </blockquote>
                    )}
                  </div>
                )}
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}