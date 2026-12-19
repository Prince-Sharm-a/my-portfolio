export default function AboutSection() {
  return (
    <section className="about-section section-pad" id="about">
      <div className="page-width about-layout">
        <div>
          <p className="eyebrow">A LITTLE ABOUT ME</p>
          <h2>Curious by nature.<br /><em>Developer</em> by craft.</h2>
        </div>
        <div className="about-copy">
          <p>
            I&apos;m a full stack developer with a background in computer science and AI/ML. I enjoy making the pieces fit: a clear interface up front, dependable APIs underneath, and data models that make sense.
          </p>
          <p>
            From production ERP modules to a real time computer vision project, I like learning new tools and using them to solve practical problems.
          </p>
          <div className="education-card">
            <span className="education-icon" aria-hidden="true">✳</span>
            <div>
              <small>EDUCATION</small>
              <b>B.Tech, CSE (AI/ML)</b>
              <span>Quantum University · 2022—2026 · CGPA 7.7/10</span>
            </div>
            <img className="education-logo" src="https://quantumuniversity.edu.in/images/qu-logo.svg" alt="Quantum University logo" loading="lazy" />
          </div>
        </div>
      </div>
    </section>
  );
}
