import { type ReactNode } from "react";
import opencvIcon from "../assets/opencv.svg";
import pandasIcon from "../assets/pandas.svg";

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
  NumPy: "numpy/numpy-original",
  Matplotlib: "matplotlib/matplotlib-original",
  "Scikit-learn": "scikitlearn/scikitlearn-original",
  Streamlit: "streamlit/streamlit-original",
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
    security: (
      <>
        <path d="M12 3 19 6v5c0 4.6-2.9 7.8-7 10-4.1-2.2-7-5.4-7-10V6Z" />
        <path d="m9 12 2 2 4-4" />
      </>
    ),
    algorithms: (
      <>
        <circle cx="6" cy="6" r="2" /><circle cx="18" cy="6" r="2" />
        <circle cx="12" cy="18" r="2" />
        <path d="M8 7.5 11 16M16 7.5 13 16M8 6h8" />
      </>
    ),
    chart: (
      <>
        <path d="M4 19V5m0 14h16" />
        <path d="m7 15 3-4 3 2 5-7" />
        <circle cx="18" cy="6" r="1.4" />
      </>
    ),
    key: (
      <>
        <circle cx="8" cy="9" r="4" />
        <path d="m11 12 8 8m-3-3 2-2m-5-1 2-2" />
      </>
    ),
    rate: (
      <>
        <path d="M4 18a8 8 0 1 1 16 0" />
        <path d="m12 14 4-5M7 18h10" />
      </>
    ),
    cache: (
      <>
        <path d="M5 6h14v4H5zM5 14h14v4H5z" />
        <path d="M8 8h.01M8 16h.01M12 8h4M12 16h4" />
      </>
    ),
    payment: (
      <>
        <rect x="3" y="5" width="18" height="14" rx="2" />
        <path d="M3 10h18m-14 5h4" />
      </>
    ),
    pipeline: (
      <>
        <rect x="3" y="4" width="5" height="5" rx="1" />
        <rect x="16" y="15" width="5" height="5" rx="1" />
        <path d="M8 6.5h4a3 3 0 0 1 3 3v5.5m-3-3 3 3 3-3" />
      </>
    ),
    object: (
      <>
        <rect x="3" y="4" width="8" height="7" rx="2" />
        <rect x="13" y="13" width="8" height="7" rx="2" />
        <path d="M11 7h3a3 3 0 0 1 3 3v3" />
      </>
    ),
    bug: (
      <>
        <path d="M9 8a3 3 0 0 1 6 0v1H9Zm-2 4a5 5 0 0 1 10 0v4a5 5 0 0 1-10 0Z" />
        <path d="M3 12h4m10 0h4M5 18l3-2m8 0 3 2M5 7l3 2m8 0 3-2M12 9v10" />
      </>
    ),
    agile: (
      <>
        <path d="M19 8a8 8 0 0 0-14-2L3 8m0-5v5h5" />
        <path d="M5 16a8 8 0 0 0 14 2l2-2m0 5v-5h-5" />
      </>
    ),
    route: (
      <>
        <circle cx="6" cy="6" r="2" /><circle cx="18" cy="18" r="2" />
        <path d="M8 6h5a3 3 0 0 1 3 3v6a3 3 0 0 0 3 3M8 18h3" />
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
  if (label === "OpenCV" || label === "Pandas") {
    return (
      <img
        className="technology-icon"
        src={label === "OpenCV" ? opencvIcon : pandasIcon}
        alt=""
      />
    );
  }
  const customIcons: Record<string, string> = {
    "RBAC": "security",
    Authentication: "key",
    "API Rate Limiting": "rate",
    "Server Cache": "cache",
    "Payments Integration": "payment",
    "REST API Design": "route",
    "CI/CD Pipelines": "pipeline",
    "Data Structures & Algorithms": "algorithms",
    OOP: "object",
    Debugging: "bug",
    Agile: "agile",
    Seaborn: "chart",
    Tkinter: "layout",
  };
  const iconFallback = customIcons[label] ?? fallback;
  return icon ? (
    <img
      className="technology-icon"
      src={`https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/${icon}.svg`}
      alt=""
      loading="lazy"
    />
  ) : (
    <SkillIcon name={iconFallback} />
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
    title: "Python Libraries",
    icon: "code",
    values: "OpenCV · Pandas · Tkinter · NumPy · SQLAlchemy · Matplotlib · Seaborn · Scikit-learn · Streamlit",
  },
  {
    title: "Backend",
    icon: "server",
    values: "Laravel · Spring Boot · FastAPI · Flask · REST API Design",
  },
  {
    title: "Security & Access",
    icon: "security",
    values: "RBAC · Authentication · API Rate Limiting · Server Cache · Payments Integration",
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
                    <span className="skill-logo">
                      <TechnologyIcon label={label} fallback={skill.icon} />
                    </span>
                    <span className="skill-name">{label}</span>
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
