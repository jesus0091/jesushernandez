import { FUNDACION_PATARO, RISTARIO, type CaseStudy } from "./case-studies";

export type LinkOut = {
  type: "behance" | "github" | "website";
  href: string;
  label: string;
};

export type Work = {
  id: string;
  index: string;
  category: string;
  title: string;
  /** The title as set on the project's own page, one entry per line. */
  titleLines?: string[];
  productName: string;
  role: string;
  description: string;
  /** Who the client is and what was done for them; opens the project's page in place of the description. */
  overview?: { client: string; sector: string; about: string; work: string };
  cover: string;
  /** Screens of the project (800×354). When set, a mosaic of them replaces the cover. */
  mosaic?: string[];
  caseStudy?: CaseStudy;
  technologies: string[];
  integrations?: string[];
  tools: string[];
  links?: LinkOut[];
};

export const WORKS: Work[] = [
  {
    id: "resto-experience-platform",
    index: "01",
    category: "Product Design & Development",
    title: "One platform to run a restaurant agency",
    titleLines: ["One platform to run", "a restaurant agency"],
    productName: "Resto Experience Platform",
    role: "Product Engineer",
    description:
      "The agency's internal platform, conceived, designed and built from scratch: client management, social media, reporting, delivery and reputation, with AI agents for Instagram and WhatsApp. I lead its development and the team behind it.",
    overview: {
      client: "Resto Experience",
      sector: "Restaurants · Marketing agency",
      about:
        "Resto Experience is a restaurant marketing agency in Atlanta: social, SEO, content, paid ads, web and delivery for independent restaurants and multi-location groups, run by one team.",
      work: "I conceived, designed and built the platform from scratch, and I lead its development: client management, social media, reporting, delivery and reputation, with AI agents for Instagram and WhatsApp.",
    },
    cover: "/images/resto-platform/cover.webp",
    // Order matters: the mosaic deals even and odd entries to alternating rows.
    mosaic: ["command-center", "content", "team", "reputation", "light", "portfolio", "login"].map(
      (name) => `/images/resto-platform/${name}.webp`,
    ),
    technologies: ["NextJS", "ReactJS", "TypeScript", "TailwindCSS", "Supabase"],
    integrations: ["Supabase", "Instagram", "WhatsApp"],
    tools: ["Figma", "Git"],
  },
  {
    id: "resto-experience-web",
    index: "02",
    category: "Web Design & Development",
    title: "The website of a restaurant marketing agency",
    titleLines: ["The website of a", "restaurant marketing agency"],
    productName: "Resto Experience Website",
    role: "Web Designer & Product Engineer",
    description:
      "Design and development of restoexp.com, the agency's own website: its playbook, results, process and client stories, built in Next.js with GSAP motion. I also design the websites of the agency's restaurants and lead the team that builds them.",
    overview: {
      client: "Resto Experience",
      sector: "Restaurants · Marketing agency",
      about:
        "Resto Experience is a restaurant marketing agency in Atlanta: social, SEO, content, paid ads, web and delivery for independent restaurants and multi-location groups, run by one team.",
      work: "I designed and built the agency's website, and I design the websites of its restaurant clients while leading the team that builds them.",
    },
    cover: "/images/resto-web/cover.webp",
    // Order matters: the mosaic deals even and odd entries to alternating rows.
    mosaic: ["hero", "playbook", "numbers", "kitchen", "team", "process", "clients"].map(
      (name) => `/images/resto-web/${name}.webp`,
    ),
    technologies: ["NextJS", "ReactJS", "TypeScript", "TailwindCSS", "GSAP"],
    tools: ["Figma", "Git", "Vercel"],
    links: [{ type: "website", href: "https://restoexp.com/", label: "Visit website" }],
  },
  {
    id: "oneup-puzzles",
    index: "03",
    category: "Design & Development",
    title: "A logic puzzle game, on phone and web",
    titleLines: ["A logic puzzle game,", "on phone and web"],
    productName: "OneUp Puzzles",
    role: "Design & Development",
    description:
      "OneUp is a logic puzzle game made by KoolUncle. I designed the experience and the interface, and built the mobile app with React Native and Expo. On the web I built the puzzle app: play the bundled puzzles, edit your own, follow a step-by-step solving analysis, and generate new puzzles with live progress, all in light and dark themes.",
    cover: "/images/oneup/cover.webp",
    technologies: ["React Native", "Expo", "ReactJS", "TypeScript", "Vite", "Zustand", "Web Workers"],
    tools: [],
  },
  {
    id: "ristario",
    index: "04",
    category: "Design & Development",
    title: "A free QR menu, priced in two currencies",
    titleLines: ["A free QR menu,", "priced in two currencies"],
    productName: "Ristario",
    role: "Product Engineer & Designer",
    description:
      "Full ownership of Ristario's digital presence from concept to production. Designed the brand identity, UI system, and all visual assets, then implemented the full website in Next.js. Shipped as a single handoff-free project.",
    overview: {
      client: "Ristario",
      sector: "Restaurants · SaaS",
      about:
        "Ristario is a free QR menu for restaurants in Venezuela: prices in bolívares and dollars at the BCV rate, orders through WhatsApp, and everything edited from a phone.",
      work: "Full ownership, by one person: the brand identity, UI system and visual assets, then the website built in Next.js and launched to production.",
    },
    cover: "/images/linkedin.webp",
    // Order matters: the mosaic deals even and odd entries to alternating rows.
    mosaic: ["hero", "features", "how", "problems", "impact", "testimonials", "venezuela"].map(
      (name) => `/images/ristario/${name}.webp`,
    ),
    technologies: ["NextJS", "TypeScript", "TailwindCSS", "ReactJS"],
    integrations: ["Vercel", "Google Analytics"],
    tools: ["Figma", "Git", "Vercel", "Photoshop"],
    links: [
      { type: "website", href: "https://www.ristario.com/", label: "Visit website" },
      { type: "behance", href: "https://www.behance.net/devjesushernandez", label: "Behance" },
    ],
    caseStudy: RISTARIO,
  },
  {
    id: "move-the-chain",
    index: "05",
    category: "UX/UI Design & Frontend Dev",
    title: "SaaS Platform",
    productName: "Move The Chain",
    role: "UX/UI Designer & Developer",
    description:
      "End-to-end design and development of a SaaS platform focused on employee engagement. Led design for onboarding flows, the dashboard redesign and the full component design system, delivering wireframes, interactive prototypes and production-ready specs. Then built and maintained complex feature workflows and a reusable component library, bringing the design system into code in a collaborative Agile team shipping production features weekly.",
    cover: "/images/mtc-design.webp",
    technologies: ["ReactJS", "NextJS", "TypeScript", "TailwindCSS", "StyledComponents", "Figma", "Design System", "Prototyping", "UX Research"],
    integrations: ["REST API", "Auth0", "Intercom", "Mixpanel"],
    tools: ["Figma", "FigJam", "Git", "Jira", "Notion", "Loom", "Vercel"],
    links: [
      { type: "github", href: "#", label: "GitHub" },
      { type: "behance", href: "https://www.behance.net/devjesushernandez", label: "Behance" },
    ],
  },
  {
    id: "fundacion-pataro",
    index: "06",
    category: "Design & Development",
    title: "Six health programs, one site built to be found",
    titleLines: ["Six health programs,", "one site built to be found"],
    productName: "Fundación Pataro",
    role: "UX/UI Designer & Developer",
    description:
      "End-to-end website for Fundación Patricio Pataro, a foundation that works on medical training, research and healthcare management. An end-to-end project: I designed it, developed it, tested it and launched it to production.",
    overview: {
      client: "Fundación Patricio Pataro",
      sector: "Healthcare · Foundation",
      about:
        "Fundación Patricio Pataro is a foundation that works on medical training, research and healthcare management. It runs six programs, for the doctors, institutions and families they reach.",
      work: "An end-to-end project, by one person: I designed the website, developed it, tested it and launched it to production.",
    },
    cover: "/images/Banner-10.webp",
    // Order matters: the mosaic deals even and odd entries to alternating rows.
    mosaic: ["hero", "purpose", "training", "impact", "audience", "research", "mission"].map(
      (name) => `/images/pataro/${name}.webp`,
    ),
    technologies: ["NextJS", "ReactJS", "TailwindCSS", "Figma", "Design System", "Accessibility"],
    integrations: ["Vercel", "Tabler Icons"],
    tools: ["Figma", "FigJam", "Notion", "Git"],
    links: [
      { type: "website", href: "https://www.fundacionpatriciopataro.com/", label: "Visit website" },
    ],
    caseStudy: FUNDACION_PATARO,
  },
];

export function getWorkById(id: string): Work | undefined {
  return WORKS.find((w) => w.id === id);
}
