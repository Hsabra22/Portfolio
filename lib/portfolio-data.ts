export const profile = {
  name: "Hassan Sabra",
  role: "Full-Stack Developer",
  tagline:
    "Computer Science graduate building production platforms for real clients with Next.js, React Native, Laravel and Supabase — and layering in AI and data where they earn their place.",
  email: "hassan.sabra2005@gmail.com",
  phone: "+961 81 829 462",
  location: "Beirut, Lebanon",
  github: "https://github.com/Hsabra22",
  githubHandle: "Hsabra22",
  linkedin: "https://www.linkedin.com/in/hassan-sabra",
  linkedinHandle: "Hassan Sabra",
  portfolio: "https://hassan-sabra.vercel.app",
  image: "/hassan.jpg",
};

export const about = {
  paragraph:
    "I'm a full-stack developer with a B.Sc. in Computer Science from Antonine University, completed in three years. I build web apps in Next.js and React, mobile apps in React Native, and backends in Laravel and Supabase, deployed through CI/CD pipelines. My work runs in the real world: Football XP is rolling out across Lebanon with the Lebanese Football Association, and Design Helo powers a real furniture store. I also build AI features with Groq, analyse data with supervised and unsupervised methods, and completed a QA internship at WebShortcut testing a production ERP/POS system.",
  highlights: [
    {
      title: "Full-stack delivery",
      detail: "From database schema to deployed UI, shipped end to end.",
    },
    {
      title: "AI, applied",
      detail: "AI features for real users, built faster with Claude Code.",
    },
    {
      title: "Web & mobile",
      detail: "Next.js on the web, React Native on mobile — one TypeScript skill set.",
    },
    {
      title: "Data analysis",
      detail: "Supervised and unsupervised methods to turn data into decisions.",
    },
  ],
};

export type SkillGroup = {
  category: string;
  items: string[];
};

export const skillGroups: SkillGroup[] = [
  {
    category: "Frontend",
    items: ["React.js", "Next.js", "TypeScript", "JavaScript"],
  },
  {
    category: "Mobile",
    items: ["React Native", "Cross-platform iOS & Android apps", "PWA"],
  },
  {
    category: "Backend",
    items: ["Laravel (PHP)", "Supabase (PostgreSQL, Auth, Storage, RLS)", "REST APIs", "SQL"],
  },
  {
    category: "Data Analysis",
    items: ["Python", "pandas & NumPy", "scikit-learn", "PyTorch", "Regression & Random Forest", "K-Means, DBSCAN & PCA", "matplotlib & seaborn"],
  },
  {
    category: "Styling",
    items: ["Tailwind CSS", "shadcn/ui", "Responsive Design"],
  },
  {
    category: "State & Data",
    items: ["Zustand", "TanStack Query", "React Hook Form", "Zod"],
  },
  {
    category: "DevOps & Cloud",
    items: ["Azure", "Azure Portal", "Azure Pipelines", "CI/CD", "Docker"],
  },
  {
    category: "Authentication",
    items: ["Token-based Auth", "JWT (jsonwebtoken, jose)"],
  },
  {
    category: "AI & Tools",
    items: ["Claude Code", "Groq AI", "Prompt Engineering", "Structured LLM outputs", "Vercel", "Git & GitHub", "Vitest"],
  },
];

export type ExperienceItem = {
  role: string;
  org: string;
  dates: string;
  bullets: string[];
};

export const experience: ExperienceItem[] = [
  {
    role: "QA Intern — ERP / POS Systems",
    org: "WebShortcut, Lebanon",
    dates: "Jan 2026 – Mar 2026",
    bullets: [
      "Tested a full Point-of-Sale (POS) and ERP system covering sales, inventory, and reporting modules.",
      "Performed manual and functional software testing to detect bugs, system errors, and usability issues.",
      "Executed test cases across workflows including transactions, product management, and user role actions.",
      "Documented and reported bugs clearly to the development team, then verified fixes post-update.",
    ],
  },
];

export type Project = {
  title: string;
  description: string;
  stack: string[];
  demo?: string;
  featured?: boolean;
};

