import type { ReactNode } from "react";

const technologyIcons: Record<string, string> = {
  Java: "java/java-original",
  Python: "python/python-original",
  JavaScript: "javascript/javascript-original",
  TypeScript: "typescript/typescript-original",
  "C++": "cplusplus/cplusplus-original",
  C: "c/c-original",
  PHP: "php/php-original",
  SQL: "azuresqldatabase/azuresqldatabase-original",
  "React.js": "react/react-original",
  React: "react/react-original",
  "Next.js": "nextjs/nextjs-original",
  Redux: "redux/redux-original",
  HTML5: "html5/html5-original",
  CSS3: "css3/css3-original",
  Laravel: "laravel/laravel-original",
  "Spring Boot": "spring/spring-original",
  Electron: "electron/electron-original",
  FastAPI: "fastapi/fastapi-original",
  Flask: "flask/flask-original",
  MySQL: "mysql/mysql-original",
  PostgreSQL: "postgresql/postgresql-original",
  MongoDB: "mongodb/mongodb-original",
  SQLite: "sqlite/sqlite-original",
  Redis: "redis/redis-original",
  Docker: "docker/docker-original",
  "GitHub Actions": "githubactions/githubactions-original",
  "Oracle Cloud Infrastructure (OCI)": "oracle/oracle-original",
  Nginx: "nginx/nginx-original",
  Linux: "linux/linux-original",
  "Git/GitHub": "github/github-original",
  Postman: "postman/postman-original",
  "VS Code": "vscode/vscode-original",
  PyCharm: "pycharm/pycharm-original",
  "Jupyter Notebook": "jupyter/jupyter-original",
  SQLAlchemy: "sqlalchemy/sqlalchemy-original",
};

function SkillIcon({ name }: { name: string }) {
  const paths: Record<string, ReactNode> = {
    code: (
      <>
        <path d="m8 8-4 4 4 4" />
        <path d="m16 8 4 4-4 4" />
        <path d="m14 5-4 14" />
      </>
    ),
    layout: (
      <>
        <rect x="3" y="4" width="18" height="16" rx="2" />
        <path d="M3 9h18M9 9v11" />
      </>
    ),
    server: (
      <>
        <rect x="3" y="4" width="18" height="7" rx="2" />
        <rect x="3" y="13" width="18" height="7" rx="2" />
        <path d="M7 7.5h.01M7 16.5h.01M11 7.5h6M11 16.5h6" />
      </>
    ),
    database: (
      <>
        <ellipse cx="12" cy="5" rx="8" ry="3" />
        <path d="M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3" />
      </>
    ),
    cloud: (
      <>
        <path d="M7 18a4.5 4.5 0 0 1-.5-9 6 6 0 0 1 11.4 1.5A3.8 3.8 0 1 1 18 18Z" />
        <path d="m10 14 2 2 3-4" />
      </>
    ),
    tools: (
      <path d="M14.7 6.3a5 5 0 0 0-6.4 6.4L3 18l3 3 5.3-5.3a5 5 0 0 0 6.4-6.4L14 13l-3-3Z" />
    ),
    core: (
      <>
        <path d="M12 3 14 8l5-2-2 5 5 2-5 2 2 5-5-2-2 5-2-5-5 2 2-5-5-2 5-2-2-5 5 2Z" />
        <circle cx="12" cy="13" r="2" />
      </>
    ),
  };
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
      {paths[name]}
    </svg>
  );
}

function TechnologyIcon({
  label,
  fallback,
}: {
  label: string;
  fallback: string;
}) {
  const icon = technologyIcons[label];
  return icon ? (
    <img
      className="technology-icon"
      src={`https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/${icon}.svg`}
      alt=""
      loading="lazy"
    />
  ) : (
    <SkillIcon name={fallback} />
  );
}

const skills = [
  {
    title: "Programming Languages",
    icon: "code",
    values: "Java · Python · JavaScript · TypeScript · C++ · C · PHP · SQL",
  },
  {
    title: "Frontend",
    icon: "layout",
    values: "React.js · Next.js · Redux · HTML5 · CSS3",
  },
  {
    title: "Backend",
    icon: "server",
    values: "Laravel · Spring Boot · FastAPI · Flask · REST API Design",
  },
  {
    title: "Databases",
    icon: "database",
    values: "MySQL · PostgreSQL · MongoDB · SQLite · Redis",
  },
  {
    title: "DevOps & Cloud",
    icon: "cloud",
    values:
      "Docker · GitHub Actions · CI/CD Pipelines · Oracle Cloud Infrastructure (OCI) · Nginx · Linux",
  },
  {
    title: "Tools",
    icon: "tools",
    values:
      "Git/GitHub · Postman · VS Code · PyCharm · Jupyter Notebook",
  },
  {
    title: "Core",
    icon: "core",
    values: "Data Structures & Algorithms · OOP · Debugging · Agile",
  },
];

export default function SkillsSection() {
  return (
    <section className="skills-section section-pad">
      <div className="page-width">
        <div className="section-heading skills-heading">
          <div>
            <p className="eyebrow">TECHNICAL SKILLS</p>
            <h2>
              Tools of the <em>trade.</em>
            </h2>
          </div>
          <p className="section-note">
            Grouped as listed
            <br />
            in my resume.
          </p>
        </div>
        <div className="skills-grid">
          {skills.map((skill, index) => (
            <div className="skill-row" key={skill.title}>
              <span className="skill-index">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3>
                <SkillIcon name={skill.icon} />
                {skill.title}
              </h3>
              <div className="skill-items">
                {skill.values.split(" · ").map((label) => (
                  <span className="skill-item" key={label}>
                    <TechnologyIcon label={label} fallback={skill.icon} />
                    {label}
                  </span>
                ))}
              </div>
              <span className="skill-arrow">↗</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
