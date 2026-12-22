export type ProjectCategory =
  | "All"
  | "DevOps & Infrastructure"
  | "Software & AI"
  | "CNC & Fabrication"
  | "Embedded & IoT";

export interface DemoItem {
  id: string;
  title: string;
  subtitle: string;
  repo: string;
  videoUrl: string;
  duration: string;
  badge: string;
  accent: "amber" | "cyan" | "emerald";
  description: string;
  highlights: string[];
  stack: string[];
  isPrivate: boolean;
}

export interface RepoItem {
  name: string;
  tagline: string;
  category: Exclude<ProjectCategory, "All">;
  language: string;
  isPrivate: boolean;
  url: string;
  highlights: string[];
  demoId?: string;
}

export interface ServicePackage {
  title: string;
  price: string;
  turnaround: string;
  description: string;
  deliverables: string[];
}

export interface ServiceTrack {
  id: "devops" | "smb" | "fabrication";
  label: string;
  headline: string;
  summary: string;
  packages: ServicePackage[];
}

export const DEMOS: DemoItem[] = [
  {
    id: "chaoscrafting",
    title: "Chaos Crafting Studio",
    subtitle: "Offline AI Design Studio & Maker Business Suite",
    repo: "gregd307/ChaosCrafting",
    videoUrl: "/demos/chaoscrafting-demo.mp4",
    duration: "0:15",
    badge: "Desktop App · Rust + Tauri 2",
    accent: "amber",
    description:
      "Cross-platform manufacturing studio unifying CNC routers, diode lasers, and 3D printers with a pure-Rust CAD engine, real-time Three.js 3D relief previews, beginner-safe GRBL/FluidNC G-code, and an integer-cent Etsy/Shopify/boutique margin calculator.",
    highlights: [
      "Pure-Rust deterministic geometry (cc-cad, cc-solid, cc-post-grbl, cc-cost) with Ed25519 signed presets",
      "Real-time Three.js 3D wood relief rendering across Walnut, Hard Maple, Pine, Birch, and HDPE",
      "Built-in Maker Business Suite comparing Etsy, Shopify, and wholesale boutique margins & break-even counts",
    ],
    stack: ["Rust", "Tauri 2", "React 19", "TypeScript", "Three.js", "GRBL / FluidNC"],
    isPrivate: true,
  },
  {
    id: "darkfactory",
    title: "Dark Factory Control Plane",
    subtitle: "FastAPI Orchestration, Ansible Cluster & Multi-Agent Pipeline",
    repo: "gregd307/ForgeController",
    videoUrl: "/demos/darkfactory-demo.mp4",
    duration: "0:12",
    badge: "DevOps · FastAPI + Ansible + Pi Cluster",
    accent: "cyan",
    description:
      "Self-hosted distributed software factory running across a Raspberry Pi cluster (FreshHell0–FreshHell2). Combines FastAPI + SQLite WAL orchestration, Ansible + rootless Podman provisioning, SHA-256 verified incremental backups, private PKI, and a 6-role adversarial AI pipeline.",
    highlights: [
      "FastAPI REST service with SQLite WAL persistence, systemd crash recovery, and OpenAPI 3.1 telemetry",
      "Ansible playbooks & rootless Podman provisioning with strict CNC workstation isolation",
      "Adversarial multi-agent pipeline (ForgeAgents) with JSON Schema contracts & token-aware model tier routing",
    ],
    stack: ["Python", "FastAPI", "SQLite WAL", "Ansible", "Podman", "Systemd"],
    isPrivate: true,
  },
  {
    id: "iceforge",
    title: "IceForge ShopBot Batch Manager",
    subtitle: "CNC Ice Carving Bed Layout & Toolpath Compiler",
    repo: "gregd307/IceForge",
    videoUrl: "/demos/iceforge-demo.mp4",
    duration: "0:12",
    badge: "CNC Automation · Python + PySide6",
    accent: "emerald",
    description:
      "Production ShopBot .sbp batch manager engineered for commercial ice carving shops. Automatically detects cutter diameters from filenames, validates 20×40 and 40×40 ice block layouts against overlaps and unsafe clearance jogs, and renders live feed/rapid toolpath previews.",
    highlights: [
      "Live XY toolpath projection distinguishing blue cutting feeds from orange dashed rapid jogs",
      "Automatic bit-size parsing and safety guards rejecting overlaps or sub-clearance rapids",
      "Combines multi-block jobs into a single ShopBot-ready batch file with unified spindle control",
    ],
    stack: ["Python", "PySide6", "ShopBot SBP", "CNC Kinematics", "Unit Tested"],
    isPrivate: true,
  },
];

