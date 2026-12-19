<div align="center">

# Prince Sharma · Portfolio

**A personal portfolio showcasing my work, experience, and approach to software development.**

[About](#about) · [Featured work](#featured-work) · [Experience](#professional-experience) · [Skills](#technical-skills) · [Run locally](#run-locally) · [Project structure](#project-structure) · [Contact](#contact)

</div>

---

## About

This website is the online portfolio of **Prince Sharma**, a full stack developer based in Roorkee, India. It brings together selected projects, professional experience, education, technical skills, and certification in one responsive, easy-to-navigate page.

The visual direction is intentionally understated: warm neutral colors, generous spacing, editorial typography, and small interface details keep the focus on the work. The page is built from focused React components so each section can be maintained and updated independently.

## What you’ll find

- **Introduction** — a concise overview, availability, and direct links to get in touch.
- **Selected work** — projects spanning full stack web development, desktop software, and computer vision.
- **About and education** — background in computer science and AI/ML, including B.Tech studies at Quantum University.
- **Technical skills** — programming languages, frontend and backend frameworks, databases, cloud tools, and development practices.
- **Experience** — professional and internship experience building production applications and services.
- **Certification** — React.js certification from GeeksforGeeks.
- **Contact links** — email, LinkedIn, GitHub, and phone.

## Featured work

### Secure Remote Education Platform
A learning platform focused on secure access, role-based permissions, protected payments, and API rate limiting.

**Technologies:** Next.js, Laravel, PostgreSQL

### GS1 Barcode & Label Management
A cross-platform desktop application for GS1-compliant barcode generation and label design, supported by licensing and GTIN/SSCC aggregation APIs.

**Technologies:** React, Electron, SQLite, Spring Boot

### Face Recognition Attendance
A desktop application that performs real-time face recognition and supports attendance logs and CSV exports.

**Technologies:** Python, OpenCV, Pandas, Tkinter

## Professional experience

### Full Stack Developer · MXD Software Pvt. Ltd.
**December 2025 – August 2026**

- Built Laravel and MySQL APIs and responsive React interfaces for production products.
- Contributed to Scaart, Sports Ovation, Dev Support, Factory ERP, and Pic Match.
- Tested APIs and supported debugging and deployments.

### Software Developer Intern · Integrated Active Monitoring Pvt. Ltd.
**June 2025 – September 2025**

- Developed FastAPI services with SQLAlchemy and MySQL for EFSR ERP.
- Built React dashboard components and delivered features through GitHub staging workflows.

## Technical skills

| Area | Skills |
| --- | --- |
| **Programming languages** | Java, Python, JavaScript, TypeScript, C++, C, PHP, SQL |
| **Frontend** | React.js, Next.js, Redux, HTML5, CSS3 |
| **Backend** | Laravel, Spring Boot, FastAPI, Flask, REST API design |
| **Databases** | MySQL, PostgreSQL, MongoDB, SQLite, Redis |
| **DevOps & cloud** | Docker, GitHub Actions, CI/CD pipelines, Oracle Cloud Infrastructure (OCI), Nginx |
| **Tools** | Git/GitHub, Postman, VS Code, PyCharm, Jupyter Notebook, Linux |
| **Core competencies** | Data structures & algorithms, object-oriented programming, debugging, Agile |

## Technology

- **Frontend:** React 19, TypeScript, React Router, Tailwind CSS 4, custom CSS
- **Build tooling:** Vite
- **Code quality:** ESLint, TypeScript
- **Visual assets:** Devicon technology icons, loaded from jsDelivr

## Run locally

### Requirements

- Node.js and npm

### Setup

1. Clone this repository and open its directory.
2. Install dependencies:

   ```bash
   npm install
   ```

3. Start the development server:

   ```bash
   npm run dev
   ```

4. Open the local URL printed by Vite in your terminal.

### Available scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the local Vite development server. |
| `npm run build` | Type-check the project and create a production build. |
| `npm run preview` | Preview the production build locally. |
| `npm run lint` | Run ESLint across the project. |

## Project structure

```text
src/
├── assets/
│   ├── hero.png
│   ├── react.svg
│   └── vite.svg
├── components/
│   ├── AboutSection.tsx
│   ├── CertificationSection.tsx
│   ├── ContactFooter.tsx
│   ├── ExperienceSection.tsx
│   ├── HeroSection.tsx
│   ├── LoadingScreen.tsx
│   ├── SkillsSection.tsx
│   ├── Topbar.tsx
│   └── WorkSection.tsx
├── pages/
│   ├── home.tsx
│   └── home.css
├── App.tsx
├── App.css
├── index.css
└── main.tsx
```

`home.tsx` assembles the page from the section components. Section-specific markup and small helpers live together in their respective component files, while `home.css` contains the portfolio layout and responsive styles.

## Contact

- **Email:** [princesharma4867@gmail.com](mailto:princesharma4867@gmail.com)
- **LinkedIn:** [linkedin.com/in/princesh](https://www.linkedin.com/in/princesh/)
- **GitHub:** [github.com/Prince-Sharm-a](https://github.com/Prince-Sharm-a)

---

<div align="center">

Designed and built with care by **Prince Sharma**.

</div>
