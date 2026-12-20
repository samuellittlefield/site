import Link from 'next/link'
import Masthead from '@/components/Masthead'
import Plate from '@/components/Plate'
import { projects } from '@/lib/projects'

export default function Home() {
  const [lead, ...rest] = projects

  return (
    <div className="wrap">
      <Masthead left="Vol. I · 2026 · Richmond, California" right="Public data · Energy · Civic information" />

      <main>
        <section className="intro" aria-label="Introduction">
          <div>
            <h1 className="display">
              Some things you only understand by <em>building them yourself.</em>
            </h1>
            <p className="lede">
              Most of these projects start with a question someone has already answered: how long a solar permit
              takes, which power plan is cheapest, how steep a climb really is. I’m a product manager, and I build my
              own answer from public data anyway, because building is how I learn. Sometimes that turns up something
              nobody had noticed. Each case study says what I found.
            </p>
          </div>
          <nav className="toc" aria-label="Contents">
            <p className="label" style={{ margin: 0 }}>
              Contents
            </p>
            <ol>
              {projects.map((p) => (
                <li key={p.slug}>
                  <span className="mono accent" style={{ fontSize: 12 }}>
                    {p.no}
                  </span>
                  <Link href={`/work/${p.slug}`}>{p.title}</Link>
                  <span className="leader" aria-hidden="true" />
                  <span className="label" style={{ letterSpacing: '0.04em', textTransform: 'none' }}>
                    {p.field}
                  </span>
                </li>
              ))}
            </ol>
          </nav>
        </section>

        <section id="work" className="section" data-tempo={lead.tempo} aria-labelledby="lead-title">
          <p className="label" style={{ margin: '0 0 40px' }}>
            <span className="no">No. {lead.no}</span> · Lead project{lead.lead ? ` · ${lead.lead.kicker}` : ''} · {lead.year}
          </p>
          <div className="feature">
            <div>
              <h2 id="lead-title" className="h-feature">
                <Link href={`/work/${lead.slug}`} style={{ textDecoration: 'none' }}>
                  {lead.title}
                </Link>
              </h2>
              <p className="deck">{lead.summary}</p>
              {lead.lead && (
                <figure className="stat">
                  <div className="stat-row">
                    <span className="stat-num">{lead.lead.stat.from}</span>
                    <span className="mono" style={{ fontSize: 20, color: 'var(--muted)' }}>
                      to
                    </span>
                    <span className="stat-num accent">{lead.lead.stat.to}</span>
                  </div>
                  <figcaption>{lead.lead.stat.caption}</figcaption>
                </figure>
              )}
              <div className="links" style={{ marginTop: 32 }}>
                {lead.links.map((l) => (
                  <a key={l.href} href={l.href}>
                    {l.label} ↗
                  </a>
                ))}
                <Link href={`/work/${lead.slug}`}>Read the case study →</Link>
              </div>
            </div>
            {lead.image ? (
              <Plate {...lead.image} numeral="I" priority />
            ) : (
              <div className="plate-text">
                <p className="label">{lead.plateLabel ?? 'Internal tool · Demo on request'}</p>
                <p className="plate-quote">{lead.plateQuote}</p>
              </div>
            )}
          </div>
        </section>

        <section className="section" aria-labelledby="work-title">
          <div className="section-head">
            <h2 id="work-title" className="label" style={{ margin: 0 }}>
              Selected work
            </h2>
            <span className="label">
              Nos. {rest[0].no} to {rest[rest.length - 1].no}
            </span>
          </div>
          <div className="work-grid">
            {rest.map((p) => (
              <article key={p.slug} className="work" data-tempo={p.tempo}>
                <div className="metronome" aria-hidden="true" />
                {p.image ? (
                  <Link href={`/work/${p.slug}`} aria-hidden="true" tabIndex={-1}>
                    <Plate src={p.image.src} alt="" />
                  </Link>
                ) : (
                  <div className="plate-text">
                    <p className="label">{p.plateLabel ?? 'Internal tool · Demo on request'}</p>
                    <p className="plate-quote">{p.plateQuote}</p>
                  </div>
                )}
                <p className="label">
                  <span className="no">No. {p.no}</span> · {p.field} · {p.year}
                </p>
                <h3>
                  <Link href={`/work/${p.slug}`}>{p.title}</Link>
                </h3>
                <p className="body">{p.summary}</p>
                <p className="stack">{p.stack}</p>
                <div className="links">
                  {p.links.map((l) => (
                    <a key={l.href} href={l.href}>
                      {l.label} ↗
                    </a>
                  ))}
                  <Link href={`/work/${p.slug}`}>Case study →</Link>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="about" className="section" aria-labelledby="about-title">
          <h2 id="about-title" className="label" style={{ margin: '0 0 40px' }}>
            About
          </h2>
          <div className="about-grid">
            <p className="about-text">
              Product manager in Richmond, California, with a degree in English. I run complex projects from first
              conversation to shipped product, and keep them tied to what real users need.
            </p>
            <dl className="contact">
              <dt className="label">GitHub</dt>
              <dd>
                <a href="https://github.com/samuellittlefield">samuellittlefield</a>
              </dd>
              <dt className="label">LinkedIn</dt>
              <dd>
                <a href="https://www.linkedin.com/in/samuellittlefield/">samuellittlefield</a>
              </dd>
            </dl>
          </div>
        </section>
      </main>

      <footer className="footer">
        <span>Set in Schibsted Grotesk, Newsreader and IBM Plex Mono.</span>
        <span>© 2026 Samuel Littlefield</span>
      </footer>
    </div>
  )
}
