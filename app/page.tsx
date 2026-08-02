import {
  SiKotlin, SiSwift, SiReact, SiFlutter, SiJetpackcompose,
  SiGraphql, SiFastlane, SiGithubcopilot,
} from "react-icons/si";

const skills = [
  { Icon: SiKotlin, name: "Kotlin", desc: "Android native", color: "#b57cff" },
  { Icon: SiSwift, name: "Swift", desc: "iOS native", color: "#ff7043" },
  { Icon: SiReact, name: "React Native", desc: "Cross-platform", color: "#61dafb" },
  { Icon: SiFlutter, name: "Flutter", desc: "Cross-platform", color: "#54c5f8" },
  { Icon: SiJetpackcompose, name: "Jetpack Compose", desc: "Modern Android UI", color: "#74d88b" },
  { Icon: SiGraphql, name: "GraphQL", desc: "Apollo · REST", color: "#e535ab" },
  { Icon: SiFastlane, name: "Mobile DevOps", desc: "Fastlane · Bitrise", color: "#00f5a0" },
  { Icon: SiGithubcopilot, name: "GenAI", desc: "Agentic workflows", color: "#f4f4ed" },
];

const work = [
  { number: "01", company: "Walmart", title: "Data at retail scale", body: "A reusable GraphQL service layer powered by Kotlin Coroutines and Flow—adopted across 5+ app features and backed by 85%+ test coverage.", metric: "30%", label: "faster API integration", accent: "lime" },
  { number: "02", company: "mDoc GmbH", title: "One platform, many clinics", body: "A multi-brand React Native architecture with shared UI, per-clinic theming, accessibility, and a system designed for a six-engineer team.", metric: "2.5y", label: "continuous delivery", accent: "purple" },
  { number: "03", company: "Routematic", title: "Mobility people rely on", body: "End-to-end product leadership for a real-time transportation platform—from architecture through Play Store release.", metric: "50K+", label: "daily commuters", accent: "cyan" },
];

const timeline = [
  ["2024—2025", "Walmart", "Staff Software Engineer · Android"],
  ["2021—2023", "mDoc GmbH", "Mobile Architect"],
  ["2017—2020", "Routematic", "Tech Lead · Mobile"],
  ["2012—2017", "Product teams & startups", "Android Developer → Lead Mobile Engineer"],
];

