export const siteConfig = {
  name: "Majid VZ.",
  fullName: "Majid Valizadeh",
  role: "Front-End Developer",
  stackLine: "ReactJS · TypeScript · NextJS · Ant Design",
  tagline:
    "I build scalable, responsive, and user-focused applications people use every day.",
  description:
    "Front-end developer with 3+ years of experience in ReactJS, Next.js, and TypeScript. Building high-performance, maintainable interfaces for web and Telegram mini apps.",
  url: "https://majid.one",
  source: "https://github.com/majidvz/majid.one",
  email: "themajidv@gmail.com",
  phone: "+98 911 674 2083",
  phoneHref: "tel:+989116742083",
  location: "Tehran, Pasdaran",
  ogImage: "/og.png",
  twitter: "@MajidTheGeek",
  socials: [
    { label: "LinkedIn", href: "https://linkedin.com/in/majidvz" },
    { label: "GitHub", href: "https://github.com/majidvz" },
    { label: "CodePen", href: "https://codepen.io/majidvz" },
    { label: "Telegram", href: "https://t.me/majidvz" },
    { label: "X", href: "https://x.com/MajidTheGeek" },
    { label: "Instagram", href: "https://instagram.com/majidvz" },
  ],
  nav: [
    { label: "Work", href: "#work" },
    { label: "Experience", href: "#experience" },
    { label: "Expertise", href: "#expertise" },
    { label: "About", href: "#about" },
    { label: "Let's talk", href: "#contact" },
  ],
} as const;

export const about = {
  intro:
    "I am a Front-end Developer with 3+ years of experience building scalable, responsive, and user-focused applications.",
  focus:
    "My expertise lies in ReactJS, Next.js, TypeScript, and modern JavaScript frameworks, where I focus on delivering high-performance, maintainable code and intuitive user experiences.",
  extra:
    "I work across web products and Telegram mini apps — landing pages, dashboards, and mobile-first interfaces — with clean architecture and consistent UI systems.",
  stats: [
    { label: "Experience", value: "3+ years" },
    { label: "Stack", value: "React / Next" },
    { label: "Based", value: "Tehran" },
  ],
} as const;

export const projects = [
  {
    title: "BimeBazar",
    year: "Landing",
    summary:
      "New brand identity landing page focused on conversion, accessibility, and a clear product story.",
    tags: ["React", "Landing page", "Brand"],
  },
  {
    title: "BimeBazar Mini App",
    year: "Telegram",
    summary:
      "Mobile mini app hosted on Telegram — mobile-first flows and smooth interaction inside the messenger.",
    tags: ["Telegram Mini App", "React", "TypeScript"],
  },
  {
    title: "Luma Batch Registration",
    year: "Telegram",
    summary:
      "Telegram mini app for batch registration, built for fast mobile use and clear form journeys.",
    tags: ["Telegram Mini App", "React", "Forms"],
  },
  {
    title: "Yara Tajeran",
    year: "Product",
    summary:
      "Front-end product work for a trading-facing experience, with responsive UI and maintainable components.",
    tags: ["React", "TypeScript", "UI"],
  },
  {
    title: "Amol Cable Company",
    year: "Web",
    summary:
      "Company website built for a clear offer, mobile-first browsing, and conversion-focused pages.",
    tags: ["Front-end", "Marketing", "Responsive"],
    href: "https://github.com/majidvz/AmolCable",
  },
  {
    title: "Soka Holding",
    year: "Web",
    summary:
      "Corporate web experience with structured pages and a consistent, reusable interface system.",
    tags: ["React", "UI", "Corporate"],
  },
  {
    title: "Programming with Mahdi",
    year: "Education",
    summary:
      "Educational web presence for programming content — clear structure and an approachable learning UI.",
    tags: ["Front-end", "Content", "Responsive"],
  },
] as const;

export const experience = [
  {
    role: "React Developer",
    company: "Ariomex",
    period: "Nov 2025 — Present",
    place: "Onsite · Tehran, Iran",
    summary:
      "React Native and TypeScript developer focused on high-performance mobile applications in the cryptocurrency exchange industry. I ship features, simplify architecture, and remove performance bottlenecks.",
    highlights: [
      "Developed and maintained scalable React Native apps with TypeScript",
      "Reduced UI lag and improved memory use and stability",
      "Refactored complex structures for maintainability",
      "Shipped new product features with a smoother mobile experience",
    ],
  },
  {
    role: "Front-End Developer",
    company: "4AM Global",
    period: "Sep 2024 — Aug 2025",
    place: "Remote · London, United Kingdom",
    summary:
      "Built and improved user-facing features across web apps and mini-app platforms. Worked with design, backend, and marketing to ship responsive, high-converting interfaces.",
    highlights: [
      "React.js and TypeScript features for web and Telegram Mini Apps",
      "Interactive dashboards and data-driven UI components",
      "High-converting landing pages with accessibility and performance in mind",
      "Reusable components and consistent UI/UX across products",
    ],
  },
  {
    role: "Front-End Developer",
    company: "Ampada GmbH",
    period: "Jul 2023 — Jul 2024",
    place: "Remote · Cologne, Germany",
    summary:
      "Part of the product team implementing user-facing features with React.js and Next.js. Delivered responsive UI, API integrations, and stronger component quality through reviews and agile rituals.",
    highlights: [
      "Reusable UI components and pages in React and Next.js",
      "Mobile-first interfaces with Tailwind CSS and Material UI",
      "REST APIs, React Query, and Context API for data and state",
      "Code reviews, documentation, and Next.js SSR/SSG patterns",
    ],
  },
] as const;

export const expertise = [
  {
    title: "Product interfaces",
    body: "I ship scalable, responsive interfaces with React, Next.js, and TypeScript — from landing pages to dashboards — with clean hierarchy and reusable components.",
    skills: ["React", "Next.js", "TypeScript", "Ant Design", "Tailwind CSS"],
  },
  {
    title: "Mini apps & mobile",
    body: "I build Telegram Mini Apps and React Native experiences with mobile-first layouts, smooth flows, and careful performance work.",
    skills: [
      "Telegram Mini Apps",
      "React Native",
      "Mobile-first",
      "Zustand",
      "Axios",
    ],
  },
  {
    title: "Performance & quality",
    body: "I reduce UI lag, simplify architecture, and keep code maintainable — SOLID practices, cleaner memory use, and interfaces that stay fast.",
    skills: ["Performance", "Clean code", "React Query", "Git", "Vite"],
  },
  {
    title: "Design systems",
    body: "I implement consistent UI with Ant Design, Tailwind, Styled Components, and Material UI so teams can ship without visual drift.",
    skills: [
      "Ant Design",
      "Styled Components",
      "Material UI",
      "SCSS",
      "Accessibility",
    ],
  },
] as const;

export const skills = [
  "ReactJS",
  "TypeScript",
  "NextJS",
  "React Native",
  "Ant Design",
  "TailwindCSS",
  "HTML5",
  "CSS3",
  "Styled Components",
  "GSAP",
  "Zustand",
  "React Query",
  "Context API",
  "React Router",
  "Axios",
  "Vite",
  "Git",
  "Bootstrap",
] as const;

export const education = {
  degree: "Bachelor of Computer Engineering",
  school: "Payam-e-Noor University",
  year: "2021",
} as const;

export const achievement = {
  title: "First Place in Front-End Development",
  year: "2017",
  org: "Jahesh-e-Geeks · Shahid Beheshti University",
  body: "Designed a landing page for currency exchange rates and a real-time weather widget in a timed challenge against top developers.",
} as const;
