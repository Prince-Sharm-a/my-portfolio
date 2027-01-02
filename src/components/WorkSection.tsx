import educationArtwork from "../assets/project-education.svg";
import labelArtwork from "../assets/project-label-management.svg";
import attendanceArtwork from "../assets/project-attendance.svg";
import renderIcon from "../assets/render.svg";
import opencvIcon from "../assets/opencv.svg";
import pandasIcon from "../assets/pandas.svg";
import { useEffect, useRef, useState, type MouseEvent as ReactMouseEvent, type PointerEvent as ReactPointerEvent } from "react";

const technologyIcons: Record<string, string> = {
  "Next.js": "nextjs/nextjs-original",
  Laravel: "laravel/laravel-original",
  PostgreSQL: "postgresql/postgresql-original",
  React: "react/react-original",
  Electron: "electron/electron-original",
  SQLite: "sqlite/sqlite-original",
  "Spring Boot": "spring/spring-original",
  Python: "python/python-original",
  Supabase: "supabase/supabase-original",
  Vercel: "vercel/vercel-original",
};

function SkillIcon({ label }: { label: string }) {
  const icon = label === "RBAC" ? (
    <>
      <path d="M12 3 19 6v5c0 4.6-2.9 7.8-7 10-4.1-2.2-7-5.4-7-10V6Z" />
      <path d="m9 12 2 2 4-4" />
    </>
  ) : label === "Tkinter" ? (
    <>
      <rect x="3" y="4" width="18" height="16" rx="2" />
      <path d="M3 9h18M7 6.5h.01M10 6.5h.01" />
    </>
  ) : label === "DSA" || label === "Data Structures & Algorithms" ? (
    <>
      <circle cx="6" cy="6" r="2" /><circle cx="18" cy="6" r="2" />
      <circle cx="12" cy="18" r="2" />
      <path d="M8 7.5 11 16M16 7.5 13 16M8 6h8" />
    </>
  ) : (
    <>
      <path d="M12 3 14 8l5-2-2 5 5 2-5 2 2 5-5-2-2 5-2-5-5 2 2-5-5-2 5-2-2-5 5 2Z" />
      <circle cx="12" cy="13" r="2" />
    </>
  );

  return (
    <svg
      className="skill-icon"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {icon}
    </svg>
  );
}

function TechnologyIcon({ label }: { label: string }) {
  const icon = technologyIcons[label];
  const localIcon: Record<string, string> = {
    Render: renderIcon,
    OpenCV: opencvIcon,
    Pandas: pandasIcon,
  };
  if (localIcon[label]) {
    return <img className="technology-icon" src={localIcon[label]} alt="" />;
  }

  return icon ? (
    <img
      className="technology-icon"
      src={`https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/${icon}.svg`}
      alt=""
      loading="lazy"
    />
  ) : (
    <SkillIcon label={label} />
  );
}

function TechTag({ label }: { label: string }) {
  return (
    <span className="tech-tag">
      <TechnologyIcon label={label} />
      {label}
    </span>
  );
}

const projects = [
  {
    number: "01",
    name: "Secure Remote Education Platform",
    type: "FULL STACK · LIVE",
    description:
      "A secure learning platform with authentication, role based access, protected payments, and API rate limiting.",
    stack: [
      "Next.js",
      "Laravel",
      "PostgreSQL",
      "RBAC",
      "Supabase",
      "Vercel",
      "Render",
    ],
    href: "#contact",
    linkLabel: "Ask me about it",
    tone: "lavender",
  },
  {
    number: "02",
    name: "GS1 Barcode & Label Management",
    type: "DESKTOP · PROFESSIONAL PROJECT",
    description:
      "A cross platform desktop app for GS1 compliant barcode generation and label design, backed by licensing and GTIN/SSCC aggregation APIs.",
    stack: ["React", "Electron", "SQLite", "Spring Boot"],
    href: "#contact",
    linkLabel: "Project details",
    tone: "mint",
  },
  {
    number: "03",
    name: "Face Recognition Attendance",
    type: "COMPUTER VISION · 95%+ ACCURACY",
    description:
      "Real time face recognition with automated attendance logs, CSV exports, and a simple desktop interface.",
    stack: ["Python", "OpenCV", "Pandas", "Tkinter"],
    href: "https://github.com/Prince-Sharm-a",
    linkLabel: "View on GitHub ↗",
    tone: "peach",
  },
];

const projectArtwork: Record<string, string> = {
  "01": educationArtwork,
  "02": labelArtwork,
  "03": attendanceArtwork,
};