export default function Home() {
  return <main id="top">
    <nav className="nav shell">
      <a className="logo" href="#top">NM<span>+</span></a>
      <div className="navlinks"><a href="#about">About me</a><a href="#skills">Skills</a><a href="#work">My work</a></div>
      <a className="pill small" href="mailto:nipunmohanan@gmail.com">Let&apos;s talk <b>↗</b></a>
    </nav>

    <section className="hero shell">
      <div className="aurora" />
      <p className="overline">MOBILE ARCHITECT · PRODUCT-MINDED ENGINEER</p>
      <h1>I turn complexity into<br /><em>mobile experiences</em><span> people love.</span></h1>
      <p className="intro">I&apos;m Nipun—a mobile architect shaping ambitious ideas into elegant, resilient products across Android, iOS and cross-platform.</p>
      <div className="hero-visual">
        <div className="float-card fc-left"><small>CURRENT FOCUS</small><strong>Architecture at scale</strong><i><span /> Production ready</i></div>
        <div className="phone phone-back"><div className="phone-notch" /><div className="app-dots"><i/><i/><i/></div><div className="app-lines"><b/><b/><b/></div></div>
        <div className="phone phone-main">
          <div className="phone-notch" /><div className="mobile-top"><span>NM</span><i>●</i></div>
          <p>PLATFORM HEALTH</p><h3>Fast to feel.<br/>Built to endure.</h3>
          <div className="pulse-card"><div className="pulse-ring">14<small>YRS</small></div><div><small>SYSTEM STATUS</small><strong>Scalable</strong><span>● All layers healthy</span></div></div>
          <div className="mobile-stats"><div><strong>4</strong><small>Platforms</small></div><div><strong>85%+</strong><small>Coverage</small></div></div>
          <div className="mobile-nav"><span>⌂</span><span>▦</span><span>⌁</span><span>◎</span></div>
        </div>
        <div className="float-card fc-right"><span className="code-mark">&lt;/&gt;</span><div><small>PRIMARY STACK</small><strong>Kotlin + Swift</strong></div></div>
      </div>
      <a className="scroll" href="#about">Scroll to explore <span>↓</span></a>
    </section>

    <section className="about shell" id="about">
      <p className="section-tag">BEHIND THE BUILDS</p><h2>ENGINEERING,<br/><em>WITH EMPATHY.</em></h2>
      <div className="about-orbit">
        <div className="mini-screen ms-one"><small>CODE QUALITY</small><strong>85%+</strong><span>test coverage</span></div>
        <div className="about-copy"><p>I believe the best architecture disappears into the experience: intuitive for the customer, dependable for the business, and joyful for engineers to evolve.</p><p>From retail at Walmart scale to accessible healthcare and real-time mobility, I&apos;ve spent 14 years making demanding systems feel beautifully simple.</p><a className="pill" href="/nipun-mohan-resume.pdf" target="_blank">Read my story <b>↗</b></a></div>
        <div className="mini-screen ms-two"><small>PRODUCT REACH</small><strong>Millions</strong><span>of app users</span></div>
      </div>
    </section>

    <section className="skills shell" id="skills">
      <p className="section-tag">TOOLS OF THE CRAFT</p><h2>THE STACK BEHIND<br/><em>THE EXPERIENCE.</em></h2>
      <div className="skills-grid">{skills.map(({Icon,name,desc,color}, index)=><div className="skill" style={{"--icon-color": color, "--skill-delay": `${index * 55}ms`} as React.CSSProperties} key={name}><span><Icon aria-hidden="true" /></span><div><strong>{name}</strong><small>{desc}</small></div><i className="skill-arrow">↗</i></div>)}<div className="experience-card"><strong>14</strong><span>Years building<br/>mobile products</span><a href="#experience">View experience ↗</a></div></div>
      <div className="skill-strip"><span>ADDITIONAL DEPTH</span><div>Clean Architecture</div><i>✦</i><div>Redux / BLoC</div><i>✦</i><div>Firebase / AWS</div><i>✦</i><div>App Store delivery</div></div>
    </section>

    <section className="work shell" id="work">
      <div className="work-head"><div><p className="section-tag">SELECTED SYSTEMS</p><h2>WORK THAT<br/>MOVED THE<br/><em>NEEDLE.</em></h2></div><p>Beyond polished screens: the architecture, product thinking and quiet technical decisions that helped teams move faster—and products stand up to the real world.</p></div>
      <div className="project-stack">{work.map((item)=><article className={`project ${item.accent}`} key={item.company}>
        <div className="project-copy"><span>{item.number} · {item.company}</span><h3>{item.title}</h3><p>{item.body}</p></div>
        <div className="project-phone"><div className="project-notch"/><small>{item.company}</small><strong>{item.metric}</strong><span>{item.label}</span><div className="chart"><i/><i/><i/><i/></div></div>
        <div className="project-metric"><strong>{item.metric}</strong><span>{item.label}</span></div>
      </article>)}</div>
    </section>

    <section className="experience shell" id="experience"><p className="section-tag">THE JOURNEY</p><h2>FOURTEEN YEARS.<br/><em>ONE CLEAR OBSESSION.</em></h2><p className="experience-lede">Make mobile products simpler to use, safer to change, and stronger with every release.</p><div className="timeline">{timeline.map(([date,company,role])=><div key={company}><span>{date}</span><strong>{company}</strong><p>{role}</p><i>↗</i></div>)}</div></section>

    <section className="contact shell"><div className="contact-card"><p className="section-tag dark">LET&apos;S MAKE SOMETHING MATTER</p><h2>YOUR NEXT GREAT<br/><em>MOBILE EXPERIENCE</em><br/>STARTS HERE.</h2><p>Bring the ambitious idea, the stubborn architecture problem, or the product that deserves a better foundation. I&apos;d love to hear about it.</p><a className="contact-button" href="mailto:nipunmohanan@gmail.com"><span>nipunmohanan@gmail.com</span><b>START A CONVERSATION ↗</b></a></div></section>
    <footer className="shell"><span>© 2026 Nipun Mohan</span><a href="#top">Back to top ↑</a></footer>
  </main>;
}
