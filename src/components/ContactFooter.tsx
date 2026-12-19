function Arrow() {
  return <span aria-hidden="true">↗</span>;
}

export default function ContactFooter() {
  return (
    <footer className="contact-section" id="contact">
      <div className="page-width">
        <p className="eyebrow">HAVE A GOOD ONE IN MIND?</p>
        <div className="contact-main">
          <h2>Let&apos;s make<br /><em>it happen.</em></h2>
          <a className="contact-button" href="mailto:princesharma4867@gmail.com">
            Start a conversation <Arrow />
          </a>
        </div>
        <div className="footer-bottom">
          <a className="wordmark" href="#home">PS<span>.</span></a>
          <span>© 2026 PRINCE SHARMA</span>
          <div>
            <a href="mailto:princesharma4867@gmail.com">EMAIL <Arrow /></a>
            <a href="https://www.linkedin.com/in/princesh/" target="_blank" rel="noreferrer">LINKEDIN <Arrow /></a>
            <a href="https://github.com/Prince-Sharm-a" target="_blank" rel="noreferrer">GITHUB <Arrow /></a>
          </div>
          <span>MADE WITH INTENTION ✳</span>
        </div>
      </div>
    </footer>
  );
}
