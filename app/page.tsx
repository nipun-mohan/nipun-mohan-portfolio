const capabilities = [
  "Android / Kotlin",
  "iOS / Swift",
  "React Native",
  "Flutter",
  "Jetpack Compose",
  "GraphQL / Apollo",
  "Mobile DevOps",
  "Architecture",
];

const caseStudies = [
  {
    index: "01",
    company: "Walmart",
    role: "Staff Software Engineer · Android",
    title: "A reactive data layer built for retail at massive scale.",
    description:
      "Designed a reusable GraphQL and Apollo service module with Kotlin Coroutines and Flow, giving multiple product teams a consistent, testable way to move data through the app.",
    stats: ["5+ app features", "30% faster integration", "85%+ test coverage"],
    theme: "lime",
  },
  {
    index: "02",
    company: "mDoc GmbH",
    role: "Mobile Architect · Cross-platform",
    title: "One healthcare platform. Many distinct clinic experiences.",
    description:
      "Architected a multi-brand React Native system with shared UI, reusable components, and per-clinic theming—while establishing architecture standards for a six-person team.",
    stats: ["6 engineers", "iOS + Android", "WCAG accessible"],
    theme: "violet",
  },
  {
    index: "03",
    company: "Routematic",
    role: "Tech Lead · Mobile",
    title: "A reliable daily commute in the hands of 50,000+ people.",
    description:
      "Led the full Android product lifecycle—from architecture and real-time route tracking to QA, signing, and Play Store release management.",
    stats: ["50K+ daily users", "End-to-end ownership", "Real-time mobility"],
    theme: "blue",
  },
];

const experience = [
  ["2024 — 2025", "Walmart", "Staff Software Engineer · Android"],
  ["2021 — 2023", "mDoc GmbH", "Mobile Architect"],
  ["2017 — 2020", "Routematic", "Tech Lead · Mobile"],
  ["2016 — 2017", "GoPaisa", "Lead Mobile Engineer"],
  ["2012 — 2016", "Earlier chapters", "Android engineering & team leadership"],
];

function Arrow() {
  return <span aria-hidden="true">↗</span>;
}