export const REPOS: RepoItem[] = [
  {
    name: "ChaosCrafting",
    tagline:
      "Beginner-friendly Windows & macOS AI Design Studio and Maker Business Suite for CNC routers, laser engravers, and 3D printers.",
    category: "Software & AI",
    language: "Rust / TypeScript",
    isPrivate: true,
    url: "https://github.com/gregd307/ChaosCrafting",
    highlights: ["Tauri 2 + React + Three.js", "Pure-Rust CAD & G-code engine", "Etsy/Shopify/Boutique pricing kit"],
    demoId: "chaoscrafting",
  },
  {
    name: "ForgeAgents",
    tagline:
      "Deterministic 6-role adversarial multi-agent pipeline controller with JSON Schema contracts and quota-aware model tier routing.",
    category: "Software & AI",
    language: "Python",
    isPrivate: true,
    url: "https://github.com/gregd307/ForgeAgents",
    highlights: ["Designer ↔ Architect contracts", "Independent QA GO/NO-GO gate", "21 unit tests · zero drift"],
    demoId: "darkfactory",
  },
  {
    name: "ForgeInfrastructure",
    tagline:
      "Ansible playbooks, inventory, cgroup memory tuning, and rootless Podman provisioning for the Dark Factory Raspberry Pi cluster.",
    category: "DevOps & Infrastructure",
    language: "Ansible / YAML",
    isPrivate: true,
    url: "https://github.com/gregd307/ForgeInfrastructure",
    highlights: ["Multi-node Pi 5 / Pi 4 topology", "Rootless Podman sockets", "Air-gapped CNC-PI isolation"],
    demoId: "darkfactory",
  },
  {
    name: "ForgeController",
    tagline:
      "Central Dark Factory orchestration REST API built with FastAPI, SQLite WAL mode, systemd hardening, and online backup verification.",
    category: "DevOps & Infrastructure",
    language: "Python",
    isPrivate: true,
    url: "https://github.com/gregd307/ForgeController",
    highlights: ["FastAPI + OpenAPI 3.1", "Online SQLite WAL backups", "SHA-256 restore verification"],
    demoId: "darkfactory",
  },
  {
    name: "ForgeBackup",
    tagline:
      "Centralized SSH/rsync incremental snapshot and disaster recovery infrastructure with hard-link deduplication and retention planning.",
    category: "DevOps & Infrastructure",
    language: "Python / Bash",
    isPrivate: true,
    url: "https://github.com/gregd307/ForgeBackup",
    highlights: ["Atomic snapshot rotation", "NAS mount & retry validation", "Reciprocal controller replication"],
  },
  {
    name: "ForgeWatch",
    tagline:
      "Zero-dependency Python alerting watchdog with anti-spam state machine and Pushover notifications for Pi cluster health and backup failures.",
    category: "DevOps & Infrastructure",
    language: "Python",
    isPrivate: true,
    url: "https://github.com/gregd307/ForgeWatch",
    highlights: ["~10 MiB RAM footprint", "mDNS + static IP fallback", "Systemd OnFailure hooks"],
  },
  {
    name: "ForgePKI",
    tagline:
      "Private Public Key Infrastructure and certificate revocation tooling for securing internal Dark Factory services.",
    category: "DevOps & Infrastructure",
    language: "Python",
    isPrivate: true,
    url: "https://github.com/gregd307/ForgePKI",
    highlights: ["Internal CA lifecycle", "Certificate revocation lists", "Automated service certs"],
  },
  {
    name: "IceForge",
    tagline:
      "ShopBot CNC ice carving batch manager and live XY toolpath visualizer for multi-block commercial ice production.",
    category: "CNC & Fabrication",
    language: "Python / PySide6",
    isPrivate: true,
    url: "https://github.com/gregd307/IceForge",
    highlights: ["4-slot 20×40 & 40×40 beds", "Overlap & clearance checks", "One-click ShopBot handoff"],
    demoId: "iceforge",
  },
  {
    name: "ForgeGrinder",
    tagline:
      "5-axis CNC tool & cutter grinder design documentation and TinyG / LinuxCNC kinematic G-code generator for endmills and V-bits.",
    category: "CNC & Fabrication",
    language: "CNC / G-code",
    isPrivate: true,
    url: "https://github.com/gregd307/ForgeGrinder",
    highlights: ["Simultaneous X/Y/Z/A/C axes", "Endmill & V-bit sharpening", "TinyG & LinuxCNC post"],
  },
  {
    name: "rock-on-ice-opstrack",
    tagline:
      "Full-stack shop operations platform for orders, stock, deliveries, and task tracking with QuickBooks integration and Docker Compose deployment.",
    category: "Software & AI",
    language: "TypeScript / Docker",
    isPrivate: true,
    url: "https://github.com/gregd307/rock-on-ice-opstrack",
    highlights: ["Next.js web + Node API", "Expo mobile companion", "QuickBooks order sync"],
  },
  {
    name: "AmmoBox-Holiday-Controller",
    tagline:
      "ESP32 3-output NeoPixel holiday lighting controller housed in an ammo box, featuring a dark-glass Web UI and Alexa voice control.",
    category: "Embedded & IoT",
    language: "C++ / ESP32",
    isPrivate: true,
    url: "https://github.com/gregd307/AmmoBox-Holiday-Controller",
    highlights: ["12 non-blocking LED sequences", "Mobile Web UI + mDNS", "Alexa fauxmoESP integration"],
  },
  {
    name: "Brewery",
    tagline:
      "Raspberry Pi automated brewing process controller with PyQt desktop interface and hardware 1-Wire temperature sensor telemetry.",
    category: "Embedded & IoT",
    language: "Python / PyQt",
    isPrivate: false,
    url: "https://github.com/gregd307/Brewery",
    highlights: ["Raspberry Pi GPIO control", "Live probe telemetry", "Public GitHub repository"],
  },
];

