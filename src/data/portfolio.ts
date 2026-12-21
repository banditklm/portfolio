export type ProjectCategory = "all" | "fullstack" | "ai" | "systems";
export type StackCategory =
  | "all"
  | "frontend"
  | "backend"
  | "devops"
  | "lowlevel"
  | "tools";

export type ProjectArtIcon = "layers" | "box" | "award" | "globe";
export type StackIconName =
  | "layout-template"
  | "server"
  | "shield-check"
  | "workflow"
  | "database"
  | "cpu";
export type CraftIconName = "book-open" | "gamepad-2" | "dumbbell" | "cat";
export type EducationIconName = "code-2" | "sigma";

export interface Project {
  id: string;
  title: string;
  category: Exclude<ProjectCategory, "all">;
  categoryLabel: string;
  subtitle: string;
  summary: string;
  description: string;
  highlights: string[];
  stack: string[];
  image: string;
  artClass: string;
  artIcon?: ProjectArtIcon;
  artTag?: string;
}

export interface StackItem {
  group: Exclude<StackCategory, "all">;
  title: string;
  icon: StackIconName;
  items: string[];
}

export interface EducationItem {
  badge: string;
  icon: EducationIconName;
  institution: string;
  location: string;
  description: string;
}

export interface CraftItem {
  icon: CraftIconName;
  title: string;
  description: string;
}

export const NAV_LINKS = [
  { href: "#work", label: "Work" },
  { href: "#stack", label: "Stack" },
  { href: "#journey", label: "Journey" },
  { href: "#about", label: "Craft" },
  { href: "#contact", label: "Contact" },
] as const;

export const PROJECT_FILTERS: { id: ProjectCategory; label: string }[] = [
  { id: "all", label: "All" },
  { id: "fullstack", label: "Full-Stack" },
  { id: "systems", label: "Systems & DevOps" },
];

export const STACK_FILTERS: { id: StackCategory; label: string }[] = [
  { id: "all", label: "All" },
  { id: "frontend", label: "Frontend" },
  { id: "backend", label: "Backend & Auth" },
  { id: "devops", label: "Data & DevOps" },
  { id: "lowlevel", label: "Low-Level C" },
  { id: "tools", label: "Tools & Workflow" },
];

export const PALETTE_SWATCHES = [
  "#4A4A4A",
  "#E2B4BD",
  "#F7D6D0",
  "#FFF5F5",
] as const;

