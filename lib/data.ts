import type {
  Certification,
  Education,
  ExperienceItem,
  FAQItem,
  Hackathon,
  Milestone,
  Profile,
  Project,
  SkillGroup,
  Stat,
} from "./types";

export const profile: Profile = {
  id: 1,
  name: "Atharva Mahajan",
  subheading: "Specialized Hardware & Backend Developer · Full-Time Freelancer",
  photoUrl: null,
  email: "mahajanatharvafr@gmail.com",
  place: "Surat, Gujarat, India",
  socialLinks: {
    github: "https://github.com/mahajanatharva1042",
    instagram: "https://www.instagram.com/mahajan.atharva.fr/",
    leetcode: "",
    twitter: "https://x.com/MahajanAtharvFR",
    whatsapp: "",
  },
  bio: "I'm a full-time freelance hardware and backend developer from Surat who likes working close to the metal. My focus is real-time graphics and GPU programming — Vulkan and DirectX 12 pipelines, HLSL/GLSL compute shaders, runtime hooks and reverse engineering in modern C++ — alongside Python backends that serve ML models at the edge and in the cloud.\n\nRecently I've been building a PS4 Pro-style checkerboard rendering mod for Red Dead Redemption 2 and a KAN-gated edge–cloud routing layer for retail POS analytics. I also build cross-platform apps with Flutter/Dart and collaborate on open-source projects, including the CropIQ smart-agriculture ecosystem. Over the last year I've delivered 50+ client products — most stay private under NDA, with selected reference builds public on GitHub.\n\nI care about performance, correctness and the hardware constraints that sit underneath both — and I like shipping systems end to end, from the first shader to the deployed service. I'm available for freelance work worldwide.",
};

// Add entries here once you want education to appear in the timeline/API.
export const education: Education[] = [];

// Add your certifications here — the section stays hidden while this is empty.
export const certifications: Certification[] = [];

export const skillGroups: SkillGroup[] = [
  {
    category: "Languages",
    skills: [
      "C++20",
      "C",
      "Python",
      "Dart",
      "TypeScript",
      "JavaScript",
      "HLSL",
      "GLSL",
      "SQL",
    ],
  },
  {
    category: "Graphics & GPU",
    skills: [
      "Vulkan 1.3",
      "DirectX 12",
      "Compute Shaders",
      "MinHook",
      "RenderDoc",
      "Reverse Engineering",
      "ONNX Runtime",
      "PyTorch",
    ],
  },
  {
    category: "Backend & Infra",
    skills: [
      "FastAPI",
      "Flask",
      "PostgreSQL",
      "SQLite",
      "K3s",
      "Docker",
      "Prometheus",
      "REST APIs",
      "Rate Limiting",
    ],
  },
  {
    category: "Mobile & Web",
    skills: [
      "Flutter",
      "React",
      "Next.js",
      "Tailwind CSS",
      "Firebase",
      "TensorFlow Lite",
      "OpenCV",
    ],
  },
];

