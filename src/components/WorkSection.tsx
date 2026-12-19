const technologyIcons: Record<string, string> = {
  "Next.js": "nextjs/nextjs-original",
  Laravel: "laravel/laravel-original",
  PostgreSQL: "postgresql/postgresql-original",
  React: "react/react-original",
  Electron: "electron/electron-original",
  SQLite: "sqlite/sqlite-original",
  "Spring Boot": "spring/spring-original",
  Python: "python/python-original",
};

function Arrow() {
  return <span aria-hidden="true">↗</span>;
}

function SkillIcon() {
  return <svg className="skill-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 3 14 8l5-2-2 5 5 2-5 2 2 5-5-2-2 5-2-5-5 2 2-5-5-2 5-2-2-5 5 2Z" /><circle cx="12" cy="13" r="2" /></svg>;
}

function TechnologyIcon({ label }: { label: string }) {
  const icon = technologyIcons[label];
  return icon ? <img className="technology-icon" src={`https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/${icon}.svg`} alt="" loading="lazy" /> : <SkillIcon />;
}

function TechTag({ label }: { label: string }) {
  return <span className="tech-tag"><TechnologyIcon label={label} />{label}</span>;
}

const projects = [
  {
    number: "01",
    name: "Secure Remote Education Platform",
    type: "FULL STACK · LIVE",
    description: "A secure learning platform with authentication, role based access, protected payments, and API rate limiting.",
    stack: ["Next.js", "Laravel", "PostgreSQL", "RBAC"],
    href: "#contact",
    linkLabel: "Ask me about it",
    tone: "lavender",
  },
  {
    number: "02",
    name: "GS1 Barcode & Label Management",
    type: "DESKTOP · PROFESSIONAL PROJECT",
    description: "A cross platform desktop app for GS1 compliant barcode generation and label design, backed by licensing and GTIN/SSCC aggregation APIs.",
    stack: ["React", "Electron", "SQLite", "Spring Boot"],
    href: "#contact",
    linkLabel: "Project details",
    tone: "mint",
  },
  {
    number: "03",
    name: "Face Recognition Attendance",
    type: "COMPUTER VISION · 95%+ ACCURACY",
    description: "Real time face recognition with automated attendance logs, CSV exports, and a simple desktop interface.",
    stack: ["Python", "OpenCV", "Pandas", "Tkinter"],
    href: "https://github.com/Prince-Sharm-a",
    linkLabel: "View on GitHub ↗",
    tone: "peach",
  },
];

function ProjectVisual({ number }: { number: string }) {
  return (
    <div className="project-visual">
      <span className="project-number">{number} / 03</span>
      {number === "01" && (
        <div className="visual-learning">
          <span className="visual-icon">✳</span>
          <div className="visual-panel">
            <small>YOUR LEARNING SPACE</small>
            <b>Keep moving<br />forward.</b>
            <i>Explore courses <span>↗</span></i>
          </div>
          <div className="visual-stamp">LEARN<br />ANYWHERE</div>
        </div>
      )}
      {number === "02" && (
        <div className="visual-labels">
          <div className="barcode">▥ ▥ ▥ ▥<small>GS1 · GTIN-13</small></div>
          <div className="label-card">
            <small>PRODUCT LABEL</small>
            <b>FRESH<br />GOODS</b>
            <span>01 23456 78901 2</span>
          </div>
          <span className="visual-spark">✳</span>
        </div>
      )}
      {number === "03" && (
        <div className="visual-face">
          <div className="face-frame">
            <span>●</span>
            <div className="face-shape"><i /><b /><em /></div>
            <small>FACE DETECTED</small>
          </div>
          <div className="scan-text">MATCH FOUND <b>95.8%</b></div>
          <span className="visual-spark">✳</span>
        </div>
      )}
    </div>
  );
}

function ProjectCard({ project }: { project: (typeof projects)[number] }) {
  const external = project.href.startsWith("http");

  return (
    <article className={`project-card ${project.tone}`}>
      <ProjectVisual number={project.number} />
      <div className="project-info">
        <div className="project-meta">{project.type}</div>
        <h3>{project.name}</h3>
        <p>{project.description}</p>
        <div className="project-footer">
          <div className="tag-list">
            {project.stack.map((tag) => <TechTag key={tag} label={tag} />)}
          </div>
          <a href={project.href} target={external ? "_blank" : undefined} rel={external ? "noreferrer" : undefined} aria-label={project.linkLabel}>
            {project.number === "03" ? project.linkLabel : "Details"} <Arrow />
          </a>
        </div>
      </div>
    </article>
  );
}

export default function WorkSection() {
  return (
    <section className="work-section section-pad" id="work">
      <div className="page-width">
        <div className="section-heading">
          <div>
            <p className="eyebrow">SELECTED WORK <span className="eyebrow-divider">/</span> 2024—26</p>
            <h2>Things I&apos;ve <em>built.</em></h2>
          </div>
          <p className="section-note">A few projects where I brought<br />an idea from code to reality.</p>
        </div>
        <div className="project-grid">
          {projects.map((project) => <ProjectCard key={project.number} project={project} />)}
        </div>
      </div>
    </section>
  );
}
