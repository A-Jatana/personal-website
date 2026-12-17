import Image from "next/image";
import headshot from "../assets/amitoz_headshot_transparent.png";
import uoftLogo from "../assets/uoft-logo.png";
import CopyEmail from "./components/copy-email";
import DigitalTwin from "./components/digital-twin";
import LocalTime from "./components/local-time";
import Motion from "./components/motion";
import SiteNav from "./components/site-nav";
import { links, projects, roles, skillGroups } from "./data";

const d = (n: number) => ({ "--d": n }) as React.CSSProperties;

const stats = [
  { value: "250", unit: "+", label: "Hours of manual work automated away each year" },
  { value: "16", unit: "", label: "Airflow DAGs migrated to production" },
  { value: "2", unit: "+", label: "Years shipping in industry" },
];

function Arrow() {
  return (
    <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
      <path d="M7 17 17 7M8 7h9v9" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function VoiceVisual() {
  const bars = Array.from({ length: 48 }, (_, i) => {
    const h = 10 + Math.abs(Math.sin(i * 0.55) * 34 + Math.sin(i * 1.7) * 14);
    return { x: 12 + i * 8.2, h };
  });
  return (
    <svg className="project-svg" viewBox="0 0 420 200" aria-hidden="true">
      <defs>
        <linearGradient id="wave" x1="0" x2="1">
          <stop offset="0" stopColor="var(--accent)" stopOpacity=".15" />
          <stop offset=".5" stopColor="var(--accent)" />
          <stop offset="1" stopColor="var(--accent-2)" stopOpacity=".25" />
        </linearGradient>
      </defs>
      {bars.map((b, i) => (
        <rect key={i} className="wave-bar" x={b.x} y={100 - b.h / 2} width="3.2" height={b.h} rx="1.6" fill="url(#wave)" style={{ animationDelay: `${(i % 12) * -0.11}s` }} />
      ))}
    </svg>
  );
}

function GraphVisual() {
  const nodes = [
    [70, 60], [150, 40], [235, 78], [320, 46], [360, 128], [270, 150], [180, 130], [95, 150], [210, 100],
  ];
  const edges = [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 7], [7, 0], [8, 1], [8, 2], [8, 5], [8, 6], [8, 0], [8, 4]];
  return (
    <svg className="project-svg" viewBox="0 0 420 200" aria-hidden="true">
      {edges.map(([a, b], i) => (
        <line key={i} className="graph-edge" x1={nodes[a][0]} y1={nodes[a][1]} x2={nodes[b][0]} y2={nodes[b][1]} style={{ animationDelay: `${i * 0.18}s` }} />
      ))}
      {nodes.map(([x, y], i) => (
        <circle key={i} className={i === 8 ? "graph-hub" : "graph-node"} cx={x} cy={y} r={i === 8 ? 9 : 4.5} />
      ))}
    </svg>
  );
}

export default function Home() {
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <SiteNav />
      <Motion />
      <div className="backdrop" aria-hidden="true"><div className="aurora" /><div className="grid-lines" /></div>

      <main id="main">
        {/* ——— Hero ——— */}
        <section className="hero shell" id="top">
          <div className="hero-copy">
            <a className="pill hero-in" href="#experience" style={d(0)}>
              <span className="pulse" aria-hidden="true" />
              Now at DoorDash · Product Engineering
              <span className="pill-arrow" aria-hidden="true">→</span>
            </a>
            <h1 className="hero-title">
              <span className="hero-line hero-in" style={d(1)}>I build dependable</span>
              <span className="hero-line hero-in" style={d(2)}>systems &amp; <em>thoughtful</em></span>
              <span className="hero-line hero-in" style={d(3)}>products<span className="accent">.</span></span>
            </h1>
            <p className="hero-lede hero-in" style={d(4)}>
              I&apos;m <strong>Amitoz Jatana</strong>, a software engineer at DoorDash in Toronto. I turn slow, manual workflows into
              reliable software — from data pipelines at RBC to AI tools that give people their time back.
            </p>
            <div className="hero-actions hero-in" style={d(5)}>
              <a className="btn btn-primary" href="#experience">See my work <span aria-hidden="true">↓</span></a>
              <a className="btn btn-ghost" href="#twin">Ask my digital twin <span aria-hidden="true">✦</span></a>
            </div>
          </div>

          <figure className="portrait hero-in glow" style={d(3)}>
            <div className="portrait-halo" aria-hidden="true" />
            <div className="portrait-rings" aria-hidden="true"><i /><i /><i /></div>
            <Image src={headshot} alt="Portrait of Amitoz Jatana" className="portrait-img" sizes="(max-width: 900px) 70vw, 420px" preload />
            <figcaption className="portrait-meta">
              <span><b>Amitoz Jatana</b>Software Engineer</span>
              <span className="portrait-time">Toronto <LocalTime /></span>
            </figcaption>
            <div className="portrait-chip chip-a" aria-hidden="true"><span className="dot" />Available for good problems</div>
            <div className="portrait-chip chip-b" aria-hidden="true">43.65° N · 79.38° W</div>
          </figure>

          <div className="hero-foot hero-in" style={d(6)}>
            <span className="hero-foot-label">Experience across</span>
            <ul className="marquee" aria-label="Organizations">
              {["DoorDash", "Royal Bank of Canada", "Government of Ontario", "University of Toronto"].map((name) => (
                <li key={name}>{name}</li>
              ))}
            </ul>
          </div>
        </section>

        {/* ——— About ——— */}
        <section className="section shell" id="about" aria-labelledby="about-title">
          <header className="section-head" data-reveal>
            <p className="eyebrow"><span>01</span> About</p>
            <h2 id="about-title" className="display">Curious by default. <em>Precise</em> by design.</h2>
          </header>

          <div className="bento">
            <article className="card card-story glow" data-reveal>
              <p className="story-lead">
                I enjoy making complex things feel simple — the kind of engineering that disappears into a workflow and quietly
                gives people their time back.
              </p>
              <p>
                My experience spans enterprise engineering at RBC, public service with the Government of Ontario, and now
                Product Engineering at DoorDash. I care about how systems work under the hood, and how they feel to the
                people using them.
              </p>
              <div className="story-links">
                <a href={links.github} target="_blank" rel="noreferrer">GitHub <Arrow /></a>
                <a href={links.linkedin} target="_blank" rel="noreferrer">LinkedIn <Arrow /></a>
                <a href={links.resume} download>Résumé (PDF) <span aria-hidden="true">↓</span></a>
              </div>
            </article>

            {stats.map((stat, i) => (
              <article className="card card-stat glow" data-reveal style={d(i + 1)} key={stat.label}>
                <strong className="stat-value">{stat.value}<span>{stat.unit}</span></strong>
                <p>{stat.label}</p>
              </article>
            ))}

            <article className="card card-now glow" data-reveal style={d(2)}>
              <p className="card-label">Right now</p>
              <ol className="now-list">
                <li><span className="now-dot live" /><span>Engineering at <b>DoorDash</b></span><small>Since Dec 2026</small></li>
                <li><span className="now-dot done" /><span>Previously at <b>RBC</b></span><small>2024 — 2026</small></li>
                <li><span className="now-dot" /><span>Building side projects with <b>AI</b></span><small>Always</small></li>
              </ol>
            </article>
          </div>
        </section>

        {/* ——— Experience ——— */}
        <section className="section shell" id="experience" aria-labelledby="experience-title">
          <header className="section-head split" data-reveal>
            <div>
              <p className="eyebrow"><span>02</span> Experience</p>
              <h2 id="experience-title" className="display">Built one chapter <em>at a time.</em></h2>
            </div>
            <p className="lede">Different teams, different problems. One constant: make the work matter. Open a role for the details.</p>
          </header>

          <div className="roles" data-reveal>
            {roles.map((role, i) => (
              <details className={`role${role.current ? " is-current" : ""}`} name="roles" key={role.id} open={i === 1}>
                <summary>
                  <span className="role-period">{role.period}</span>
                  <span className="role-main">
                    <span className="role-logo">
                      <Image src={role.logo} alt="" width={44} height={44} style={role.logoScale ? { transform: `scale(${role.logoScale})` } : undefined} />
                    </span>
                    <span className="role-text">
                      <b>{role.company}</b>
                      <span>{role.title}</span>
                    </span>
                  </span>
                  <span className={`role-type${role.current ? " is-live" : ""}`}>{role.type}</span>
                  <span className="role-toggle" aria-hidden="true" />
                </summary>
                <div className="role-body">
                  <p className="role-summary">{role.summary}</p>
                  {role.highlights && (
                    <ul className="role-highlights">
                      {role.highlights.map((item) => <li key={item}>{item}</li>)}
                    </ul>
                  )}
                  <div className="role-meta">
                    <span className="role-location">{role.location}, Canada</span>
                    {role.stack && <div className="tags">{role.stack.map((t) => <span key={t}>{t}</span>)}</div>}
                  </div>
                </div>
              </details>
            ))}
          </div>
        </section>

        {/* ——— Selected work ——— */}
        <section className="section shell" id="work" aria-labelledby="work-title">
          <header className="section-head split" data-reveal>
            <div>
              <p className="eyebrow"><span>03</span> Selected work</p>
              <h2 id="work-title" className="display">Ideas, made <em>tangible.</em></h2>
            </div>
            <p className="lede">A few things I&apos;ve designed and built outside the day job — each one a chance to learn something new.</p>
          </header>

          <div className="projects">
            {projects.map((project, i) => (
              <article className="project glow" data-reveal style={d(i)} key={project.id}>
                <div className={`project-visual is-${project.id}`}>
                  <span className="project-index">{project.index}</span>
                  {project.id === "voice" ? <VoiceVisual /> : <GraphVisual />}
                  <ol className="project-flow" aria-label="How it works">
                    {project.flow.map((step) => <li key={step}>{step}</li>)}
                  </ol>
                </div>
                <div className="project-body">
                  <p className="card-label">{project.kind}</p>
                  <h3>{project.title}</h3>
                  <p>{project.copy}</p>
                  <div className="tags">{project.stack.map((t) => <span key={t}>{t}</span>)}</div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <DigitalTwin />

        {/* ——— Education & toolkit ——— */}
        <section className="section shell" id="education" aria-labelledby="education-title">
          <header className="section-head" data-reveal>
            <p className="eyebrow"><span>05</span> Foundation &amp; toolkit</p>
            <h2 id="education-title" className="display">Learn deeply. <em>Keep building.</em></h2>
          </header>

          <div className="foundation">
            <article className="card edu glow" data-reveal>
              <div className="edu-top">
                <span className="edu-logo"><Image src={uoftLogo} alt="" width={56} height={56} /></span>
                <span className="card-label">Sep 2021 — Apr 2026</span>
              </div>
              <h3>University of Toronto</h3>
              <p className="edu-degree">Honours B.Sc. Computer Science<br /><span>Software Engineering Specialist</span></p>
              <dl className="edu-list">
                <div><dt>Teaching assistant</dt><dd>Data Structures · Algorithms · Object-Oriented Programming</dd></div>
                <div><dt>Coursework</dt><dd>Operating Systems · Advanced Algorithms · Databases · Graduate Machine Learning</dd></div>
              </dl>
            </article>

            <div className="toolkit" data-reveal style={d(1)}>
              {skillGroups.map((group) => (
                <div className="toolkit-row" key={group.title}>
                  <p className="card-label">{group.title}</p>
                  <div className="tags tags-lg">{group.items.map((item) => <span key={item}>{item}</span>)}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ——— Contact ——— */}
        <section className="contact shell" id="contact" aria-labelledby="contact-title">
          <div className="contact-card glow" data-reveal>
            <div className="contact-aurora" aria-hidden="true" />
            <p className="eyebrow"><span>06</span> Contact</p>
            <h2 id="contact-title" className="contact-title">
              Have a good problem<br />in mind? <em>Let&apos;s talk.</em>
            </h2>
            <div className="contact-actions">
              <a className="btn btn-primary btn-lg" href={`mailto:${links.email}`}>{links.email} <Arrow /></a>
              <CopyEmail email={links.email} />
            </div>
            <ul className="contact-links">
              <li><a href={links.linkedin} target="_blank" rel="noreferrer"><span>LinkedIn</span><Arrow /></a></li>
              <li><a href={links.github} target="_blank" rel="noreferrer"><span>GitHub</span><Arrow /></a></li>
              <li><a href={links.resume} download><span>Résumé</span><span aria-hidden="true">↓</span></a></li>
            </ul>
          </div>
        </section>
      </main>

      <footer className="footer shell">
        <span>© 2026 Amitoz Jatana</span>
        <span>Designed &amp; built in Toronto</span>
        <a href="#top">Back to top ↑</a>
      </footer>
    </>
  );
}
