import { about, education, experience, profile, projects, skills, strengths, prioritySkills, workflow } from '../content'
import { story } from '../story'
import { Sequence } from './Sequence'
import { Showcase } from './Showcase'
import { SkillIcon } from './SkillIcon'
import { DownloadIcon, resumeHref } from './Nav'

function Kicker({ index, children }: { index: string; children: string }) {
  return (
    <p className="kicker">
      <span className="kicker__index">{index}</span> {children}
    </p>
  )
}

export function About() {
  return (
    <section id="about" aria-labelledby="about-title">
      <div className="container intro">
        <div className="intro__copy">
          <Kicker index="01">About</Kicker>
          <h2 id="about-title">{about.title}</h2>
          {about.paragraphs.map((p) => (
            <p key={p} className="lede">
              {p}
            </p>
          ))}
        </div>
      </div>
      <Sequence
        id="workflow"
        phase={1}
        label="Stage"
        swap
        chips={workflow.stages.map((s) => s.label)}
        header={
          <>
            <p className="kicker kicker--plain">Conceptual system</p>
            <h2 className="pin__title">{workflow.title}</h2>
          </>
        }
        steps={workflow.stages.map((s) => (
          <>
            <h3>{s.title}</h3>
            <p>{s.body}</p>
          </>
        ))}
        footer={<p className="fine-print">{workflow.note}</p>}
      />
    </section>
  )
}

export function Experience() {
  return (
    <section aria-labelledby="experience-title">
      <Sequence
        id="experience"
        phase={2}
        label="Milestone"
        header={
          <>
            <Kicker index="02">Experience</Kicker>
            <h2 id="experience-title" className="pin__title">
              {experience.role}
              <span className="pin__title-sub"> at {experience.company}</span>
            </h2>
            <dl className="facts">
              <div>
                <dt>Dates</dt>
                <dd>{experience.dates}</dd>
              </div>
              <div>
                <dt>Location</dt>
                <dd>{experience.location}</dd>
              </div>
            </dl>
          </>
        }
        steps={experience.milestones.map((m) => (
          <>
            <span className="step__tag">{m.tag}</span>
            <h3>{m.title}</h3>
            <p>{m.body}</p>
          </>
        ))}
        footer={
          <ul className="chips chips--mono" aria-label="Technologies">
            {experience.stack.map((s) => (
              <li key={s} className="chip">
                {s}
              </li>
            ))}
          </ul>
        }
      />
    </section>
  )
}

export function Projects() {
  return (
    <section id="projects" className="section" data-phase={3} aria-labelledby="projects-title">
      <div className="container">
        <div className="section-head">
          <Kicker index="03">Featured projects</Kicker>
          <h2 id="projects-title">Workflows, portals and the systems behind them</h2>
        </div>
        <div className="showcases">
          {projects.map((p, i) => (
            <Showcase key={p.id} p={p} index={i} />
          ))}
        </div>
        <div className="orgs">
          <p>
            <span className="tag">Current employer</span> {experience.company}
          </p>
          <p>
            <span className="tag tag--teal">Project experience</span> Credit Society Application — Mahindra
          </p>
          <p className="fine-print">Organisation names are shown as text for identification only and do not imply endorsement or employment.</p>
        </div>
      </div>
    </section>
  )
}

export function Skills() {
  return (
    <section id="skills" className="section" data-phase={4} aria-labelledby="skills-title">
      <div className="container skills-layout">
        <div>
          <div className="section-head">
            <Kicker index="04">Skills</Kicker>
            <h2 id="skills-title">The stack I work in</h2>
            <p className="lede">Grouped as on my resume. Highlighted items are the ones I use most: C#, ASP.NET Core, Web API, React, SQL Server and MySQL.<span className="full-only"> Hover a group to find it in the constellation.</span></p>
          </div>
          <div className="skills">
            {skills.map((s, k) => (
              <section
                key={s.group}
                className="skill"
                aria-labelledby={`skill-${s.icon}`}
                onMouseEnter={() => (story.skillFocus = k)}
                onMouseLeave={() => (story.skillFocus = -1)}
              >
                <SkillIcon name={s.icon} />
                <h3 id={`skill-${s.icon}`}>{s.group}</h3>
                <ul>
                  {s.items.map((it) => (
                    <li key={it} className={prioritySkills.includes(it) ? 'is-priority' : undefined}>
                      {it}
                    </li>
                  ))}
                </ul>
              </section>
            ))}
            <section className="skill skill--strengths" aria-labelledby="skill-strengths">
              <h3 id="skill-strengths">Core strengths</h3>
              <ul>
                {strengths.map((it) => (
                  <li key={it}>{it}</li>
                ))}
              </ul>
            </section>
          </div>
        </div>
      </div>
    </section>
  )
}

export function Closing() {
  return (
    <>
      <section id="education" className="section" data-phase={5} aria-labelledby="education-title">
        <div className="container">
          <div className="section-head">
            <Kicker index="05">Education</Kicker>
            <h2 id="education-title">Education & languages</h2>
          </div>
          <div className="edu">
            <article className="card edu__card">
              <p className="edu__short">{education.short}</p>
              <h3>{education.degree}</h3>
              <p>{education.school}</p>
              <dl className="facts">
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
            <article className="card edu__card">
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
        <div className="container contact__inner">
          <Kicker index="06">Contact</Kicker>
          <h2 id="contact-title">Let’s talk about the software your team relies on.</h2>
          <p className="lede">The quickest way to reach me is email. I’m based in {profile.location}.</p>
          <div className="hero__ctas contact__ctas">
            <a className="btn btn--primary btn--lg" href={`mailto:${profile.email}`}>
              Email me
            </a>
            <a className="btn btn--ghost btn--lg" href={resumeHref} download>
              <DownloadIcon /> Download Resume
            </a>
          </div>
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
    </>
  )
}

export function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <p>
          © {new Date().getFullYear()} {profile.name} · Software Developer / .NET Developer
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
  )
}
