import { Mail } from "lucide-react";
import { FaLinkedin, FaGithub, FaWhatsapp } from "react-icons/fa";
import {
  SiHtml5,
  SiCss,
  SiJavascript,
  SiReact,
  SiNextdotjs,
  SiTypescript,
  SiTailwindcss,
  SiFramer,
  SiTanstack,
  SiNodedotjs,
  SiPrisma,
  SiExpress,
  SiGraphql,
  SiMongodb,
  SiPostgresql,
  SiRedis,
  SiDocker,
  SiGit,
  SiGithub,
  SiFigma,
  SiPostman,
  SiVercel,
  SiCloudinary,
  SiUnity,
  SiPython,
  SiCplusplus,
  SiAxios,
  SiShopify,
  SiMysql,
  SiC
} from "react-icons/si";

import { VscVscode } from "react-icons/vsc";

export const stats = [
  { number: "20+", label: "Projects shipped" },
  { number: "04", label: "Roles held" },
  { number: "05", label: "Mobile apps" },
  { number: "03", label: "Shopify stores" },
];

export const socials = [
  { icon: Mail, href: "mailto:faizanbasheer38@gmail.com", label: "Email" },
  { icon: FaWhatsapp, href: "https://wa.me/+923329874805", label: "WhatsApp" },
  { icon: FaLinkedin, href: "https://www.linkedin.com/in/faizan-basheer", label: "LinkedIn" },
  { icon: FaGithub, href: "https://github.com/fayzan101", label: "GitHub" },
];

export const hollowText =
  "text-transparent [-webkit-text-stroke:1px_theme(colors.foreground)] [paint-order:stroke_fill]";

