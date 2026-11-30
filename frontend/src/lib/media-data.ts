// Blog posts and videos shown on the About page, /blog and /videos.
// To add a new one, copy a block, change the text, and put it at the TOP of the list.

export type BlogPost = {
  slug: string; // web address: /blog/<slug> (small letters and dashes only)
  title: string;
  date: string; // YYYY-MM-DD
  category: string;
  image: string;
  excerpt: string;
  content: string[]; // each item is one paragraph
};

export type Video = {
  title: string;
  youtubeId: string; // the part after "v=" in a YouTube link
  description: string;
};

export const blogPosts: BlogPost[] = [
  {
    slug: "how-to-start-a-career-in-cybersecurity",
    title: "How to Start a Career in Cybersecurity",
    date: "2026-11-30",
    category: "Career Guide",
    image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=900&q=80",
    excerpt: "A simple roadmap for beginners, from networking basics to your first security certification.",
    content: [
      "Cybersecurity is one of the fastest growing career fields in the world. The good news is that you do not need to be an expert to start.",
      "Begin with networking fundamentals such as how the internet, IP addresses and routers work. A course like CCNA gives you a strong base.",
      "Next, learn Linux and basic scripting, then move to security-focused training such as CEH or SOC analyst courses.",
      "Practise in safe lab environments, build a small portfolio, and keep learning. Our trainers at BACT IT are happy to guide you.",
    ],
  },
  {
    slug: "why-every-business-needs-erp-software",
    title: "Why Every Growing Business Needs ERP Software",
    date: "2026-11-25",
    category: "Business & Software",
    image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=900&q=80",
    excerpt: "How one connected system for sales, stock, accounts and HR saves time and reduces mistakes.",
    content: [
      "As a business grows, spreadsheets and separate apps start to slow everyone down.",
      "ERP software brings sales, inventory, accounting and HR into one system, so information is always up to date.",
      "With AI features, an ERP can also forecast demand and highlight problems before they grow.",
      "BACT IT builds ERP solutions shaped around how your business actually works.",
    ],
  },
  {
    slug: "choosing-the-right-it-training-course",
    title: "Choosing the Right IT Training Course",
    date: "2026-11-20",
    category: "Career Guide",
    image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=900&q=80",
    excerpt: "Networking, cloud, programming or data analytics? A quick guide to picking the path that fits you.",
    content: [
      "There are many IT courses, and choosing one can feel confusing.",
      "Start with what you enjoy: solving puzzles may suit programming, while organising systems may suit networking or cloud.",
      "Think about job demand in your target country and the certifications employers ask for.",
      "If you are unsure, our career counseling team can help you choose the right path.",
    ],
  },
];

export const videos: Video[] = [
  // Example: replace with your own YouTube videos
  // { title: "Intro to Networking", youtubeId: "abc123XYZ", description: "Basics of networking for beginners." },
];