export const projects: Project[] = [
  {
    id: 1,
    title: "Checkerboard-Rendering",
    description:
      "Native ASI graphics mod that brings PlayStation 4 Pro-style half-rate 2× MSAA temporal checkerboard reconstruction to Red Dead Redemption 2 on PC. Targets GTX 1070 Ti and Vega 7 class hardware without Tensor cores: MinHook detours across the Vulkan swapchain and render passes, a 2-stage reconstruct + guided-present pipeline, MSAA velocity resolve, GPU query timing telemetry and an offline-only anti-cheat guard.",
    tags: ["C++20", "Vulkan", "DirectX 12", "HLSL", "Compute"],
    githubUrl: "https://github.com/mahajanatharva1042/Checkerboard-Rendering",
    year: "2026",
    highlight: "7 stars · PS4 Pro-style CBR for RDR2",
  },
  {
    id: 2,
    title: "Edge-Optimized POS Analytics",
    description:
      "Hybrid edge–cloud architecture for retail point-of-sale analytics. A Kolmogorov-Arnold Network acts as an interpretable gate that profiles each analytics task against live checkout load and routes it to the terminal's iGPU via ONNX Runtime or to a cloud GPU. Billing always wins: analytics pods are throttled or offloaded during checkout spikes. Ships with K3s orchestration, FastAPI, SQLite edge storage and Prometheus observability.",
    tags: ["Python", "PyTorch", "pykan", "ONNX", "FastAPI", "K3s"],
    githubUrl:
      "https://github.com/mahajanatharva1042/Edge-Optimized-POS-Analytics",
    year: "2026",
    highlight: "Interpretable KAN compute routing",
  },
  {
    id: 3,
    title: "PayNow",
    description:
      "Flutter-based digital wallet and personal-finance demo with 50+ screens: UPI-style payments, budgeting, savings goals, simulated stocks and crypto, EMI/SIP/FD/GST/income-tax calculators, loans, BNPL, insurance, rewards and streaks. Runs entirely on-device with zero network calls and a single ChangeNotifier state layer across all six Flutter platforms.",
    tags: ["Flutter", "Dart", "Fintech", "Cross-platform"],
    githubUrl: "https://github.com/mahajanatharva1042/PayNow",
    year: "2026",
    highlight: "50+ screens · zero backend",
  },
  {
    id: 4,
    title: "Software Development Guide",
    description:
      "A~2,400-line practical handbook for taking a full-stack + ML project from blank repo to production: stack selection, API and database design, auth, uploads, classical ML and LLM/RAG lifecycles, testing, CI/CD, Docker, deployment, observability and security. Includes a 150-item catalog of mistakes AI code generators make, with wrong-vs-right fixes and review checklists.",
    tags: ["Next.js", "FastAPI", "PostgreSQL", "ML", "LLM/RAG"],
    githubUrl:
      "https://github.com/mahajanatharva1042/Software-Development-Guide",
    year: "2026",
    highlight: "150 AI-code mistakes catalogued",
  },
  {
    id: 5,
    title: "CropIQ Web Portal",
    description:
      "Web portal for an AI-powered crop disease and fruit detection ecosystem. Pairs with an Android app built on TensorFlow Lite, Firebase and a trained CNN to identify crop diseases, surface recommended solutions and preventive measures, and keep farmers updated in real time.",
    tags: ["Next.js", "TypeScript", "TensorFlow Lite", "Firebase"],
    githubUrl: "https://github.com/mahajanatharva1042/CropIQ-Web-Portal",
    demoUrl: "https://cropiq-web-portal.vercel.app",
    year: "2026",
    highlight: "Smart-agriculture collaboration",
  },
];

export const experience: ExperienceItem[] = [
  {
    id: 1,
    role: "Collaborator — Checkerboard Rendering (RDR2 CBR Mod)",
    company: "Open Source · Graphics R&D",
    type: "Open Source",
    startDate: "Sep 2026",
    endDate: "Present",
    description:
      "Co-developing a native ASI graphics mod that implements PS4 Pro-style 2× MSAA temporal checkerboard reconstruction in Red Dead Redemption 2 on PC. Work spans C++20, Vulkan 1.3 and DirectX 12 interop, MinHook detours across the swapchain and render-pass path, HLSL/GLSL compute shaders, and a two-stage reconstruct + guided-present pipeline tuned for GTX 1070 Ti / Vega 7 class GPUs.",
    skills: ["C++20", "Vulkan", "DirectX 12", "HLSL/GLSL", "MinHook"],
  },
  {
    id: 2,
    role: "Full-Time Freelance Hardware & Backend Developer",
    company: "Self-employed · Freelance",
    type: "Freelance",
    startDate: "Jun 2025",
    endDate: "Present",
    description:
      "Working full-time with clients across graphics, edge ML and mobile — 50+ products delivered so far. Work includes a KAN-gated edge–cloud POS analytics platform and PayNow, a 50+ screen Flutter fintech app, and covers architecture, implementation, documentation and hand-off. Most client products stay private under NDA; selected reference builds are public on GitHub.",
    skills: ["Python", "PyTorch", "FastAPI", "ONNX Runtime", "K3s", "Flutter"],
  },
];

export function getProfile(): Profile {
  return profile;
}

export function getProjects(): Project[] {
  return projects;
}

export function getExperience(): ExperienceItem[] {
  return experience;
}

export function getEducation(): Education[] {
  return education;
}

export function getCertifications(): Certification[] {
  return certifications;
}

export function getSkillGroups(): SkillGroup[] {
  return skillGroups;
}

export function getHackathons(): Hackathon[] {
  return hackathons;
}

export const headline =
  "Specialized Hardware & Backend Developer · Full-Time Freelancer";

