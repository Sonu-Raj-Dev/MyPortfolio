import { useEffect } from 'react'
import { about, education, experience, metrics, metricsNote, organisations, profile, projects, skills, strengths } from './content'
import { Nav } from './components/Nav'
import { Hero } from './components/Hero'
import { ProjectVisual } from './components/Illustrations'
import { SkillIcon } from './components/SkillIcon'

function useReveals() {
  useEffect(() => {
    let revert: (() => void) | undefined
    let cancelled = false
    // GSAP is loaded after first render and only animates when motion is allowed.
    // Content is fully visible by default; animations only run "from" a hidden state.
    Promise.all([import('gsap'), import('gsap/ScrollTrigger')]).then(([{ gsap }, { ScrollTrigger }]) => {
      if (cancelled) return
      gsap.registerPlugin(ScrollTrigger)
      const mm = gsap.matchMedia()
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        // Hero copy is the LCP element: move it, never hide it.
        gsap.from('.hero-in', { y: 18, duration: 0.8, ease: 'power3.out', stagger: 0.06 })
        ScrollTrigger.batch('[data-reveal]', {
          start: 'top 88%',
          once: true,
          onEnter: (els) => gsap.from(els, { y: 32, opacity: 0, duration: 0.7, ease: 'power2.out', stagger: 0.08 }),
        })
      })
      revert = () => mm.revert()
    })
    return () => {
      cancelled = true
      revert?.()
    }
  }, [])
}

function SectionHead({ index, kicker, title, id }: { index: string; kicker: string; title: string; id: string }) {
  return (
    <div className="section-head" data-reveal>
      <p className="kicker">
        <span className="kicker__index">{index}</span> {kicker}
      </p>
      <h2 id={id}>{title}</h2>
    </div>
  )
}

