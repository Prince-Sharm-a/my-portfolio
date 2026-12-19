function CertificateIcon() {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="4" y="3" width="16" height="14" rx="2" /><path d="M8 7h8M8 11h5m-3 6v4l3-2 3 2v-5" /><circle cx="14" cy="15" r="2" /></svg>;
}

export default function CertificationSection() {
  return (
    <section className="certification-section section-pad" id="certifications">
      <div className="page-width certification-layout">
        <div className="certification-intro">
          <p className="eyebrow">CERTIFICATION</p>
          <h2>Always <em>learning.</em></h2>
          <p>A little proof of the work I put into growing my skills.</p>
        </div>
        <article className="certification-card">
          <div className="certificate-icon"><CertificateIcon /></div>
          <div className="certificate-details">
            <span className="certificate-label">REACT.JS · NOV 2025</span>
            <h3>React.js Certification</h3>
            <p>Completed certification with GeeksforGeeks.</p>
          </div>
          <div className="certificate-brand">
            <img src="https://upload.wikimedia.org/wikipedia/commons/4/43/GeeksforGeeks.svg" alt="GeeksforGeeks logo" loading="lazy" />
            <small>Logo via Wikimedia Commons, CC BY-SA 4.0</small>
          </div>
        </article>
      </div>
    </section>
  );
}
