import { Link, useLocation } from 'react-router-dom'
import { opportunities } from '../../data/opportunities.js'
import CandidSeal, { CandidProfileLink } from '../public/CandidSeal.jsx'
import NewsletterSignup from '../public/NewsletterSignup.jsx'
export default function Footer() {
  const { pathname } = useLocation()
  return <footer className="tmk-footer">
    <section className="tmk-newsletter-band" aria-label="TMK newsletter"><NewsletterSignup /></section>
    <div className="tmk-wrap tmk-footer-grid">
      <div className="tmk-footer-brand"><Link to="/" aria-label="The Mills Korner home"><img src="/images/tmk/tmk-logo.png" srcSet="/images/tmk/brand/tmk-logo-256.png 256w, /images/tmk/tmk-logo.png 1254w" sizes="120px" width="1254" height="1254" loading="lazy" decoding="async" alt="The Mills Korner" /></Link><h2>The Mills Korner</h2><p>Transforming Each Life With a Heart of Service</p></div>
      <nav aria-label="Footer navigation"><Link to="/about">Meet Kevin &amp; Read His Story</Link><Link to="/opportunity">Find Your TMK Opportunity</Link><Link to="/impact">See TMK's Community Impact</Link><Link to="/stories">Read TMK Success Stories</Link><Link to="/partners">Meet TMK's Partners</Link><Link to="/events">View Upcoming TMK Events</Link></nav>
      <div className="tmk-footer-connect">
        <h3>Stay Connected with TMK</h3>
        <Link to="/contact">Contact The Mills Korner →</Link>
        <Link to="/get-involved">Get Involved With TMK →</Link>
        <Link to="/donate">Support TMK Through Giving →</Link>
        <div className="tmk-footer-social">
          <a
            href="https://www.instagram.com/themillskorner/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="The Mills Korner on Instagram (opens in a new tab)"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true" focusable="false">
              <rect x="2" y="2" width="20" height="20" rx="5" />
              <circle cx="12" cy="12" r="4" />
              <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
            </svg>
          </a>
          <a
            href="https://x.com/MillsKorner"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="The Mills Korner on X (opens in a new tab)"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false">
              <path d="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.64 7.584H.472l8.6-9.835L0 1.154h7.594l5.243 6.932 6.064-6.933zm-1.29 19.492h2.039L6.488 3.24H4.3l13.31 17.405z" />
            </svg>
          </a>
        </div>
      </div>
    </div>
    <section className="tmk-wrap tmk-candid-panel tmk-candid-footer" aria-labelledby="footer-transparency-title">
      <div className="tmk-candid-copy">
        <h3 id="footer-transparency-title">Committed to Transparency</h3>
        <p>Dedicated to accountability, responsible stewardship and meaningful community impact.</p>
        <CandidProfileLink />
      </div>
      <CandidSeal width={120} />
    </section>
    <div className="tmk-wrap tmk-footer-bottom"><p>© {new Date().getFullYear()} The Mills Korner.</p>{!['/', '/about', '/opportunity', '/impact', '/stories', '/partners', '/events', '/get-involved', '/donate', '/contact'].includes(pathname) && !opportunities.some(({ slug }) => pathname === `/opportunity/${slug}`) && <p>Interior-page photography is representative and does not depict TMK participants.</p>}</div>
  </footer>
}