export default function Home() {
  return (
    <main>
      <nav className="nav shell" aria-label="Primary navigation">
        <a className="wordmark" href="#top" aria-label="Nipun Mohan, home">
          NM<span className="wordmark-dot">.</span>
        </a>
        <div className="nav-links">
          <a href="#work">Work</a>
          <a href="#about">About</a>
          <a href="#experience">Experience</a>
        </div>
        <a className="nav-cta" href="mailto:nipunmohanan@gmail.com">
          Let&apos;s talk <Arrow />
        </a>
      </nav>

      <section className="hero shell" id="top">
        <div className="hero-copy">
          <div className="eyebrow-row">
            <span className="status-dot" />
            Bengaluru, India · Available for the right opportunity
          </div>
          <h1>
            I architect mobile products that <span>move at scale.</span>
          </h1>
          <p className="hero-deck">
            I&apos;m Nipun Mohan—a Mobile Architect and Staff Engineer with 14 years
            of experience turning complex systems into fast, reliable, human
            mobile experiences.
          </p>
          <div className="hero-actions">
            <a className="button button-primary" href="#work">
              Explore selected work <span aria-hidden="true">↓</span>
            </a>
            <a
              className="button button-secondary"
              href="/nipun-mohan-resume.pdf"
              target="_blank"
              rel="noreferrer"
            >
              View résumé <Arrow />
            </a>
          </div>
        </div>

        <div className="device-stage" aria-label="Mobile architecture highlights">
          <div className="orbit orbit-one" />
          <div className="orbit orbit-two" />
          <div className="phone">
            <div className="phone-top"><span>9:41</span><span className="island" /><span>•••</span></div>
            <div className="app-screen">
              <div className="app-header">
                <span className="mini-label">SYSTEM STATUS</span>
                <span className="avatar">NM</span>
              </div>
              <div className="app-title">Built to ship.<br />Designed to last.</div>
              <div className="health-card">
                <div className="ring"><span>14</span><small>YEARS</small></div>
                <div><span className="mini-label">PLATFORM HEALTH</span><strong>Production grade</strong><small className="online"><i /> All systems scalable</small></div>
              </div>
              <div className="metric-grid">
                <div><strong>85%+</strong><span>Test coverage</span></div>
                <div><strong>5+</strong><span>Shared features</span></div>
              </div>
              <div className="architecture-card">
                <span className="mini-label">ARCHITECTURE</span>
                <div className="nodes"><i /><b /><i /><b /><i /></div>
                <div className="arch-labels"><span>UI</span><span>Domain</span><span>Data</span></div>
              </div>
              <div className="tab-bar"><span className="active">⌂</span><span>◫</span><span>⌁</span><span>◎</span></div>
            </div>
          </div>
          <div className="floating-card kotlin-card"><span>K</span><div><small>PRIMARY LANGUAGE</small><strong>Kotlin</strong></div></div>
          <div className="floating-card scale-card"><span>↗</span><div><small>PRODUCT REACH</small><strong>Millions</strong></div></div>
        </div>
      </section>

      <div className="capability-strip" aria-label="Technical capabilities">
        <div className="strip-track">
          {[...capabilities, ...capabilities].map((item, index) => (
            <span key={`${item}-${index}`}>{item}<i>✦</i></span>
          ))}
        </div>
      </div>

      <section className="impact shell" id="about">
        <div className="section-kicker">01 / Impact at a glance</div>
        <div className="impact-grid">
          <div className="impact-intro">
            <h2>Engineering depth.<br />Product instinct.</h2>
            <p>I connect architecture decisions to the things people actually feel: speed, reliability, accessibility, and a product that simply works.</p>
          </div>
          <div className="stat-card stat-lime"><strong>14</strong><span>years building<br />mobile products</span><i>Years</i></div>
          <div className="stat-card"><strong>4</strong><span>mobile<br />platforms</span><i>Platforms</i></div>
          <div className="stat-card"><strong>50K+</strong><span>daily commuters<br />supported</span><i>Users</i></div>
        </div>
      </section>

      <section className="work-section" id="work">
        <div className="shell">
          <div className="section-heading">
            <div><div className="section-kicker light">02 / Selected systems</div><h2>Work that holds up<br />in the real world.</h2></div>
            <p>Three chapters that show how I think—from platform foundations to everyday product impact.</p>
          </div>
          <div className="case-list">
            {caseStudies.map((study) => (
              <article className={`case-card ${study.theme}`} key={study.company}>
                <div className="case-meta"><span>{study.index}</span><span>{study.role}</span></div>
                <div className="case-main">
                  <div><div className="company">{study.company}</div><h3>{study.title}</h3></div>
                  <p>{study.description}</p>
                </div>
                <div className="case-footer">
                  <div>{study.stats.map((stat) => <span key={stat}>{stat}</span>)}</div>
                  <span className="case-arrow" aria-hidden="true">↗</span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="toolkit shell">
        <div className="section-kicker">03 / The toolkit</div>
        <div className="toolkit-grid">
          <div><h2>Native rigor.<br />Cross-platform reach.</h2><p>A pragmatic toolkit shaped by what a product needs—not by framework fashion.</p></div>
          <div className="skill-groups">
            <div><span>01</span><h3>Platforms</h3><p>Android · iOS · React Native · Flutter</p></div>
            <div><span>02</span><h3>Architecture</h3><p>Clean Architecture · MVVM · Redux · BLoC · Modular systems</p></div>
            <div><span>03</span><h3>Data & quality</h3><p>GraphQL · REST · Coroutines & Flow · Unit, integration & E2E</p></div>
            <div><span>04</span><h3>Delivery</h3><p>Fastlane · Bitrise · CircleCI · Play Store · App Store</p></div>
          </div>
        </div>
      </section>

      <section className="experience shell" id="experience">
        <div className="section-kicker">04 / Experience</div>
        <div className="experience-header"><h2>A career built<br />one release at a time.</h2><p>From early Android apps to platform architecture for global products.</p></div>
        <div className="timeline">
          {experience.map(([date, company, title]) => (
            <div className="timeline-row" key={company}>
              <span>{date}</span><strong>{company}</strong><p>{title}</p><i aria-hidden="true">↗</i>
            </div>
          ))}
        </div>
      </section>

      <footer>
        <div className="shell footer-inner">
          <div className="footer-status"><span className="status-dot" /> Bengaluru · Open to building what&apos;s next</div>
          <h2>Have a complex mobile problem?</h2>
          <a className="footer-email" href="mailto:nipunmohanan@gmail.com">Let&apos;s make it feel simple. <Arrow /></a>
          <div className="footer-bottom"><span>© 2026 Nipun Mohan</span><a href="#top">Back to top ↑</a></div>
        </div>
      </footer>
    </main>
  );
}