export const SERVICE_TRACKS: ServiceTrack[] = [
  {
    id: "devops",
    label: "DevOps & Automation",
    headline: "Fixed-Price DevOps & CI/CD Engineering",
    summary:
      "6 years of production DevOps experience. Clean, fixed-price automation packages or $65–$85/hr consulting with zero daytime on-call overhead.",
    packages: [
      {
        title: "Custom Ansible Playbooks",
        price: "From $150",
        turnaround: "2–4 days",
        description: "Idempotent server provisioning, hardening, and repeatable configuration management.",
        deliverables: ["Tested Ansible roles & inventory", "Check-mode & diff verification", "Runbook documentation"],
      },
      {
        title: "CI/CD Pipeline Build (GitLab / Jenkins)",
        price: "From $350",
        turnaround: "3–5 days",
        description: "End-to-end automated build, test, container packaging, and release pipelines.",
        deliverables: ["Pipeline-as-code config", "Runner setup & secrets hygiene", "Troubleshooting & handoff"],
      },
      {
        title: "Docker / Podman Deployment",
        price: "From $200",
        turnaround: "2–3 days",
        description: "Containerize apps with rootless Podman or Docker Compose, healthchecks, and systemd units.",
        deliverables: ["Hardened Dockerfile & Compose", "Reverse proxy / TLS wiring", "Zero-downtime restart scripts"],
      },
      {
        title: "Automated Linux Backup Systems",
        price: "From $200",
        turnaround: "2–3 days",
        description: "Rsync incremental snapshots, SHA-256 verification, retention rotation, and failure alerts.",
        deliverables: ["Systemd timer & backup scripts", "Automated restore test", "Pushover / email failure alerts"],
      },
      {
        title: "Jenkins Troubleshooting & GitLab Runners",
        price: "$125 – $175",
        turnaround: "1–2 days",
        description: "Fast root-cause diagnosis for flaky builds, broken runners, or slow CI stages.",
        deliverables: ["Fixed pipeline / runner config", "Build caching optimizations", "Summary of root causes"],
      },
      {
        title: "AWX Install & Python Automation",
        price: "$150 – $350",
        turnaround: "2–5 days",
        description: "Self-hosted AWX deployment or custom Python/Bash scripts to eliminate repetitive ops work.",
        deliverables: ["Production AWX or Python CLI", "Unit tests & error handling", "Operator documentation"],
      },
    ],
  },
  {
    id: "smb",
    label: "Small Business IT & Ops",
    headline: "Practical Automation for Shops & Local Businesses",
    summary:
      "Turnkey operational tools, backups, inventory trackers, and Raspberry Pi installations for small businesses across Northeast Ohio and remotely.",
    packages: [
      {
        title: "Automated Workstation & Server Backups",
        price: "$200 setup",
        turnaround: "2 days",
        description: "Set-and-forget encrypted local + offsite backups with automated failure alerting.",
        deliverables: ["Scheduled daily snapshots", "Integrity verification", "Recovery walkthrough"],
      },
      {
        title: "Inventory & Shop Operations Tools",
        price: "$300 – $600",
        turnaround: "1–2 weeks",
        description: "Custom lightweight web apps for order tracking, stock levels, and QuickBooks exports.",
        deliverables: ["Web dashboard & database", "CSV / QuickBooks export", "Staff quick-start guide"],
      },
      {
        title: "Raspberry Pi Digital Signage & Kiosks",
        price: "$200 + hardware",
        turnaround: "3–5 days",
        description: "Low-power, auto-booting shop displays, menu boards, or production status monitors.",
        deliverables: ["Hardened Pi OS image", "Auto-recovery watchdog", "Easy content updates"],
      },
      {
        title: "Monthly Automation Maintenance",
        price: "$100 – $200 / mo",
        turnaround: "Ongoing",
        description: "Proactive monitoring, backup checks, script updates, and priority fixes without full-time IT costs.",
        deliverables: ["Monthly health & backup audit", "Patch & script maintenance", "Priority email support"],
      },
    ],
  },
  {
    id: "fabrication",
    label: "Chaos Craft & CNC",
    headline: "Chaos Craft Creations — Wholesale, CNC & Ice Carving",
    summary:
      "Physical manufacturing, specialty ice carving hardware, and machine-ready digital design files backed by in-house CNC routers, lasers, and 3D printers.",
    packages: [
      {
        title: "Wholesale Laser-Engraved Tumblers & Decor",
        price: "Boutique Wholesale",
        turnaround: "5–10 days",
        description: "Custom-branded tumblers and interchangeable seasonal wood/acrylic decor for boutiques, bars, and venues.",
        deliverables: ["Physical sample available", "Custom local branding", "Fast repeat batch turnaround"],
      },
      {
        title: "Custom CNC Wood Reliefs & Signs",
        price: "$25 – $60+ wholesale",
        turnaround: "1 week",
        description: "3D carved wildlife, rustic home decor, and custom hardwood plaques in Walnut, Maple, or Pine.",
        deliverables: ["Precision 3D relief carving", "Sanded & finished options", "Consistent multi-unit batches"],
      },
      {
        title: "Ice Carving Specialty Tools & Software",
        price: "$50 – $249",
        turnaround: "Custom / Ready",
        description: "Aluminum ice fusion plates, leveling nail boards, wedding monograms, and ShopBot batch software (IceForge).",
        deliverables: ["Shop-tested ice hardware", "Custom CNC relief files", "ShopBot .sbp batch automation"],
      },
      {
        title: "Functional 3D Prints & Digital CNC Files",
        price: "$5 – $100",
        turnaround: "2–5 days",
        description: "Workshop jigs, tool holders, brackets, custom ESP32 holiday props, and watertight STL/SVG/LightBurn files.",
        deliverables: ["PLA / PETG functional parts", "Tested STL / SVG / DXF packs", "Machine-specific cut recipes"],
      },
    ],
  },
];