export const PROJECTS: Project[] = [
  {
    id: "ft-transcendence",
    title: "ft_transcendence",
    category: "fullstack",
    categoryLabel: "Full-Stack",
    subtitle: "Social & Real-Time Interactive Platform",
    summary:
      "End-to-end web platform with OAuth 2.0, JWT, 2FA security, real-time user management, and interactive features.",
    description:
      "Built as the capstone project of the 1337 (42 Network) Common Core, ft_transcendence pairs a responsive Next.js frontend with a modular NestJS backend and PostgreSQL persistence via TypeORM.",
    highlights: [
      "Custom authentication pipeline supporting OAuth 2.0, JWT sessions, and two-factor authentication (2FA).",
      "Real-time user presence, profile management, and interactive social experience.",
      "Containerized deployment architecture engineered for clean separation of services.",
    ],
    stack: [
      "Next.js",
      "NestJS",
      "TypeScript",
      "TypeORM",
      "PostgreSQL",
      "OAuth 2.0 / 2FA",
    ],
    image: "/images/socialStitch.png",
    artClass: "badgehub-art",
    artIcon: "globe",
    artTag: "NEXT.JS · NESTJS · 2FA",
  },
  {
    id: "resto-inventory",
    title: "resto-inventory-system",
    category: "fullstack",
    categoryLabel: "Full-Stack",
    subtitle: "Freelance Enterprise Restaurant App",
    summary:
      "Web application for restaurant stock control, ingredient workflows, and theoretical food-cost tracking.",
    description:
      "A production-focused inventory platform designed to help restaurant operators monitor stock levels, track recipes against theoretical consumption, and reduce waste with reliable PostgreSQL data modeling.",
    highlights: [
      "Type-safe schema and queries built with Prisma ORM over Supabase PostgreSQL.",
      "Theoretical food-cost calculations bridged with real-time stock updates.",
      "Responsive dashboard deployed smoothly on Vercel.",
    ],
    stack: [
      "Next.js",
      "TypeScript",
      "Prisma ORM",
      "PostgreSQL",
      "Supabase",
      "Vercel",
    ],
    image: "/images/resto-inventory.jpg",
    artClass: "",
  },
  {
    id: "badgehub",
    title: "BadgeHub",
    category: "fullstack",
    categoryLabel: "Full-Stack",
    subtitle: "Custom Design System & Web Platform",
    summary:
      "Responsive web platform showcasing reusable UI tokens, clean layout architecture, and badge management.",
    description:
      "Focused on cohesive visual identity, component reusability, and accessible responsive layouts across desktop and mobile viewports.",
    highlights: [
      "Unified component library and responsive design tokens.",
      "Clean frontend architecture built for rapid extension.",
      "Crisp interaction states across narrow and wide screens.",
    ],
    stack: [
      "React",
      "Tailwind CSS",
      "shadcn/ui",
      "Responsive Design",
      "TypeScript",
    ],
    image: "",
    artClass: "badgehub-art",
    artIcon: "award",
    artTag: "DESIGN SYSTEM · UI",
  },
  {
    id: "ft-irc",
    title: "ft_irc",
    category: "systems",
    categoryLabel: "Systems & Networking",
    subtitle: "RFC 1459 Compliant IRC Server in C++98",
    summary:
      "A custom Internet Relay Chat (IRC) server built in C++98 that supports multi-client real-time messaging, channels, and operator commands.",
    description:
      "An event-driven IRC server engineered from scratch in C++98 following the RFC 1459 specification. Built around non-blocking TCP/IP sockets and poll(), it handles multiple concurrent clients, full authentication, private messaging, and channel management compatible with standard clients like HexChat, irssi, and weechat.",
    highlights: [
      "Event-driven multi-client architecture using TCP/IP sockets and poll() for concurrent I/O.",
      "RFC-compliant message parser handling prefixes, commands, parameters, and trailing data.",
      "Full command suite including PASS, NICK, USER, JOIN, PRIVMSG, KICK, INVITE, TOPIC, and MODE.",
    ],
    stack: ["C++98", "TCP/IP", "Sockets", "poll()", "RFC 1459", "Makefile"],
    image: "",
    artClass: "docker-art",
    artIcon: "layers",
    artTag: "C++98 · IRC",
  },
  {
    id: "inception",
    title: "Inception",
    category: "systems",
    categoryLabel: "Systems & DevOps",
    subtitle: "Multi-Container Infrastructure",
    summary:
      "Docker & Docker Compose orchestration running Nginx, WordPress, and MariaDB under strict security rules.",
    description:
      "Built from scratch with custom Dockerfiles, isolated networks, TLS termination via Nginx, persistent volumes, and strict non-root/minimal-image conventions.",
    highlights: [
      "Custom container builds for Nginx, WordPress (PHP-FPM), and MariaDB without ready-made meta images.",
      "Isolated Docker networking and persistent bind-mounted volumes.",
      "Automated startup and clean teardown managed via Docker Compose and Makefile.",
    ],
    stack: [
      "Docker",
      "Docker Compose",
      "Nginx",
      "MariaDB",
      "WordPress",
      "Linux",
    ],
    image: "",
    artClass: "docker-art",
    artIcon: "layers",
    artTag: "NGINX · WP · MARIADB",
  },
  {
    id: "cub3d",
    title: "cub3D",
    category: "systems",
    categoryLabel: "Systems & DevOps",
    subtitle: "3D Raycasting Engine in C",
    summary:
      "Classic FPS-inspired dynamic 3D maze renderer built from scratch in C using the MLX42 graphics library.",
    description:
      "Implements DDA raycasting mathematics, wall texturing, camera movement, and robust map parsing directly in C with strict memory discipline.",
    highlights: [
      "Real-time 2D-to-3D projection using trigonometric raycasting in C.",
      "Textured surfaces, collision handling, and responsive keyboard controls.",
      "Zero-leak memory management compliant with 42 Network standards.",
    ],
    stack: ["C", "MLX42", "Raycasting Math", "Linux", "Makefile"],
    image: "",
    artClass: "raycast-art",
    artIcon: "box",
    artTag: "DDA RAYCASTER · MLX42",
  },
];

