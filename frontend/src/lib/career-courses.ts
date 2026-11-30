export type CourseGuide = {
  id: string;
  name: string;
  includes: string;
  prerequisites: string[];
  afterCourse: string[];
  jobs: string[];
  nextCourses: string[];
};

export const courseGuides: CourseGuide[] = [
  {
    id: "comptia-a-plus",
    name: "CompTIA A+",
    includes: "Hardware, Operating Systems, IT Support",
    prerequisites: ["Basic computer use", "No IT experience needed, this is the starting point"],
    afterCourse: ["Assemble, repair and upgrade computers", "Install and fix Windows and other operating systems", "Solve common hardware, software and network problems", "Give professional IT support to users"],
    jobs: ["IT support / help desk in any company", "Computer service centers", "Banks, schools, hospitals, NGOs", "Remote IT support jobs"],
    nextCourses: ["Networking (CCNA, MikroTik)", "CompTIA Network+ and Security+", "Server Administration"],
  },
  {
    id: "networking",
    name: "Networking",
    includes: "CCNA, CCNP, MikroTik (MTCNA)",
    prerequisites: ["Basic computer knowledge (A+ level is helpful)", "Interest in how the internet works", "No coding needed"],
    afterCourse: ["Set up and manage office networks", "Configure Cisco routers, switches and VLANs", "Configure MikroTik routers, hotspot, bandwidth control and PPPoE", "Troubleshoot connectivity problems"],
    jobs: ["ISPs and telecom companies (MikroTik is widely used by ISPs)", "Banks and corporate IT departments", "Data centers", "IT support and system integrator firms"],
    nextCourses: ["CCNP Enterprise / Security", "MikroTik advanced (MTCRE, MTCWE)", "Server Administration", "Cybersecurity (CEH, SOC)", "Cloud networking (AWS / Azure)"],
  },
  {
    id: "server",
    name: "Server Administration",
    includes: "Windows Server, Linux",
    prerequisites: ["Basic computer and networking knowledge", "CCNA level is helpful"],
    afterCourse: ["Install and manage Windows and Linux servers", "Manage Active Directory, DNS, DHCP, file servers", "Handle backup and user management"],
    jobs: ["Corporate IT departments", "Data centers and hosting companies", "Banks, hospitals, universities", "Managed service providers"],
    nextCourses: ["Cloud (AWS, Azure, GCP)", "Cybersecurity", "DevOps tools (Docker, Kubernetes)"],
  },
  {
    id: "cybersecurity",
    name: "Cybersecurity",
    includes: "CEH, CHFI, SOC",
    prerequisites: ["Networking basics (CCNA level)", "Basic Linux and Windows knowledge"],
    afterCourse: ["Find and fix security weaknesses (VAPT)", "Monitor and respond to attacks in a SOC", "Investigate cyber incidents (forensics)"],
    jobs: ["Banks and financial institutions", "Telecom and ISPs", "Security companies and SOC centers", "Government and defense IT", "Remote / bug bounty work worldwide"],
    nextCourses: ["OSCP / advanced penetration testing", "CISSP", "CISA, CISM", "Cloud security"],
  },
  {
    id: "advanced-certifications",
    name: "Advanced Certifications",
    includes: "CISSP, CISA, CISM, Lead Auditor",
    prerequisites: ["Several years of IT or security work experience", "Strong understanding of security concepts"],
    afterCourse: ["Lead security programs in an organization", "Audit IT systems and controls", "Manage risk, policy and compliance (ISO 27001)"],
    jobs: ["Banks and multinational companies", "Audit and consulting firms", "Senior roles: Security Manager, CISO, IT Auditor"],
    nextCourses: ["CRISC, CGEIT", "ISO 27001 Lead Implementer", "Cloud security (CCSP)"],
  },
  {
    id: "data-analytics",
    name: "Data Analytics",
    includes: "Power BI, Excel",
    prerequisites: ["Basic computer skills", "Comfort with numbers", "No coding needed to start"],
    afterCourse: ["Clean and analyze business data", "Build dashboards and reports", "Help managers make decisions with data"],
    jobs: ["Almost every company: sales, finance, HR, marketing", "Banks and NGOs", "Freelancing on Upwork / Fiverr"],
    nextCourses: ["SQL and Database", "Python for data analysis", "Machine learning / AI basics"],
  },
  {
    id: "programming",
    name: "Programming",
    includes: "Python, Java, C",
    prerequisites: ["Basic computer skills", "Logical thinking", "Basic maths"],
    afterCourse: ["Write programs and solve problems with code", "Build small applications and scripts", "Understand how software works"],
    jobs: ["Software companies", "Startups", "Freelancing and remote jobs", "Automation roles in any company"],
    nextCourses: ["Web or app development", "Database Administration", "AI / machine learning", "DevOps"],
  },
  {
    id: "database",
    name: "Database Administration",
    includes: "SQL, MySQL, Oracle, MongoDB",
    prerequisites: ["Basic computer skills", "Some programming knowledge is helpful"],
    afterCourse: ["Design and manage databases", "Write SQL queries", "Handle backup, security and performance"],
    jobs: ["Banks and telecoms", "Software companies", "Hospitals and large organizations"],
    nextCourses: ["Cloud databases (AWS, Azure)", "Data Analytics", "Data Engineering"],
  },
  {
    id: "cloud",
    name: "Cloud Computing",
    includes: "AWS, Azure, GCP",
    prerequisites: ["Networking and server basics", "Basic Linux knowledge"],
    afterCourse: ["Deploy and manage servers in the cloud", "Set up storage, networking and security in the cloud", "Reduce cost and improve reliability"],
    jobs: ["Software and SaaS companies", "Multinational companies", "Remote jobs worldwide (very high demand)"],
    nextCourses: ["Cloud Architect certifications", "DevOps (Docker, Kubernetes, Terraform)", "Cloud security"],
  },
  {
    id: "office",
    name: "Microsoft Office",
    includes: "Word, Excel, PowerPoint, Outlook",
    prerequisites: ["None, anyone can start"],
    afterCourse: ["Create professional documents and presentations", "Work with Excel data and formulas", "Handle office communication"],
    jobs: ["Office executive and admin roles", "Accounts and HR support", "Every type of organization"],
    nextCourses: ["Advanced Excel", "Data Analytics (Power BI)", "Programming basics"],
  },
];