export const SKILL_GROUPS = [
  {
    title: "DevOps & Infrastructure",
    accent: "cyan",
    items: [
      "Ansible & AWX",
      "GitLab CI/CD & Jenkins",
      "Docker & Rootless Podman",
      "Kubernetes & GCP",
      "Linux & Systemd Hardening",
      "Rsync / SHA-256 Backups",
      "Private PKI & SSH Security",
      "Bash & Python Automation",
    ],
  },
  {
    title: "Software & AI Systems",
    accent: "amber",
    items: [
      "Rust & Tauri 2 Desktop Apps",
      "React, TypeScript & Next.js",
      "Three.js 3D Visualization",
      "FastAPI & SQLite WAL",
      "Python & PySide6 / PyQt",
      "Multi-Agent AI Pipelines",
      "JSON Schema Contracts",
      "QuickBooks & API Integrations",
    ],
  },
  {
    title: "CNC & Digital Fabrication",
    accent: "emerald",
    items: [
      "ShopBot & GRBL / FluidNC CNC",
      "5-Axis Tool & Cutter Grinding",
      "Ice Carving Production & CAM",
      "Diode Laser & LightBurn",
      "3D Printing (Bambu / FlashForge)",
      "STL / SVG / DXF / G-Code",
      "Wood Reliefs & Wholesale Runs",
      "Margin & Production Costing",
    ],
  },
  {
    title: "Embedded & Electronics",
    accent: "violet",
    items: [
      "ESP32 & Arduino (C++)",
      "Raspberry Pi Clusters",
      "NeoPixel / Addressable LEDs",
      "Alexa (fauxmoESP) & Web UIs",
      "1-Wire & Process Sensors",
      "Custom Holiday Props",
      "mDNS & Local IoT Control",
      "Hardware Diagnostics",
    ],
  },
];