export const stacks = {
  Frontend: [
    {
      icon: SiHtml5,
      label: "HTML5",
      color: "#E34F26",
      description:
        "I use HTML5 as the structural foundation of the web interfaces I build, especially when creating responsive and accessible layouts.",
      highlights: [
        "Used across my web projects",
        "Semantic page structure",
        "Foundation for responsive UIs",
      ],
    },
    {
      icon: SiCss,
      label: "CSS3",
      color: "#1572B6",
      description:
        "I use CSS to control the visual structure and responsiveness of my interfaces, particularly when building and customizing client-facing storefronts.",
      highlights: [
        "Responsive layouts",
        "Custom storefront styling",
        "UI customization",
      ],
    },
    {
      icon: SiJavascript,
      label: "JavaScript",
      color: "#F7DF1E",
      description:
        "JavaScript is one of my primary development languages. I use it to build interactive frontend features and customize Shopify storefronts.",
      highlights: [
        "Frontend interactivity",
        "Shopify development",
        "ES6+ development",
      ],
    },
    {
      icon: SiTypescript,
      label: "TypeScript",
      color: "#3178C6",
      description:
        "I use TypeScript heavily in my Next.js projects to build reusable components and keep larger frontend applications structured and maintainable.",
      highlights: [
        "Reusable components",
        "Next.js development",
        "Type-safe application code",
      ],
    },
    {
      icon: SiReact,
      label: "React",
      color: "#61DAFB",
      description:
        "I use React to build reusable frontend components and interactive interfaces, including dashboards and portals like WorkPulse AI.",
      highlights: [
        "Production React UIs",
        "Reusable UI components",
        "Interactive interfaces",
      ],
    },
    {
      icon: SiNextdotjs,
      label: "Next.js",
      color: "#000000",
      description:
        "I use Next.js professionally to build management portals and full-stack web applications, including authentication, role-based access, API integration, and reusable components.",
      highlights: [
        "Used at Halcon System",
        "Built management portals",
        "App Router & REST APIs",
      ],
    },
    {
      icon: SiTailwindcss,
      label: "Tailwind CSS",
      color: "#06B6D4",
      description:
        "I use Tailwind CSS to build responsive interfaces quickly while keeping styling consistent across my Next.js and React applications.",
      highlights: [
        "Used in professional projects",
        "Responsive UI development",
        "Reusable styling patterns",
      ],
    },
    {
      icon: SiFramer,
      label: "Framer Motion",
      color: "#0055FF",
      description:
        "I use Framer Motion when I need polished animations and interactive transitions in React-based interfaces.",
      highlights: [
        "React animations",
        "UI transitions",
        "Interactive experiences",
      ],
    },
    {
      icon: SiShopify,
      label: "Shopify Liquid",
      color: "#7AB55C",
      description:
        "I use Shopify Liquid professionally to customize storefronts, create reusable sections and templates, and implement client-specific frontend experiences.",
      highlights: [
        "Used professionally at Veriton Tech",
        "Custom Shopify storefronts",
        "Reusable sections & templates",
      ],
    },
    {
      icon: SiTanstack,
      label: "TanStack Query",
      color: "#FF4154",
      description:
        "I use TanStack Query for managing server state, API requests, caching, and synchronization in React applications.",
      highlights: [
        "Server-state management",
        "API data fetching",
        "Client-side caching",
      ],
    },
  ],

  Backend: [
    {
      icon: SiNodedotjs,
      label: "Node.js",
      color: "#339933",
      description:
        "I use Node.js to build the server-side applications and APIs behind my full-stack projects, including SaaS and e-commerce backends.",
      highlights: [
        "Node API backends",
        "REST API development",
        "JavaScript backend development",
      ],
    },
    {
      icon: SiExpress,
      label: "Express.js",
      color: "#000000",
      description:
        "I use Express.js to structure backend APIs and business logic, for production REST services and client products.",
      highlights: [
        "Production REST APIs",
        "Backend routing",
        "Modular API architecture",
      ],
    },
    {
      icon: SiPrisma,
      label: "Prisma",
      color: "#0C344B",
      description:
        "I use Prisma for type-safe database access in my TypeScript backend projects and for structuring relational data access.",
      highlights: [
        "Type-safe database access",
        "TypeScript backends",
        "Database schema management",
      ],
    },
    {
      icon: SiGraphql,
      label: "GraphQL",
      color: "#E10098",
      description:
        "I have worked with GraphQL as part of my backend and API development toolkit, alongside my primary experience with REST APIs.",
      highlights: [
        "API development knowledge",
        "Typed API architecture",
        "Alternative to REST",
      ],
    },
    {
      icon: SiNodedotjs,
      label: "REST APIs",
      color: "#339933",
      description:
        "REST APIs are a major part of my development work. I have built and integrated APIs for authentication, management portals, e-commerce features, and external services.",
      highlights: [
        "Built Express REST APIs",
        "Integrated APIs with Next.js",
        "Authentication & authorization",
      ],
    },
  ],

  Databases: [
    {
      icon: SiMongodb,
      label: "MongoDB",
      color: "#47A248",
      description:
        "I use MongoDB alongside PostgreSQL for document-oriented and flexible application data.",
      highlights: [
        "Used in shipped apps",
        "Product & user data",
        "Orders & reviews",
      ],
    },
    {
      icon: SiMysql,
      label: "MySQL",
      color: "#4479A1",
      description:
        "I work with MySQL as part of my database toolkit for relational data and SQL-based application development.",
      highlights: [
        "Relational database experience",
        "SQL-based data management",
        "Backend data storage",
      ],
    },
    {
      icon: SiPostgresql,
      label: "PostgreSQL",
      color: "#4169E1",
      description:
        "I use PostgreSQL in my TypeScript backend work when building applications around relational data and structured database models.",
      highlights: [
        "Relational data modeling",
        "Backend integration",
        "Structured application data",
      ],
    },
    {
      icon: SiRedis,
      label: "Redis",
      color: "#DC382D",
      description:
        "I use Redis when an application requires fast in-memory data access, particularly for caching and temporary application state.",
      highlights: [
        "Caching",
        "Fast data access",
        "Backend infrastructure",
      ],
    },
  ],

  Languages: [
    {
      icon: SiJavascript,
      label: "JavaScript",
      color: "#F7DF1E",
      description:
        "JavaScript is one of my main programming languages and is central to my React, Next.js, Node.js, and Shopify development work.",
      highlights: [
        "React & Next.js",
        "Node.js",
        "Shopify Liquid projects",
      ],
    },
    {
      icon: SiTypescript,
      label: "TypeScript",
      color: "#3178C6",
      description:
        "TypeScript is my preferred choice for larger frontend applications where I want stronger type safety and maintainable component architecture.",
      highlights: [
        "Next.js applications",
        "Reusable components",
        "Type-safe development",
      ],
    },
    {
      icon: SiCplusplus,
      label: "C++",
      color: "#00599C",
      description:
        "I use C++ for systems and DSA projects, including games and compression tooling.",
      highlights: [
        "Systems & DSA projects",
        "Performance-focused code",
        "Native tooling",
      ],
    },
    {
      icon: SiC,
      label: "C",
      color: "#A8B9CC",
      description:
        "I have experience with C programming from my Computer Science studies, where I learned fundamental programming concepts and low-level data manipulation.",
      highlights: [
        "Computer Science studies",
        "Low-level programming",
        "Data structures & algorithms",
      ],
    },
    {
      icon: SiPython,
      label: "Python",
      color: "#3776AB",
      description:
        "Python is one of the programming languages I have developed experience with through my Computer Science studies and programming work.",
      highlights: [
        "Computer Science studies",
        "General programming",
        "Problem solving",
      ],
    },
  ],

  Tools: [
    {
      icon: SiGit,
      label: "Git",
      color: "#F05032",
      description:
        "I use Git throughout my development workflow to manage source code, track changes, work with branches, and collaborate with other developers.",
      highlights: [
        "Version control",
        "Branch-based development",
        "Team collaboration",
      ],
    },
    {
      icon: SiGithub,
      label: "GitHub",
      color: "#181717",
      description:
        "I use GitHub to host my projects, manage repositories, collaborate with teams, and maintain my development work.",
      highlights: [
        "Project repositories",
        "Team collaboration",
        "Source code management",
      ],
    },
    {
      icon: VscVscode,
      label: "VS Code",
      color: "#007ACC",
      description:
        "VS Code is my primary development environment for building frontend, backend, and full-stack applications.",
      highlights: [
        "Daily development environment",
        "Frontend & backend work",
        "Integrated development workflow",
      ],
    },
    {
      icon: SiPostman,
      label: "Postman",
      color: "#FF6C37",
      description:
        "I use Postman to test and debug REST APIs while developing backend services and integrating them with frontend applications.",
      highlights: [
        "REST API testing",
        "Endpoint debugging",
        "API development workflow",
      ],
    },
    {
      icon: SiCloudinary,
      label: "Cloudinary",
      color: "#F58220",
      description:
        "I use cloud media services when products need image uploads and CDN-backed assets.",
      highlights: [
        "Used in shipped apps",
        "Media uploads",
        "Cloud media management",
      ],
    },
    {
      icon: SiAxios,
      label: "Axios",
      color: "#5A29E4",
      description:
        "I use Axios to connect frontend applications with backend and external APIs, handling requests and responses between application layers.",
      highlights: [
        "Frontend API communication",
        "REST API requests",
        "External API integration",
      ],
    },
    {
      icon: SiVercel,
      label: "Vercel",
      color: "#000000",
      description:
        "I use Vercel to deploy and host modern frontend and Next.js applications.",
      highlights: [
        "Next.js deployments",
        "Production hosting",
        "Frontend deployment",
      ],
    },
    {
      icon: SiFigma,
      label: "Figma",
      color: "#F24E1E",
      description:
        "I use Figma when working with UI designs and translating design concepts into responsive frontend implementations.",
      highlights: [
        "UI implementation",
        "Design-to-code workflow",
        "Frontend planning",
      ],
    },
    {
      icon: SiDocker,
      label: "Docker",
      color: "#2496ED",
      description:
        "I use Docker to containerize applications and create consistent environments between development and deployment.",
      highlights: [
        "Application containers",
        "Consistent environments",
        "Deployment workflows",
      ],
    },
    {
      icon: SiUnity,
      label: "Unity",
      color: "#000000",
      description:
        "I use Unity for personal game-development projects, experimenting with 3D gameplay systems, player controllers, interactions, and puzzle mechanics.",
      highlights: [
        "3D game development",
        "Gameplay systems",
        "Interactive prototypes",
      ],
    },
  ]
};