export const stats: Stat[] = [
  { value: 17, suffix: "", label: "Public Repos" },
  { value: 50, suffix: "+", label: "Products Delivered" },
  { value: 16, suffix: "", label: "GitHub Followers" },
  { value: 7, suffix: "", label: "Top Repo Stars" },
  { value: 2025, suffix: "", label: "Shipping Since" },
];

// Add hackathons here — the section stays hidden while this is empty.
export const hackathons: Hackathon[] = [];

export const milestones: Milestone[] = [
  {
    id: 1,
    period: "Jun 2025",
    title: "Started full-time freelance work",
    place: "Self-employed · Surat, India",
    description:
      "Went full-time freelance in hardware and backend engineering — low-level graphics experiments, Python services and cross-platform apps. Selected reference builds are public on GitHub; most client work stays private under NDA.",
    type: "project",
  },
  {
    id: 2,
    period: "Jul 2026",
    title: "PayNow — Flutter fintech app",
    place: "50+ screens · zero backend",
    description:
      "Shipped a complete digital-wallet simulation in Dart: payments, budgets, investments, calculators, loans, insurance and rewards, running fully on-device across all six Flutter platforms.",
    type: "project",
  },
  {
    id: 3,
    period: "Sep 2026",
    title: "Checkerboard Rendering for RDR2",
    place: "C++20 · Vulkan · DirectX 12",
    description:
      "Began co-developing a PS4 Pro-style temporal checkerboard reconstruction mod — MinHook detours, custom compute shaders and a bandwidth-matched guided present, tuned for pre-Tensor-core GPUs.",
    type: "project",
  },
  {
    id: 4,
    period: "Oct 2026",
    title: "Edge-Optimized POS Analytics",
    place: "PyTorch · pykan · ONNX · K3s",
    description:
      "Designed an interpretable KAN gate that routes retail analytics between a POS terminal's iGPU and cloud GPUs, keeping checkout latency untouched.",
    type: "project",
  },
  {
    id: 5,
    period: "2025 – 2026",
    title: "50+ client products delivered",
    place: "Private · under NDA",
    description:
      "Shipped more than fifty products for freelance clients across graphics, backend, ML and mobile — most of them private by client agreement, with selected reference builds published on GitHub.",
    type: "project",
  },
];

export const techStack: string[] = [
  "C++20",
  "Vulkan",
  "DirectX 12",
  "HLSL",
  "GLSL",
  "Python",
  "PyTorch",
  "ONNX Runtime",
  "FastAPI",
  "K3s",
  "Docker",
  "Flutter",
  "Dart",
  "React",
  "Next.js",
  "TypeScript",
  "TensorFlow",
  "OpenCV",
  "Firebase",
  "PostgreSQL",
  "SQLite",
  "Prometheus",
];

export const faqs: FAQItem[] = [
  {
    question: "What do I currently work on?",
    answer:
      "Hardware-adjacent software: real-time graphics and GPU compute in C++ (Vulkan, DirectX 12, HLSL/GLSL), plus Python backends that route and serve ML workloads at the edge and in the cloud. My current focus is the Checkerboard Rendering mod for Red Dead Redemption 2 and the KAN-gated Edge-Optimized POS Analytics platform.",
  },
  {
    question: "What kind of work am I open to?",
    answer:
      "I'm a full-time freelancer taking on client projects in graphics programming, GPU/performance engineering, low-level systems, backend development and applied ML. I work remotely with teams and individuals worldwide and can own a problem end to end, from architecture to deployment and hand-off.",
  },
  {
    question: "What is my strongest domain?",
    answer:
      "Low-level systems and graphics: reverse engineering, runtime detours, shader pipelines and performance tuning, paired with backend engineering. I work comfortably from C++ and GPU code up through FastAPI services and Flutter/Next.js front ends.",
  },
  {
    question: "Which technologies do I use day-to-day?",
    answer:
      "C++20 with Vulkan/DirectX 12, Python with PyTorch and FastAPI, ONNX Runtime for inference, and K3s/Docker for deployment. On the app side: Flutter/Dart, React, Next.js and TypeScript. SQLite and PostgreSQL for data.",
  },
  {
    question: "Where am I based?",
    answer:
      "Surat, Gujarat, India (IST). I collaborate remotely across time zones and I'm happy to travel for hackathons, demos or on-site work.",
  },
  {
    question: "How can someone reach me?",
    answer:
      "The contact form on this page is the fastest route — it lands directly in my inbox. You can also email mahajanatharvafr@gmail.com or reach me on GitHub and X.",
  },
];