export default function App() {
  useReveals()
  const year = new Date().getFullYear()

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Nav />
      <main id="main">
        <Hero />

        <section className="impact" aria-label="Impact at a glance">
          <div className="container">
            <ul className="impact__grid">
              {metrics.map((m) => (
                <li key={m.label} className="impact__item" data-reveal>
                  <span className="impact__value">{m.value}</span>
                  <span className="impact__label">{m.label}</span>
                </li>
              ))}
            </ul>
            <p className="impact__note">{metricsNote}</p>
          </div>
        </section>

        <section id="about" className="section" aria-labelledby="about-title">
          <div className="container about">
            <div className="about__portrait" data-reveal>
              {profile.portrait ? (
                <img src={import.meta.env.BASE_URL + profile.portrait} alt={`Portrait of ${profile.name}`} width="1278" height="1230" loading="lazy" decoding="async" />
              ) : (
                <div className="monogram-card" role="img" aria-label={`${profile.name} monogram`}>
                  <span className="monogram-card__letters" aria-hidden="true">{profile.initials}</span>
                  <span className="monogram-card__caption" aria-hidden="true">
                    {profile.name}
                    <br />
                    {profile.location}
                  </span>
                </div>
              )}
            </div>
            <div className="about__body">
              <SectionHead index="01" kicker="About" title="Dependable software for teams that rely on it every day." id="about-title" />
              {about.paragraphs.map((p) => (
                <p key={p} className="lede" data-reveal>
                  {p}
                </p>
              ))}
              <ul className="chips" aria-label="Focus areas" data-reveal>
                {about.focus.map((f) => (
                  <li key={f} className="chip">
                    {f}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section id="experience" className="section section--tint" aria-labelledby="experience-title">
          <div className="container">
            <SectionHead index="02" kicker="Experience" title="Where I work" id="experience-title" />
            <article className="xp" data-reveal>
              <div className="xp__rail" aria-hidden="true">
                <span className="xp__dot" />
              </div>
              <div className="xp__card">
                <header className="xp__head">
                  <div>
                    <h3>{experience.role}</h3>
                    <p className="xp__company">{experience.company}</p>
                  </div>
                  <dl className="xp__facts">
                    <div>
                      <dt>Dates</dt>
                      <dd>{experience.dates}</dd>
                    </div>
                    <div>
                      <dt>Location</dt>
                      <dd>{experience.location}</dd>
                    </div>
                  </dl>
                </header>
                <ul className="xp__list">
                  {experience.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
                <ul className="chips chips--mono" aria-label="Technologies">
                  {experience.stack.map((s) => (
                    <li key={s} className="chip">
                      {s}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          </div>
        </section>

        <section id="projects" className="section" aria-labelledby="projects-title">
          <div className="container">
            <SectionHead index="03" kicker="Selected projects" title="Workflows, portals and the systems behind them" id="projects-title" />
            <div className="projects">
              {projects.map((p, i) => (
                <article key={p.id} className={`project project--${p.id}`} data-reveal aria-labelledby={`project-${p.id}`}>
                  <figure className="project__figure">
                    <ProjectVisual id={p.id} />
                    <figcaption>Conceptual visual</figcaption>
                  </figure>
                  <div className="project__body">
                    <p className="project__num">{String(i + 1).padStart(2, '0')}</p>
                    <h3 id={`project-${p.id}`}>
                      {p.name}
                      {p.context && <span className="project__context"> — {p.context}</span>}
                    </h3>
                    {p.context && <p className="project__tag">Project experience</p>}
                    <p>{p.summary}</p>
                    <ul className="chips chips--mono" aria-label="Technologies">
                      {p.tech.map((t) => (
                        <li key={t} className="chip">
                          {t}
                        </li>
                      ))}
                    </ul>
                    <details className="project__details">
                      <summary>Details</summary>
                      <ul>
                        {p.details.map((d) => (
                          <li key={d}>{d}</li>
                        ))}
                      </ul>
                    </details>
                  </div>
                </article>
              ))}
            </div>
            <p className="fine-print">Visuals are original conceptual diagrams, not screenshots of production software. No client data is shown.</p>
          </div>
        </section>

        <section className="section section--tint" aria-labelledby="orgs-title">
          <div className="container">
            <SectionHead index="04" kicker="Organisations" title="Employer and project experience" id="orgs-title" />
            <div className="orgs">
              {organisations.map((o) => (
                <article key={o.name} className="org" data-reveal>
                  <p className="org__kind">{o.kind}</p>
                  <p className="org__wordmark" aria-hidden="true">
                    {o.wordmark}
                  </p>
                  <h3>{o.name}</h3>
                  <p className="org__note">{o.note}</p>
                </article>
              ))}
            </div>
            <p className="fine-print">Organisation names are shown as text for identification only and do not imply endorsement.</p>
          </div>
        </section>

        <section id="skills" className="section" aria-labelledby="skills-title">
          <div className="container">
            <SectionHead index="05" kicker="Skills" title="The stack I work in" id="skills-title" />
            <div className="skills">
              {skills.map((s) => (
                <section key={s.group} className={`skill skill--${s.icon}`} data-reveal aria-labelledby={`skill-${s.icon}`}>
                  <SkillIcon name={s.icon} />
                  <h3 id={`skill-${s.icon}`}>{s.group}</h3>
                  <ul>
                    {s.items.map((it) => (
                      <li key={it}>{it}</li>
                    ))}
                  </ul>
                </section>
              ))}
              <section className="skill skill--strengths" data-reveal aria-labelledby="skill-strengths">
                <h3 id="skill-strengths">Core strengths</h3>
                <ul>
                  {strengths.map((it) => (
                    <li key={it}>{it}</li>
                  ))}
                </ul>
              </section>
            </div>
          </div>
        </section>

        <section id="education" className="section section--tint" aria-labelledby="education-title">
          <div className="container">
            <SectionHead index="06" kicker="Education" title="Education & languages" id="education-title" />
            <div className="edu">
              <article className="edu__card" data-reveal>
                <p className="edu__short">{education.short}</p>
                <h3>{education.degree}</h3>
                <p>{education.school}</p>
                <dl className="edu__facts">
                  <div>
                    <dt>Years</dt>
                    <dd>{education.years}</dd>
                  </div>
                  <div>
                    <dt>Result</dt>
                    <dd>{education.grade}</dd>
                  </div>
                </dl>
              </article>
              <article className="edu__card edu__card--lang" data-reveal>
                <p className="edu__short">Languages</p>
                <ul className="chips">
                  {profile.languages.map((l) => (
                    <li key={l} className="chip">
                      {l}
                    </li>
                  ))}
                </ul>
              </article>
            </div>
          </div>
        </section>

        <section id="contact" className="section contact" aria-labelledby="contact-title">
          <div className="container contact__inner" data-reveal>
            <p className="kicker">
              <span className="kicker__index">07</span> Contact
            </p>
            <h2 id="contact-title">Let’s talk about the software your team relies on.</h2>
            <p className="lede">The quickest way to reach me is email. I’m based in {profile.location}.</p>
            <a className="btn btn--primary btn--lg" href={`mailto:${profile.email}`}>
              Email me
            </a>
            <ul className="contact__list">
              <li>
                <span className="contact__label">Email</span>
                <a href={`mailto:${profile.email}`}>{profile.email}</a>
              </li>
              <li>
                <span className="contact__label">Phone</span>
                <a href={profile.phoneHref}>{profile.phone}</a>
              </li>
              <li>
                <span className="contact__label">LinkedIn</span>
                <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">
                  {profile.linkedinLabel}
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </li>
              <li>
                <span className="contact__label">Location</span>
                <span>{profile.location}</span>
              </li>
            </ul>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container footer__inner">
          <p>
            © {year} {profile.name} · Software Developer / .NET Developer
          </p>
          <ul className="footer__links">
            <li>
              <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">
                LinkedIn<span className="sr-only"> (opens in a new tab)</span>
              </a>
            </li>
            <li>
              <a href={`mailto:${profile.email}`}>Email</a>
            </li>
            <li>
              <a href="#home" className="to-top">
                Back to top <span aria-hidden="true">↑</span>
              </a>
            </li>
          </ul>
        </div>
      </footer>
    </>
  )
}
