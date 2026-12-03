import Link from 'next/link'
import Masthead from '@/components/Masthead'

export default function NotFound() {
  return (
    <div className="wrap">
      <Masthead left={<Link href="/">← Home</Link>} right="Not found · No. 404" />

      <main>
        <section className="cs-head" aria-labelledby="nf-title">
          <p className="label accent">404</p>
          <h1 id="nf-title" className="display" style={{ marginTop: 24 }}>
            This page isn&rsquo;t in the <em>almanac.</em>
          </h1>
          <p className="cs-deck">
            The link may be old, or the page may have moved. <Link href="/#work">See all work</Link>.
          </p>
        </section>
      </main>

      <footer className="footer">
        <span>Set in Schibsted Grotesk, Newsreader and IBM Plex Mono.</span>
        <span>© 2026 Samuel Littlefield</span>
      </footer>
    </div>
  )
}
