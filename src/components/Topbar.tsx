function Arrow() {
  return <span aria-hidden="true">↗</span>;
}

export default function Topbar() {
  return (
    <header className="topbar">
      <a className="wordmark" href="#home" aria-label="Prince Sharma, home">
        PS<span>.</span>
      </a>
      <nav aria-label="Main navigation">
        <a href="#work">Work</a>
        <a href="#about">About</a>
        <a href="#experience">Experience</a>
      </nav>
      <a className="nav-contact" href="mailto:princesharma4867@gmail.com">
        Let&apos;s talk <Arrow />
      </a>
    </header>
  );
}