export const projects: Project[] = [
  {
    title: "Football XP — Lebanese Youth Football Platform",
    description:
      "The performance and fantasy platform for Lebanese youth football, set to roll out across Lebanon in collaboration with the Lebanese Football Association. Official referee match stats turn into player XP, levels, position-based rankings, scouting ratings and achievements, with season prizes for top players. Fans play a weekly fantasy game with captains, chips and private leagues. Includes a Groq AI coach and performance analysis with weekly usage limits, memberships and payments, a full admin panel, PWA support and hardened Supabase row-level security.",
    stack: ["Next.js", "TypeScript", "Supabase", "PostgreSQL", "Groq AI", "Tailwind CSS", "Vitest"],
    demo: "https://lebanese-football-xp.vercel.app/",
    featured: true,
  },
  {
    title: "TrainiFy — AI Fitness Coaching Platform",
    description:
      "A fitness coaching marketplace with three roles: customers, trainers and admins. Customers order coaching packages from trainers, get AI-generated multi-week training programs, track progress with check-ins and message their coach. Trainers build and adjust programs with AI feedback, and admins manage trainers, the catalog, orders and payments. Secured with JWT httpOnly cookies, role-based routing and Supabase row-level security, with AI calls rate-limited in PostgreSQL.",
    stack: ["Next.js", "TypeScript", "Supabase", "Groq AI", "TanStack Query", "Zod"],
    demo: "https://trainifygen.vercel.app/",
    featured: true,
  },
  {
    title: "Design Helo — Furniture Store",
    description:
      "A live website for a real furniture store at designhelo.com. Customers browse the catalog and the store presents its designs and collections through a modern, responsive interface.",
    stack: ["Next.js", "TypeScript", "Supabase", "Tailwind CSS", "shadcn/ui"],
    demo: "https://www.designhelo.com/",
    featured: true,
  },
  {
    title: "Data Analysis & Machine Learning",
    description:
      "A team project on a real time-series dataset. Supervised models (Linear Regression, Random Forest and a PyTorch neural network) evaluated with R², MAE and RMSE, plus unsupervised analysis with K-Means, DBSCAN, PCA and silhouette scores.",
    stack: ["Python", "pandas", "scikit-learn", "PyTorch", "seaborn"],
    demo: "https://github.com/Hsabra22/Data-Analysis-Project",
  },
  {
    title: "E-Services Platform",
    description:
      "A full-stack government e-services portal where public entities publish services — identity documents, family records and more — and citizens browse and purchase them, with multi-role authentication and order tracking.",
    stack: ["Laravel", "Next.js", "Supabase"],
  },
  {
    title: "Resumify",
    description:
      "An AI resume generator built on prompt engineering with Groq. Handles authentication, form validation, cloud storage and dynamic resume generation from a user's raw input.",
    stack: ["Next.js", "TypeScript", "Supabase", "Groq AI"],
    demo: "https://resumify-2ddk.vercel.app/",
  },
  {
    title: "Library Management Platform",
    description:
      "A full library system covering authentication, a searchable book catalog and borrowing workflows, backed end to end by Supabase.",
    stack: ["Next.js", "TypeScript", "Supabase"],
    demo: "https://e-library-eight-plum.vercel.app/",
  },
  {
    title: "Hotel Management System",
    description:
      "A hotel booking and administration platform — room management, reservations and a responsive interface for both guests and staff.",
    stack: ["Next.js", "TypeScript", "Supabase"],
    demo: "https://hotel-management-system-indol-pi.vercel.app/",
  },
];

export const education = {
  degree: "B.Sc. in Computer Science",
  school: "Antonine University",
  location: "Baabda, Lebanon",
  dates: "2023 – 2026",
  note: "Bachelor's degree completed in three years",
};

export type Certification = {
  title: string;
  issuer: string;
  detail: string;
};

export const certifications: Certification[] = [
  {
    title: "MERN Stack Development",
    issuer: "Udemy",
    detail:
      "HTML, CSS, JavaScript, React and Express.js — currently completing the Express.js & NoSQL (MongoDB) module.",
  },
];

export type Language = {
  name: string;
  level: "Native" | "Working proficiency" | "Basic";
};

export const languages: Language[] = [
  { name: "Arabic", level: "Native" },
  { name: "English", level: "Working proficiency" },
  { name: "French", level: "Basic" },
];