export const STACK_ITEMS: StackItem[] = [
  {
    group: "frontend",
    title: "Frontend Engineering",
    icon: "layout-template",
    items: [
      "Next.js (App Router)",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "shadcn/ui",
      "Zustand",
      "HTML5 / CSS3",
    ],
  },
  {
    group: "backend",
    title: "Backend & Systems",
    icon: "server",
    items: [
      "NestJS",
      "Node.js / Express",
      "Prisma ORM",
      "TypeORM",
      "PHP / Laravel",
    ],
  },
  {
    group: "backend",
    title: "Auth & Security",
    icon: "shield-check",
    items: ["OAuth 2.0", "JWT", "2FA", "Session Management"],
  },
  {
    group: "tools",
    title: "Tools & Workflow",
    icon: "workflow",
    items: [
      "Git & GitHub",
      "VS Code",
      "Postman",
      "Figma",
      "Linux (Debian/Ubuntu)",
      "Makefile",
      "Agile / Teamwork",
    ],
  },
  {
    group: "devops",
    title: "Databases & DevOps",
    icon: "database",
    items: [
      "PostgreSQL",
      "Supabase",
      "MongoDB",
      "MariaDB / MySQL",
      "Docker & Compose",
      "Nginx",
      "Linux (Debian/Ubuntu)",
      "Vercel / Git",
    ],
  },
  {
    group: "lowlevel",
    title: "Low-Level & Graphics",
    icon: "cpu",
    items: [
      "C",
      "3D Raycasting",
      "MLX42 Library",
      "Algorithms & Memory",
    ],
  },
];

export const EDUCATION_ITEMS: EducationItem[] = [
  {
    badge: "Software Engineering",
    icon: "code-2",
    institution: "1337 Coding School (42 Network)",
    location: "Khouribga, Morocco",
    description:
      "Software Engineering Curriculum — Common Core completed. Intensive peer-to-peer mastery of C, Unix systems, Docker, networking, and full-stack architecture.",
  },
  {
    badge: "SMI",
    icon: "sigma",
    institution: "Université Hassan II — FS Aïn Chock",
    location: "Casablanca, Morocco",
    description:
      "Licence in Mathematical Sciences and Informatics (SMI). Grounding in algorithms, data structures, discrete mathematics, and analytical problem solving.",
  },
];

export const CRAFT_ITEMS: CraftItem[] = [
  {
    icon: "book-open",
    title: "Fantasy Fiction",
    description:
      "Getting lost in intricate world-building and lore—fueling imagination, narrative flow, and creative problem-solving.",
  },
  {
    icon: "gamepad-2",
    title: "Gaming & Anime",
    description:
      "Competitive gaming (Clash Royale, Mobile Legends, Call of Duty) and long-form storytelling like One Piece—forever a Luffy fan.",
  },
  {
    icon: "dumbbell",
    title: "Basketball & Strength",
    description:
      "Balancing deep keyboard sessions with fast-paced basketball games and consistent gym training.",
  },
  {
    icon: "cat",
    title: "Cat Advocate",
    description:
      "Forever fueled by good espresso, clean code reviews, and feline supervision.",
  },
];
