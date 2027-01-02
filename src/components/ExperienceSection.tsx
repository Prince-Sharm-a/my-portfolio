const technologyIcons: Record<string, string> = {
  Laravel: "laravel/laravel-original",
  React: "react/react-original",
  MySQL: "mysql/mysql-original",
  FastAPI: "fastapi/fastapi-original",
  SQLAlchemy: "sqlalchemy/sqlalchemy-original",
};

function TechTag({ label }: { label: string }) {
  const icon = technologyIcons[label];
  return (
    <span className="tech-tag experience-tech-tag">
      <span className="skill-logo">
        {icon ? (
          <img
            className="technology-icon"
            src={`https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/${icon}.svg`}
            alt=""
            loading="lazy"
          />
        ) : (
          <SkillIcon name={label === "REST APIs" ? "route" : "core"} />
        )}
      </span>
      <span className="skill-name">{label}</span>
    </span>
  );
}

function SkillIcon({ name }: { name: "route" | "core" }) {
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
      {name === "route" ? (
        <>
          <circle cx="6" cy="6" r="2" />
          <circle cx="18" cy="18" r="2" />
          <path d="M8 6h5a3 3 0 0 1 3 3v6a3 3 0 0 0 3 3M8 18h3" />
        </>
      ) : (
        <>
          <path d="M12 3 14 8l5-2-2 5 5 2-5 2 2 5-5-2-2 5-2-5-5 2 2-5-5-2 5-2-2-5 5 2Z" />
          <circle cx="12" cy="13" r="2" />
        </>
      )}
    </svg>
  );
}

const experience = [
  {
    date: "DEC 2025 — AUG 2026",
    role: "Full Stack Developer",
    company: "MXD Software Pvt. Ltd.",
    description:
      "Built Laravel and MySQL APIs and responsive React interfaces for production products. Worked across Scaart, Sports Ovation, Dev Support, Factory ERP, and Pic Match; tested APIs and supported debugging and deployments.",
    stack: ["Laravel", "React", "MySQL", "REST APIs"],
  },
  {
    date: "JUN 2025 — SEP 2025",
    role: "Software Developer Intern",
    company: "Integrated Active Monitoring Pvt. Ltd.",
    description:
      "Developed FastAPI services with SQLAlchemy and MySQL for EFSR ERP, and built React dashboard components. Shipped features through GitHub staging workflows.",
    stack: ["FastAPI", "SQLAlchemy", "React", "MySQL"],
  },
];

export default function ExperienceSection() {
  return (
    <section className="experience-section section-pad" id="experience">
      <div className="page-width">
        <div className="section-heading">
          <div>
            <p className="eyebrow">WHERE I&apos;VE BEEN</p>
            <h2>
              Experience that <em>counts.</em>
            </h2>
          </div>
        </div>
        <div className="timeline">
          {experience.map((item) => (
            <article className="timeline-item" key={item.company}>
              <div className="timeline-date">{item.date}</div>
              <div className="timeline-marker" />
              <div className="timeline-content">
                <div className="role-line">
                  <h3>{item.role}</h3>
                  <span>{item.company}</span>
                </div>
                <p>{item.description}</p>
                <div className="tag-list">
                  {item.stack.map((tag) => (
                    <TechTag key={tag} label={tag} />
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
