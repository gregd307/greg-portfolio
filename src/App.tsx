import React, { useMemo, useState } from "react";
import {
  CheckCircle2,
  Copy,
  ExternalLink,
  Film,
  FolderGit2,
  Github,
  Mail,
  MapPin,
  Maximize2,
  Play,
  Terminal,
  Wrench,
  X,
} from "lucide-react";
import {
  DEMOS,
  REPOS,
  SERVICE_TRACKS,
  SKILL_GROUPS,
  type DemoItem,
  type ProjectCategory,
  type ServiceTrack,
} from "./data/portfolioData";

const CATEGORIES: ProjectCategory[] = [
  "All",
  "DevOps & Infrastructure",
  "Software & AI",
  "CNC & Fabrication",
  "Embedded & IoT",
];

const ACCENT_DOT: Record<string, string> = {
  cyan: "#38bdf8",
  amber: "#f59e0b",
  emerald: "#34d399",
  violet: "#a78bfa",
};

export default function App() {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>("All");
  const [activeTrack, setActiveTrack] = useState<ServiceTrack["id"]>("devops");
  const [activeDemo, setActiveDemo] = useState<DemoItem | null>(null);

  // Contact / Project Brief Builder state
  const [selectedService, setSelectedService] = useState<string>("CI/CD Pipeline Build (GitLab / Jenkins)");
  const [clientName, setClientName] = useState<string>("");
  const [projectNotes, setProjectNotes] = useState<string>("");
  const [copied, setCopied] = useState<boolean>(false);

  const filteredRepos = useMemo(() => {
    if (activeCategory === "All") return REPOS;
    return REPOS.filter((r) => r.category === activeCategory);
  }, [activeCategory]);

  const currentTrack = useMemo(
    () => SERVICE_TRACKS.find((t) => t.id === activeTrack) ?? SERVICE_TRACKS[0],
    [activeTrack]
  );

  const allPackageTitles = useMemo(
    () => [
      ...SERVICE_TRACKS.flatMap((t) => t.packages.map((p) => p.title)),
      "Private Repo Walkthrough / Custom Inquiry",
    ],
    []
  );

  function jumpToInquiry(serviceTitle: string) {
    setSelectedService(serviceTitle);
    const el = document.getElementById("contact");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  }

  function buildBriefText() {
    const lines = [
      `Hi Greg,`,
      ``,
      `I'm interested in: ${selectedService}`,
      clientName.trim() ? `Name / Company: ${clientName.trim()}` : null,
      ``,
      `Project details:`,
      projectNotes.trim() || "(Tell me about your stack, timeline, or fabrication specs.)",
    ].filter((l) => l !== null);
    return lines.join("\n");
  }

  async function handleCopyBrief() {
    try {
      await navigator.clipboard.writeText(buildBriefText());
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  }

  const mailtoHref = `mailto:gregd307@gmail.com?subject=${encodeURIComponent(
    `Project Inquiry: ${selectedService}`
  )}&body=${encodeURIComponent(buildBriefText())}`;

  return (
    <>
      <header className="nav">
        <div className="container nav-inner">
          <a href="#" className="brand">
            <span className="brand-mark">G</span>
            <span>GREG // FORGE &amp; CRAFT</span>
          </a>

          <nav className="nav-links" aria-label="Primary">
            <a href="#demos">Video Demos</a>
            <a href="#services">Services</a>
            <a href="#projects">GitHub Projects</a>
            <a href="#skills">Skills</a>
            <a href="#contact">Contact</a>
          </nav>

          <a href="#contact" className="btn btn-primary btn-sm">
            Book a Project
          </a>
        </div>
      </header>

      <main>
        {/* HERO */}
        <section className="hero">
          <div className="container">
            <div className="hero-badge">
              <span className="pulse-dot" />
              Available for Remote DevOps Contracts &amp; Custom Fabrication · Northeast Ohio
            </div>

            <h1>
              DevOps Automation, <span className="accent">Custom Software</span> &amp; Digital Fabrication.
            </h1>

            <p className="hero-sub">
              Six years of production DevOps and Linux automation experience — combined with hands-on Rust/Python
              desktop engineering, CNC machining, ice carving automation, laser engraving, 3D printing, and embedded
              ESP32/Raspberry Pi systems.
            </p>

            <div className="hero-actions">
              <a href="#demos" className="btn btn-primary">
                <Play size={16} />
                Watch Live Video Demos
              </a>
              <a href="#services" className="btn btn-secondary">
                <Wrench size={16} />
                Fixed-Price Services
              </a>
              <a
                href="https://github.com/gregd307"
                target="_blank"
                rel="noreferrer"
                className="btn btn-secondary"
              >
                <Github size={16} />
                github.com/gregd307
              </a>
            </div>

            <div className="stats-row">
              <div className="stat-card">
                <div className="stat-value">6+ Years</div>
                <div className="stat-label">Professional DevOps &amp; CI/CD</div>
              </div>
              <div className="stat-card">
                <div className="stat-value">12+ Systems</div>
                <div className="stat-label">Built across Rust, Python &amp; Ansible</div>
              </div>
              <div className="stat-card">
                <div className="stat-value">3 Live Demos</div>
                <div className="stat-label">Recorded directly from running apps</div>
              </div>
              <div className="stat-card">
                <div className="stat-value">CNC · Laser · 3D</div>
                <div className="stat-label">Chaos Craft Creations &amp; IceCAM</div>
              </div>
            </div>
          </div>
        </section>

        {/* VIDEO DEMOS */}
        <section id="demos" className="section">
          <div className="container">
            <div className="section-header">
              <div>
                <div className="eyebrow">Live Software Recordings</div>
                <h2>Short Video Demos of My Work</h2>
                <p className="section-desc">
                  Real screen captures recorded directly from my running Rust/Tauri, FastAPI, and PySide6 applications.
                  Click any video to expand with full playback controls and architecture notes.
                </p>
              </div>
            </div>

            <div className="demos-grid">
              {DEMOS.map((demo) => (
                <article key={demo.id} className="demo-card">
                  <div
                    className="video-wrap"
                    onClick={() => setActiveDemo(demo)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        setActiveDemo(demo);
                      }
                    }}
                    aria-label={`Expand ${demo.title} video demo`}
                  >
                    <video
                      src={demo.videoUrl}
                      autoPlay
                      muted
                      loop
                      playsInline
                      preload="metadata"
                    />
                    <div className="video-overlay">
                      <span className="video-pill">
                        <Film size={13} />
                        {demo.duration}
                      </span>
                      <span className="video-pill">
                        <Maximize2 size={13} />
                        Expand
                      </span>
                    </div>
                  </div>

                  <div className="demo-body">
                    <span className={`badge badge-${demo.accent}`}>{demo.badge}</span>
                    <h3>{demo.title}</h3>
                    <p className="demo-subtitle">{demo.subtitle}</p>
                    <p className="demo-desc">{demo.description}</p>

                    <div className="tag-row">
                      {demo.stack.map((tech) => (
                        <span key={tech} className="tag">
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="demo-footer">
                      <span className="mono" style={{ fontSize: "0.76rem", color: "var(--text-dim)" }}>
                        {demo.repo}
                      </span>
                      <button
                        type="button"
                        className="btn btn-secondary btn-sm"
                        onClick={() => setActiveDemo(demo)}
                      >
                        <Play size={13} />
                        Inspect Demo
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* SERVICES */}
        <section id="services" className="section">
          <div className="container">
            <div className="section-header">
              <div>
                <div className="eyebrow">Hire &amp; Collaborate</div>
                <h2>Services &amp; Fixed-Price Packages</h2>
                <p className="section-desc">
                  Clear scope, transparent starting prices, and fast turnaround for remote DevOps automation, small
                  business systems, and Chaos Craft Creations fabrication.
                </p>
              </div>
            </div>

            <div className="tabs" role="tablist" aria-label="Service tracks">
              {SERVICE_TRACKS.map((track) => (
                <button
                  key={track.id}
                  type="button"
                  role="tab"
                  aria-selected={activeTrack === track.id}
                  className={`tab-btn ${activeTrack === track.id ? "active" : ""}`}
                  onClick={() => setActiveTrack(track.id)}
                >
                  {track.label}
                </button>
              ))}
            </div>

            <div className="service-banner">
              <div>
                <h3>{currentTrack.headline}</h3>
                <p>{currentTrack.summary}</p>
              </div>
              <button
                type="button"
                className="btn btn-primary btn-sm"
                onClick={() => jumpToInquiry(currentTrack.packages[0].title)}
              >
                Request a Quote
              </button>
            </div>

            <div className="services-grid">
              {currentTrack.packages.map((pkg) => (
                <article key={pkg.title} className="service-card">
                  <div className="service-top">
                    <div>
                      <h4 style={{ fontSize: "1.05rem" }}>{pkg.title}</h4>
                      <div className="service-turnaround">Typical turnaround: {pkg.turnaround}</div>
                    </div>
                    <span className="service-price">{pkg.price}</span>
                  </div>

                  <p style={{ fontSize: "0.88rem", color: "var(--text-muted)" }}>{pkg.description}</p>

                  <ul className="checklist">
                    {pkg.deliverables.map((item) => (
                      <li key={item}>
                        <CheckCircle2 size={15} color="#34d399" style={{ flexShrink: 0, marginTop: 2 }} />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div style={{ marginTop: "auto", paddingTop: 8 }}>
                    <button
                      type="button"
                      className="btn btn-secondary btn-sm"
                      style={{ width: "100%" }}
                      onClick={() => jumpToInquiry(pkg.title)}
                    >
                      Inquire About This Package
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* GITHUB PROJECTS */}
        <section id="projects" className="section">
          <div className="container">
            <div className="section-header">
              <div>
                <div className="eyebrow">GitHub Portfolio · gregd307</div>
                <h2>Systems &amp; Repositories</h2>
                <p className="section-desc">
                  Production infrastructure, desktop CAD/CAM software, CNC utilities, and embedded controllers built
                  across my GitHub repositories.
                </p>
              </div>

              <div className="filter-row" role="group" aria-label="Filter projects by category">
                {CATEGORIES.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    className={`filter-pill ${activeCategory === cat ? "active" : ""}`}
                    onClick={() => setActiveCategory(cat)}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            <div className="repos-grid">
              {filteredRepos.map((repo) => {
                const linkedDemo = repo.demoId ? DEMOS.find((d) => d.id === repo.demoId) : undefined;
                return (
                  <article key={repo.name} className="repo-card">
                    <div className="repo-head">
                      <span className="repo-name">
                        <FolderGit2
                          size={15}
                          style={{ verticalAlign: "-2px", marginRight: 6, color: "var(--amber)" }}
                        />
                        {repo.name}
                      </span>
                      <span className={`repo-vis ${repo.isPrivate ? "" : "public"}`}>
                        {repo.isPrivate ? "Private" : "Public"}
                      </span>
                    </div>

                    <p className="repo-tagline">{repo.tagline}</p>

                    <div className="tag-row">
                      {repo.highlights.map((h) => (
                        <span key={h} className="tag">
                          {h}
                        </span>
                      ))}
                    </div>

                    <div className="repo-meta">
                      <span className="mono">{repo.language}</span>
                      <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
                        {linkedDemo && (
                          <button
                            type="button"
                            className="btn btn-secondary btn-sm"
                            style={{ padding: "4px 9px", fontSize: "0.75rem" }}
                            onClick={() => setActiveDemo(linkedDemo)}
                          >
                            <Play size={12} />
                            Demo
                          </button>
                        )}
                        {repo.isPrivate ? (
                          <button
                            type="button"
                            className="btn btn-secondary btn-sm"
                            style={{ padding: "4px 9px", fontSize: "0.75rem" }}
                            onClick={() => jumpToInquiry(`Private Repo Walkthrough: ${repo.name}`)}
                          >
                            Request Walkthrough
                          </button>
                        ) : (
                          <a
                            href={repo.url}
                            target="_blank"
                            rel="noreferrer"
                            className="btn btn-secondary btn-sm"
                            style={{ padding: "4px 9px", fontSize: "0.75rem" }}
                          >
                            GitHub <ExternalLink size={12} />
                          </a>
                        )}
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* SKILLS */}
        <section id="skills" className="section">
          <div className="container">
            <div className="section-header">
              <div>
                <div className="eyebrow">Capabilities &amp; Shop Stack</div>
                <h2>Technical &amp; Fabrication Skills</h2>
              </div>
            </div>

            <div className="skills-grid">
              {SKILL_GROUPS.map((group) => (
                <div key={group.title} className="skill-card">
                  <h3>{group.title}</h3>
                  <ul className="skill-list">
                    {group.items.map((item) => (
                      <li key={item}>
                        <span
                          className="skill-dot"
                          style={{ background: ACCENT_DOT[group.accent] ?? "#f59e0b" }}
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CONTACT */}
        <section id="contact" className="section">
          <div className="container">
            <div className="section-header">
              <div>
                <div className="eyebrow">Start a Conversation</div>
                <h2>Book a DevOps Contract or Custom Build</h2>
                <p className="section-desc">
                  Fixed-price remote DevOps projects, small-business automation, or Chaos Craft Creations wholesale &amp;
                  CNC inquiries.
                </p>
              </div>
            </div>

            <div className="contact-grid">
              <div className="contact-info">
                <h3 style={{ fontSize: "1.2rem" }}>Direct Contact</h3>
                <p style={{ color: "var(--text-muted)", fontSize: "0.92rem" }}>
                  Evening &amp; weekend availability for well-scoped, fixed-price DevOps deliverables ($65–$85/hr
                  equivalent) and custom manufacturing runs.
                </p>

                <div style={{ display: "flex", flexDirection: "column", gap: 12, marginTop: 4 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 10, fontSize: "0.92rem" }}>
                    <Mail size={17} color="#f59e0b" />
                    <a href="mailto:gregd307@gmail.com">gregd307@gmail.com</a>
                  </div>
                  <div style={{ display: "flex", alignItems: "center", gap: 10, fontSize: "0.92rem" }}>
                    <Github size={17} color="#38bdf8" />
                    <a href="https://github.com/gregd307" target="_blank" rel="noreferrer">
                      github.com/gregd307
                    </a>
                  </div>
                  <div style={{ display: "flex", alignItems: "center", gap: 10, fontSize: "0.92rem" }}>
                    <MapPin size={17} color="#34d399" />
                    <span>Mentor / Northeast Ohio · Remote Worldwide</span>
                  </div>
                  <div style={{ display: "flex", alignItems: "center", gap: 10, fontSize: "0.92rem" }}>
                    <Terminal size={17} color="#a78bfa" />
                    <span>Upwork · Fiverr · Contra · Direct Fixed-Price</span>
                  </div>
                </div>
              </div>

              <div className="contact-form">
                <div className="field">
                  <label htmlFor="service-select">Service or Topic</label>
                  <select
                    id="service-select"
                    value={allPackageTitles.includes(selectedService) ? selectedService : allPackageTitles[0]}
                    onChange={(e) => setSelectedService(e.target.value)}
                  >
                    {!allPackageTitles.includes(selectedService) && (
                      <option value={selectedService}>{selectedService}</option>
                    )}
                    {allPackageTitles.map((title) => (
                      <option key={title} value={title}>
                        {title}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="field">
                  <label htmlFor="client-name">Your Name or Business</label>
                  <input
                    id="client-name"
                    type="text"
                    placeholder="e.g., Alex @ Lakefront Boutique"
                    value={clientName}
                    onChange={(e) => setClientName(e.target.value)}
                  />
                </div>

                <div className="field">
                  <label htmlFor="project-notes">Project Scope / Notes</label>
                  <textarea
                    id="project-notes"
                    placeholder="Share your CI/CD stack, automation goal, or wholesale/CNC specs..."
                    value={projectNotes}
                    onChange={(e) => setProjectNotes(e.target.value)}
                  />
                </div>

                <div style={{ display: "flex", flexWrap: "wrap", gap: 10, marginTop: 4 }}>
                  <a href={mailtoHref} className="btn btn-primary">
                    <Mail size={16} />
                    Open Email Draft
                  </a>
                  <button type="button" className="btn btn-secondary" onClick={handleCopyBrief}>
                    <Copy size={16} />
                    {copied ? "Copied Brief!" : "Copy Project Brief"}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container footer-inner">
          <span>© {new Date().getFullYear()} Greg (gregd307) · DevOps Consulting &amp; Chaos Craft Creations</span>
          <span className="mono">Rust · Python · Ansible · CNC · Laser · 3D</span>
        </div>
      </footer>

      {/* VIDEO DEMO CINEMA MODAL */}
      {activeDemo && (
        <div
          className="modal-backdrop"
          onClick={() => setActiveDemo(null)}
          role="dialog"
          aria-modal="true"
          aria-label={`${activeDemo.title} demo player`}
        >
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <div className="modal-head">
              <div>
                <span className={`badge badge-${activeDemo.accent}`} style={{ marginBottom: 6 }}>
                  {activeDemo.badge}
                </span>
                <h3 style={{ fontSize: "1.35rem" }}>{activeDemo.title}</h3>
                <p style={{ color: "var(--text-muted)", fontSize: "0.88rem" }}>{activeDemo.subtitle}</p>
              </div>
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                onClick={() => setActiveDemo(null)}
                aria-label="Close modal"
              >
                <X size={16} />
                Close
              </button>
            </div>

            <video
              className="modal-video"
              src={activeDemo.videoUrl}
              controls
              autoPlay
              loop
              playsInline
            />

            <p style={{ color: "#cbd5e1", fontSize: "0.93rem" }}>{activeDemo.description}</p>

            <ul className="checklist">
              {activeDemo.highlights.map((h) => (
                <li key={h}>
                  <CheckCircle2 size={16} color="#f59e0b" style={{ flexShrink: 0, marginTop: 2 }} />
                  <span>{h}</span>
                </li>
              ))}
            </ul>

            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 10 }}>
              <div className="tag-row">
                {activeDemo.stack.map((tech) => (
                  <span key={tech} className="tag">
                    {tech}
                  </span>
                ))}
              </div>
              <button
                type="button"
                className="btn btn-primary btn-sm"
                onClick={() => {
                  const repoName = activeDemo.repo;
                  setActiveDemo(null);
                  jumpToInquiry(`Live Walkthrough / Similar Build (${repoName})`);
                }}
              >
                Ask About This Project
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
