function Arrow() {
  return <span aria-hidden="true">↗</span>;
}

export default function HeroSection() {
  return (
    <section className="hero page-width" id="home">
      <div className="hero-copy">
        <p className="eyebrow">
          <span className="status-dot" /> AVAILABLE FOR OPPORTUNITIES{" "}
          <span className="eyebrow-divider">/</span> ROORKEE, INDIA
        </p>
        <h1>
          Building useful
          <br />
          things for the <em>web.</em>
        </h1>
        <p className="hero-summary">
          Hey, I&apos;m Prince — a full stack developer who turns ideas into
          reliable, thoughtfully built products.
        </p>
        <div className="hero-actions">
          <a className="button button-dark" href="#work">
            Explore my work <span>↓</span>
          </a>
          <a
            className="button button-resume"
            href="/Prince_Sharma_Resume_SD.pdf"
            download="Prince_Sharma_Resume.pdf"
          >
            Download resume <span aria-hidden="true">↓</span>
          </a>
          <a className="text-link" href="mailto:princesharma4867@gmail.com">
            Get in touch <Arrow />
          </a>
        </div>
        <div className="hero-socials">
          <a href="https://github.com/Prince-Sharm-a" target="_blank" rel="noreferrer">
            GitHub <Arrow />
          </a>
          <a href="https://www.linkedin.com/in/princesh/" target="_blank" rel="noreferrer">
            LinkedIn <Arrow />
          </a>
          <a href="tel:+919548677167">+91 95486 77167</a>
        </div>
      </div>
      <div className="hero-art" aria-label="Abstract illustration of a developer's workspace">
        <div className="art-orbit orbit-one" />
        <div className="art-orbit orbit-two" />
        <div className="art-sun" />
        <div className="code-window">
          <div className="window-top">
            <div><i /><i /><i /></div>
            <span>prince.tsx</span>
            <b>•••</b>
          </div>
          <div className="code-lines" aria-hidden="true">
            <p><span>01</span><b>const</b> developer = &#123;</p>
            <p><span>02</span>&nbsp; name: <strong>&quot;Prince&quot;</strong>,</p>
            <p><span>03</span>&nbsp; focus: <strong>&quot;full stack&quot;</strong>,</p>
            <p><span>04</span>&nbsp; build: <strong>&quot;with care&quot;</strong></p>
            <p><span>05</span>&#125;;</p>
            <p className="code-gap"><span>06</span></p>
            <p><span>07</span><b>ship</b>(developer); <i>✦</i></p>
          </div>
        </div>
        <div className="art-label label-top">DESIGN <span>+</span> ENGINEERING</div>
        <div className="art-label label-bottom">CRAFTED IN UTTARAKHAND <span>✳</span></div>
        <div className="floating-chip">✳&nbsp; BUILDING WITH PURPOSE</div>
      </div>
      <div className="hero-bottom">
        <span>SCROLL TO EXPLORE</span>
        <div />
        <span>01 — 05</span>
      </div>
    </section>
  );
}
