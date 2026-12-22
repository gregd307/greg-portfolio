import React, { useEffect, useMemo, useState } from "react";
import {
  CheckCircle2,
  Copy,
  ExternalLink,
  Film,
  Flame,
  FolderGit2,
  Github,
  Mail,
  MapPin,
  Maximize2,
  Play,
  Server,
  Terminal,
  Wrench,
  X,
} from "lucide-react";
import {
  CASE_STUDIES,
  DEMOS,
  REPOS,
  SERVICE_TRACKS,
  SKILL_GROUPS,
  type DemoItem,
  type ProjectCategory,
  type ServiceTrack,
  type SiteMode,
} from "./data/portfolioData";

const ACCENT_DOT: Record<string, string> = {
  cyan: "#38bdf8",
  amber: "#f59e0b",
  emerald: "#34d399",
  violet: "#a78bfa",
};

function readInitialMode(): SiteMode {
  const path = window.location.pathname.toLowerCase();
  const hash = window.location.hash.toLowerCase();
  if (path.includes("chaos") || hash.includes("chaos")) return "chaos-craft";
  return "devops";
}

export default function App() {
  const [siteMode, setSiteMode] = useState<SiteMode>(readInitialMode);
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>("All");
  const [activeTrack, setActiveTrack] = useState<ServiceTrack["id"]>(
    readInitialMode() === "chaos-craft" ? "fabrication" : "devops"
  );
  const [activeDemo, setActiveDemo] = useState<DemoItem | null>(null);

  const [selectedService, setSelectedService] = useState<string>(
    readInitialMode() === "chaos-craft"
      ? "Wholesale Laser-Engraved Tumblers & Decor"
      : "CI/CD Pipeline Build (GitLab / Jenkins)"
  );
  const [clientName, setClientName] = useState<string>("");
  const [projectNotes, setProjectNotes] = useState<string>("");
  const [copied, setCopied] = useState<boolean>(false);

  const isDevOps = siteMode === "devops";

  useEffect(() => {
    const onPopState = () => {
      const next = readInitialMode();
      setSiteMode(next);
      setActiveCategory("All");
      setActiveTrack(next === "chaos-craft" ? "fabrication" : "devops");
    };
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);

  useEffect(() => {
    document.title = isDevOps
      ? "Greg — DevOps Consulting, Ansible & Linux Automation"
      : "Chaos Craft Creations — CNC Fabrication, Laser Engraving & Ice Carving Tools";
  }, [isDevOps]);

  function switchMode(next: SiteMode) {
    if (next === siteMode) return;
    setSiteMode(next);
    setActiveCategory("All");
    const nextTrack: ServiceTrack["id"] = next === "chaos-craft" ? "fabrication" : "devops";
    setActiveTrack(nextTrack);
    const defaultPkg =
      SERVICE_TRACKS.find((t) => t.id === nextTrack)?.packages[0]?.title ??
      "Custom Project Inquiry";
    setSelectedService(defaultPkg);
    const base = (import.meta.env.BASE_URL || "/").replace(/\/$/, "");
    const targetPath = `${base}/${next === "chaos-craft" ? "chaos-craft" : "devops"}`;
    window.history.pushState({ mode: next }, "", targetPath);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  const modeDemos = useMemo(
    () => DEMOS.filter((d) => d.brand === siteMode),
    [siteMode]
  );

  const modeCases = useMemo(
    () => CASE_STUDIES.filter((c) => c.brand === siteMode),
    [siteMode]
  );

  const modeTracks = useMemo(
    () => SERVICE_TRACKS.filter((t) => t.brand === siteMode),
    [siteMode]
  );

  const currentTrack = useMemo(
    () => modeTracks.find((t) => t.id === activeTrack) ?? modeTracks[0],
    [modeTracks, activeTrack]
  );

  const modeRepos = useMemo(
    () => REPOS.filter((r) => r.brands.includes(siteMode)),
    [siteMode]
  );

  const modeCategories = useMemo<ProjectCategory[]>(() => {
    const cats = Array.from(new Set(modeRepos.map((r) => r.category)));
    return ["All", ...cats];
  }, [modeRepos]);

  const filteredRepos = useMemo(() => {
    if (activeCategory === "All") return modeRepos;
    return modeRepos.filter((r) => r.category === activeCategory);
  }, [modeRepos, activeCategory]);

  const modeSkills = useMemo(
    () => SKILL_GROUPS.filter((g) => g.brands.includes(siteMode)),
    [siteMode]
  );

  const allPackageTitles = useMemo(
    () => [
      ...modeTracks.flatMap((t) => t.packages.map((p) => p.title)),
      isDevOps
        ? "Private Repo Walkthrough / Custom DevOps Inquiry"
        : "Custom Wholesale / CNC Fabrication Inquiry",
    ],
    [modeTracks, isDevOps]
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
      `Track: ${isDevOps ? "DevOps & Automation Consulting" : "Chaos Craft Creations"}`,
      `Interested in: ${selectedService}`,
      clientName.trim() ? `Name / Company: ${clientName.trim()}` : null,
      ``,
      `Project details:`,
      projectNotes.trim() ||
        (isDevOps
          ? "(Share your stack, servers, CI/CD platform, or timeline.)"
          : "(Share item type, quantity, dimensions, material, or target date.)"),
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
    `${isDevOps ? "[DevOps]" : "[Chaos Craft]"} Inquiry: ${selectedService}`
  )}&body=${encodeURIComponent(buildBriefText())}`;

  return (
    <div className={isDevOps ? "theme-devops" : "theme-chaos"}>
      <header className="nav">
        <div className="container nav-inner">
          <a
            href={isDevOps ? "/devops" : "/chaos-craft"}
            className="brand"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
          >
            <span className="brand-mark">{isDevOps ? "G" : "C"}</span>
            <span>{isDevOps ? "GREG // DEVOPS & OPS" : "CHAOS CRAFT CREATIONS"}</span>
          </a>

          <div className="brand-switcher" role="tablist" aria-label="Switch portfolio focus">
            <button
              type="button"
              role="tab"
              aria-selected={isDevOps}
              className={`mode-btn ${isDevOps ? "active-devops" : ""}`}
              onClick={() => switchMode("devops")}
            >
              <Server size={14} />
              DevOps Consulting
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={!isDevOps}
              className={`mode-btn ${!isDevOps ? "active-chaos" : ""}`}
              onClick={() => switchMode("chaos-craft")}
            >
              <Flame size={14} />
              Chaos Craft Creations
            </button>
          </div>

          <nav className="nav-links" aria-label="Primary">
            <a href="#demos">Demos</a>
            <a href="#results">Results</a>
            <a href="#services">{isDevOps ? "Packages" : "Catalog"}</a>
            <a href="#projects">GitHub</a>
            <a href="#contact">Contact</a>
          </nav>
        </div>
      </header>

      <main>
        {/* HERO */}
        <section className="hero">
          <div className="container">
            <div className="hero-badge">
              <span className="pulse-dot" />
              {isDevOps
                ? "Available for Fixed-Price Remote DevOps & Linux Automation · $65–$85/hr Equivalent"
                : "Chaos Craft Creations · CNC Wood Reliefs, Laser Engraving, Ice Carving Tools & Maker Software"}
            </div>

            {isDevOps ? (
              <h1>
                Fixed-Price <span className="accent">DevOps Automation</span>, CI/CD &amp; Linux Infrastructure.
              </h1>
            ) : (
              <h1>
                Custom <span className="accent">CNC Fabrication</span>, Laser Engraving &amp; Ice Carving Systems.
              </h1>
            )}

            <p className="hero-sub">
              {isDevOps
                ? "Six years of production DevOps and Linux engineering — specializing in idempotent Ansible playbooks, GitLab/Jenkins CI/CD pipelines, rootless Docker/Podman deployments, SHA-256 verified backups, and Python automation with clear upfront pricing."
                : "Hands-on manufacturing studio in Northeast Ohio combining CNC routing, diode laser engraving, 3D printing, commercial ice carving hardware, and custom Rust/Python CAD/CAM software built for makers and local boutiques."}
            </p>

            <div className="hero-actions">
              <a href="#services" className="btn btn-primary">
                <Wrench size={16} />
                {isDevOps ? "View Fixed-Price DevOps Packages" : "Explore Wholesale & CNC Offerings"}
              </a>
              <a href="#demos" className="btn btn-secondary">
                <Play size={16} />
                {isDevOps ? "Watch Live Control Plane Demo" : "Watch ChaosCrafting & IceForge Demos"}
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
              {isDevOps ? (
                <>
                  <div className="stat-card">
                    <div className="stat-value">6+ Years</div>
                    <div className="stat-label">Production DevOps &amp; CI/CD</div>
                  </div>
                  <div className="stat-card">
                    <div className="stat-value">$125–$350+</div>
                    <div className="stat-label">Transparent Fixed-Price Scopes</div>
                  </div>
                  <div className="stat-card">
                    <div className="stat-value">15/15 Tests</div>
                    <div className="stat-label">Sanitized Public DevOps Toolkit</div>
                  </div>
                  <div className="stat-card">
                    <div className="stat-value">Remote</div>
                    <div className="stat-label">Fast Evening &amp; Weekend Delivery</div>
                  </div>
                </>
              ) : (
                <>
                  <div className="stat-card">
                    <div className="stat-value">CNC · Laser · 3D</div>
                    <div className="stat-label">In-House Multi-Machine Shop</div>
                  </div>
                  <div className="stat-card">
                    <div className="stat-value">2 Live Demos</div>
                    <div className="stat-label">ChaosCrafting Studio &amp; IceForge</div>
                  </div>
                  <div className="stat-card">
                    <div className="stat-value">Boutique Ready</div>
                    <div className="stat-label">Wholesale Tumblers, Signs &amp; Decor</div>
                  </div>
                  <div className="stat-card">
                    <div className="stat-value">IceCAM</div>
                    <div className="stat-label">ShopBot Batching &amp; Ice Hardware</div>
                  </div>
                </>
              )}
            </div>
          </div>
        </section>

        {/* VIDEO DEMOS */}
        <section id="demos" className="section">
          <div className="container">
            <div className="section-header">
              <div>
                <div className="eyebrow">Live Software Recordings</div>
                <h2>{isDevOps ? "Live Infrastructure & Control Plane Demo" : "Chaos Craft & IceForge Software Demos"}</h2>
                <p className="section-desc">
                  {isDevOps
                    ? "Recorded directly from my running FastAPI + SQLite WAL orchestration server powering an Ansible-provisioned Linux cluster."
                    : "Real screen captures recorded from my Rust/Tauri 3D wood relief studio and Python/PySide6 ShopBot ice carving batch compiler."}
                </p>
              </div>
            </div>

            <div className={`demos-grid ${modeDemos.length === 1 ? "demos-grid-1" : "demos-grid-2"}`}>
              {modeDemos.map((demo) => (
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

        {/* OUTCOME CASE STUDIES */}
        <section id="results" className="section">
          <div className="container">
            <div className="section-header">
              <div>
                <div className="eyebrow">Proof of Execution</div>
                <h2>{isDevOps ? "Infrastructure Case Studies" : "Fabrication & Engineering Highlights"}</h2>
              </div>
            </div>

            <div className="cases-grid">
              {modeCases.map((cs) => (
                <article key={cs.title} className="case-card">
                  <span className={`badge ${isDevOps ? "badge-cyan" : "badge-amber"}`}>{cs.tag}</span>
                  <h3>{cs.title}</h3>
                  <p className="case-row">
                    <strong>Problem:</strong> {cs.problem}
                  </p>
                  <p className="case-row">
                    <strong>Solution:</strong> {cs.solution}
                  </p>
                  <p className="case-row">
                    <strong>Result:</strong> {cs.result}
                  </p>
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
                <div className="eyebrow">{isDevOps ? "Hire & Collaborate" : "Wholesale & Custom Orders"}</div>
                <h2>
                  {isDevOps
                    ? "DevOps & Automation Service Packages"
                    : "Chaos Craft Creations — Products & Services"}
                </h2>
                <p className="section-desc">
                  {isDevOps
                    ? "Clear scope, transparent starting prices, and fast turnaround for remote DevOps engineering and small-business automation."
                    : "Wholesale boutique runs, CNC wood reliefs, commercial ice carving tools, and tested digital CNC/laser files."}
                </p>
              </div>
            </div>

            {modeTracks.length > 1 && (
              <div className="tabs" role="tablist" aria-label="Service tracks">
                {modeTracks.map((track) => (
                  <button
                    key={track.id}
                    type="button"
                    role="tab"
                    aria-selected={currentTrack.id === track.id}
                    className={`tab-btn ${currentTrack.id === track.id ? "active" : ""}`}
                    onClick={() => setActiveTrack(track.id)}
                  >
                    {track.label}
                  </button>
                ))}
              </div>
            )}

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
                <h2>{isDevOps ? "DevOps, Automation & IoT Repositories" : "Fabrication, CNC & IoT Repositories"}</h2>
                <p className="section-desc">
                  {isDevOps
                    ? "Public sanitized DevOps & IoT code samples alongside private production cluster repositories."
                    : "Custom desktop CAD/CAM software, 5-axis CNC grinding kinematics, and sanitized ESP32/Arduino holiday controllers."}
                </p>
              </div>

              <div className="filter-row" role="group" aria-label="Filter projects by category">
                {modeCategories.map((cat) => (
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
                          style={{
                            verticalAlign: "-2px",
                            marginRight: 6,
                            color: isDevOps ? "var(--cyan)" : "var(--amber)",
                          }}
                        />
                        {repo.name}
                      </span>
                      <span className={`repo-vis ${repo.isPrivate ? "" : "public"}`}>
                        {repo.isPrivate ? "Private" : repo.sanitizedPublicReady ? "Public · Sanitized" : "Public"}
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
                <div className="eyebrow">{isDevOps ? "Core Stack" : "Shop & Engineering Stack"}</div>
                <h2>{isDevOps ? "DevOps & Automation Capabilities" : "Fabrication & Maker Capabilities"}</h2>
              </div>
            </div>

            <div className="skills-grid skills-grid-3">
              {modeSkills.map((group) => (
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
                <h2>{isDevOps ? "Book a DevOps Contract" : "Start a Chaos Craft Order or Custom Build"}</h2>
                <p className="section-desc">
                  {isDevOps
                    ? "Well-scoped fixed-price DevOps deliverables ($125–$350+) or $65–$85/hr consulting with fast turnaround."
                    : "Wholesale boutique runs, custom CNC reliefs, commercial ice carving tools, or ShopBot automation."}
                </p>
              </div>
            </div>

            <div className="contact-grid">
              <div className="contact-info">
                <h3 style={{ fontSize: "1.2rem" }}>Direct Contact</h3>
                <p style={{ color: "var(--text-muted)", fontSize: "0.92rem" }}>
                  {isDevOps
                    ? "Evening & weekend availability for remote DevOps projects — zero daytime on-call overhead."
                    : "Local pickup or wholesale delivery in Northeast Ohio, plus nationwide shipping for hardware & digital files."}
                </p>

                <div style={{ display: "flex", flexDirection: "column", gap: 12, marginTop: 4 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 10, fontSize: "0.92rem" }}>
                    <Mail size={17} color={isDevOps ? "#38bdf8" : "#f59e0b"} />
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
                    <span>Mentor / Northeast Ohio · {isDevOps ? "Remote Worldwide" : "Local Wholesale & Shipping"}</span>
                  </div>
                  <div style={{ display: "flex", alignItems: "center", gap: 10, fontSize: "0.92rem" }}>
                    <Terminal size={17} color="#a78bfa" />
                    <span>
                      {isDevOps
                        ? "Upwork · Fiverr · Contra · Direct Fixed-Price"
                        : "Boutique Wholesale · Direct Custom Orders · Digital Packs"}
                    </span>
                  </div>
                </div>
              </div>

              <div className="contact-form">
                <div className="field">
                  <label htmlFor="service-select">Service or Product</label>
                  <select
                    id="service-select"
                    value={selectedService}
                    onChange={(e) => setSelectedService(e.target.value)}
                  >
                    {allPackageTitles.map((title) => (
                      <option key={title} value={title}>
                        {title}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="field">
                  <label htmlFor="client-name">Your Name / Company</label>
                  <input
                    id="client-name"
                    type="text"
                    placeholder={isDevOps ? "Jane Doe · Acme Engineering" : "Jane Doe · Lakefront Boutique"}
                    value={clientName}
                    onChange={(e) => setClientName(e.target.value)}
                  />
                </div>

                <div className="field">
                  <label htmlFor="project-notes">Project Brief</label>
                  <textarea
                    id="project-notes"
                    placeholder={
                      isDevOps
                        ? "Describe your CI/CD stack, Linux servers, Ansible goals, or timeline..."
                        : "Describe quantity, wood/tumbler specs, ice carving setup, or target date..."
                    }
                    value={projectNotes}
                    onChange={(e) => setProjectNotes(e.target.value)}
                  />
                </div>

                <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
                  <a href={mailtoHref} className="btn btn-primary" style={{ flex: 1 }}>
                    <Mail size={15} />
                    Open Email Draft
                  </a>
                  <button type="button" className="btn btn-secondary" onClick={handleCopyBrief}>
                    <Copy size={15} />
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
          <span>
            © {new Date().getFullYear()} {isDevOps ? "Greg · DevOps & Automation Consulting" : "Chaos Craft Creations"}
          </span>
          <div style={{ display: "flex", gap: 14, alignItems: "center" }}>
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              onClick={() => switchMode(isDevOps ? "chaos-craft" : "devops")}
            >
              Switch to {isDevOps ? "Chaos Craft Creations" : "DevOps Consulting"}
            </button>
            <span className="mono">github.com/gregd307</span>
          </div>
        </div>
      </footer>

      {activeDemo && (
        <div
          className="modal-backdrop"
          onClick={() => setActiveDemo(null)}
          role="dialog"
          aria-modal="true"
          aria-label={activeDemo.title}
        >
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <div className="modal-head">
              <div>
                <span className={`badge badge-${activeDemo.accent}`}>{activeDemo.badge}</span>
                <h3 style={{ fontSize: "1.35rem", marginTop: 6 }}>{activeDemo.title}</h3>
                <p style={{ color: "var(--text-muted)", fontSize: "0.88rem" }}>{activeDemo.subtitle}</p>
              </div>
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                onClick={() => setActiveDemo(null)}
                aria-label="Close demo modal"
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

            <p style={{ color: "var(--text-muted)", fontSize: "0.92rem" }}>{activeDemo.description}</p>

            <ul className="checklist">
              {activeDemo.highlights.map((h) => (
                <li key={h}>
                  <CheckCircle2 size={15} color="#34d399" style={{ flexShrink: 0, marginTop: 2 }} />
                  <span>{h}</span>
                </li>
              ))}
            </ul>

            <div className="demo-footer">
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
                  const title = activeDemo.title;
                  setActiveDemo(null);
                  jumpToInquiry(`Private Repo Walkthrough: ${title}`);
                }}
              >
                Request Walkthrough
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