function ProjectVisual({ number }: { number: string }) {
  return (
    <div className="project-visual">
      <span className="project-number">{number} / 0{projects.length}</span>
      <img
        className="project-artwork"
        src={projectArtwork[number]}
        alt=""
        aria-hidden="true"
      />
    </div>
  );
}

function ProjectCard({ project }: { project: (typeof projects)[number] }) {
  const external = project.href.startsWith("http");

  return (
    <article
      className={`project-card ${project.tone} card-${project.number.substring(1)}`}
    >
      <ProjectVisual number={project.number} />
      <div className="project-info">
        <div className="project-meta">{project.type}</div>
        <h3>{project.name}</h3>
        <p>{project.description}</p>
        <div className="project-footer">
          <div className="tag-list">
            {project.stack.map((tag) => (
              <TechTag key={tag} label={tag} />
            ))}
          </div>
          <a
            href={project.href}
            target={external ? "_blank" : undefined}
            rel={external ? "noreferrer" : undefined}
            aria-label={project.linkLabel}
          >
            {project.number === "03" ? project.linkLabel : "Details"}
          </a>
        </div>
      </div>
    </article>
  );
}

export default function WorkSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const gridRef = useRef<HTMLDivElement>(null);
  const swipeStartRef = useRef<{ x: number; y: number; pointerId: number } | null>(null);
  const suppressClickRef = useRef(false);

  const handlePointerDown = (event: ReactPointerEvent<HTMLDivElement>) => {
    suppressClickRef.current = false;
    if (event.pointerType === "mouse" || !event.isPrimary) return;
    swipeStartRef.current = {
      x: event.clientX,
      y: event.clientY,
      pointerId: event.pointerId,
    };
  };

  const handlePointerUp = (event: ReactPointerEvent<HTMLDivElement>) => {
    const start = swipeStartRef.current;
    swipeStartRef.current = null;
    if (!start || start.pointerId !== event.pointerId) return;

    const deltaX = event.clientX - start.x;
    const deltaY = event.clientY - start.y;
    if (Math.abs(deltaX) < 44 || Math.abs(deltaX) < Math.abs(deltaY) * 1.2) return;

    suppressClickRef.current = true;
    const direction = deltaX < 0 ? 1 : -1;
    setActiveIndex((current) => (current + direction + projects.length) % projects.length);
  };

  const handleClickCapture = (event: ReactMouseEvent<HTMLDivElement>) => {
    if (!suppressClickRef.current) return;
    event.preventDefault();
    event.stopPropagation();
    suppressClickRef.current = false;
  };

  useEffect(() => {
    const element = gridRef.current;
    if (!element) return;

    let lastScroll = 0;

    const handleWheel = (event: WheelEvent) => {
      if (Math.abs(event.deltaX) <= Math.abs(event.deltaY)) {
        return;
      }
      event.preventDefault();

      const now = Date.now();
      if (now -lastScroll < 700) return;

      // if (Math.abs(event.deltaX) < 10) return;
      
      lastScroll = now;

      setActiveIndex((current) => {
        const direction = event.deltaX > 0 ? 1 : -1;

        return (current + direction + projects.length) % projects.length;
      });
    };

    element.addEventListener("wheel", handleWheel, { passive: false });

    return () => {
      element.removeEventListener("wheel", handleWheel);
    }
  },[]);

  return (
    <section className="work-section section-pad" id="work">
      <div className="page-width">
        <div className="section-heading">
          <div>
            <p className="eyebrow">
              SELECTED WORK <span className="eyebrow-divider">/</span> 2024—26
            </p>
            <h2>
              Things I&apos;ve <em>built.</em>
            </h2>
          </div>
          <p className="section-note">
            A few projects where I brought
            <br />
            an idea from code to reality.
          </p>
        </div>
        <div
          className="project-grid"
          ref={gridRef}
          onPointerDown={handlePointerDown}
          onPointerUp={handlePointerUp}
          onPointerCancel={() => { swipeStartRef.current = null; }}
          onClickCapture={handleClickCapture}
        >
          {projects.map((project, index) => {
            const total = projects.length;

            let position =
              (index - activeIndex + projects.length) % projects.length;

            if (position > total / 2) {
              position -= total;
            }

            let positionClass = "position-hidden";

            if (position === 0) {
              positionClass = "position-center";
            } else if (position === 1) {
              positionClass = "position-right";
            } else if (position === -1) {
              positionClass = "position-left";
            } else if (position === 2) {
              positionClass = "position-right-far";
            } else if (position === -2) {
              positionClass = "position-left-far";
            }

            return (
              <div
                className={`project-card-wrapper ${positionClass}`}
                key={project.number}
              >
                <ProjectCard project={project} />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
