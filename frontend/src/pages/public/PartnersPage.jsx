import { Link } from 'react-router-dom'
import TmkPhoto from '../../components/public/TmkPhoto.jsx'
import { impactMetrics } from '../../data/impactMetrics.js'
import '../../styles/tmk-partners.css'

// Approved legacy supporters and existing logo assets; provenance is recorded in
// docs/TMK_BRAND_REDESIGN.md. This is not a list of current sponsorship contracts.
const legacySupporters = [
  { name: 'Verizon', logo: '/images/tmk/brand/verizon.webp', width: 197, height: 125 },
  { name: 'CBG', logo: '/images/tmk/brand/cbg.webp', width: 267, height: 186 },
]
const supportWays = ['Community partnership', 'Volunteer support', 'Mentorship', 'Program collaboration', 'Event support', 'Charitable giving']
const partnershipMetric = impactMetrics.find(metric => metric.id === 'metric-5')
const partnershipLead = 'Through meaningful relationships, shared resources, and a collective commitment to service, TMK brings together mentors, volunteers, and strategic partners to expand opportunities for young people.'
const partnershipDetail = 'Together, we equip young people with the knowledge, skills, confidence, and guidance to realize their potential, change the trajectory of their own lives, and empower others to become the best versions of themselves.'

export default function PartnersPage() {
  return <div className="tmk-partners-page">
    <section className="tmk-partners-hero" aria-labelledby="partners-title">
      <div className="tmk-wrap">
        <div className="tmk-partners-hero-heading">
          <div>
            <p className="tmk-partners-eyebrow">Relationships. Resources. Shared purpose.</p>
            <h1 id="partners-title">Together, We Expand<br /><span>What Is Possible.</span></h1>
          </div>
          <div>
            <p className="tmk-partners-lead">{partnershipLead}</p>
            <p>{partnershipDetail}</p>
            <a className="tmk-partners-link" href="#tmk-supporters">See Who Has Supported TMK <span aria-hidden="true">↓</span></a>
          </div>
        </div>
        <figure className="tmk-partners-hero-photo"><TmkPhoto name="community-evening-group" priority sizes="(max-width: 640px) 90vw, 90vw" /><figcaption>From the TMK photo collection.</figcaption></figure>
      </div>
    </section>

    <section id="tmk-supporters" tabIndex={-1} className="tmk-partners-section tmk-partners-supporters" aria-labelledby="supporters-title">
      <div className="tmk-wrap tmk-partners-supporter-layout"><div><p className="tmk-partners-eyebrow">With appreciation</p><h2 id="supporters-title">Organizations That Have Supported TMK</h2><p>Legacy supporters recognized on TMK's previous website.</p></div><div className="tmk-partners-logos">{legacySupporters.map(supporter => <figure key={supporter.name}><div><img src={supporter.logo} width={supporter.width} height={supporter.height} loading="lazy" decoding="async" alt={`${supporter.name} logo`} /></div><figcaption>{supporter.name}</figcaption></figure>)}</div></div>
    </section>

    <section className="tmk-partners-section tmk-partners-message" aria-labelledby="partnership-message-title">
      <div className="tmk-wrap tmk-partners-editorial">
        <h2 id="partnership-message-title">Partnership Makes More Possible</h2>
        <div>
          <p className="tmk-partners-lead">{partnershipLead}</p>
          <p>{partnershipDetail}</p>
        </div>
      </div>
    </section>

    <section className="tmk-partners-section tmk-partners-why">
      <div className="tmk-wrap tmk-partners-editorial">
        <div>
          <p className="tmk-partners-eyebrow">Why partnerships matter</p>
          <h2>Opportunity Grows<br />Through Collaboration</h2>
          <p className="tmk-partners-lead">Meaningful partnerships begin with relationships, shared values, and a collective commitment to empowering others.</p>
          <p>Strategic partnerships with schools, foundations, businesses, municipalities, and faith communities are integral to TMK's model of service. By combining resources, expertise, and shared life experiences, we expand access to mentorship, educational opportunities, leadership development, and community support.</p>
        </div>
        <figure><TmkPhoto name="community-event" sizes="(max-width: 768px) 90vw, 45vw" /><figcaption>From TMK's community photography.</figcaption></figure>
      </div>
    </section>

    <section className="tmk-partners-section tmk-partners-reach" aria-labelledby="partnership-metric-title">
      <div className="tmk-wrap tmk-partners-reach-grid"><div><p className="tmk-partners-eyebrow">Community collaboration</p><p className="tmk-partners-metric-value">{partnershipMetric.prefix}{partnershipMetric.value.toLocaleString('en-US')}{partnershipMetric.suffix}</p><h2 id="partnership-metric-title">{partnershipMetric.name}</h2><p className="tmk-partners-metric-period">{partnershipMetric.description}</p><Link className="tmk-partners-link" to="/impact">See TMK's Community Impact →</Link></div><figure><TmkPhoto name="bench-one" sizes="(max-width: 768px) 90vw, 40vw" /><figcaption>From the TMK photo collection.</figcaption></figure></div>
    </section>

    <section className="tmk-partners-action">
      <figure><TmkPhoto name="event-booth" sizes="(max-width: 768px) 90vw, 45vw" /><figcaption>TMK in the community.</figcaption></figure>
      <div className="tmk-partners-feature-copy">
        <p className="tmk-partners-eyebrow">Partnership in action</p>
        <h2>Service.<br />Presence.<br />Connection.</h2>
        <p className="tmk-partners-lead">TMK's commitment to service extends beyond the classroom, athletic field, and individual young person.</p>
        <p>Through meaningful partnerships, community engagement, practical assistance, and family support, we turn compassion into action, strengthen communities, and create opportunities for young people to thrive.</p>
        <p>Together, we lead through service, empowering others to become the best versions of themselves and inspiring them to do the same for others.</p>
      </div>
    </section>

    <section className="tmk-partners-section tmk-partners-invitation" aria-labelledby="support-ways-title">
      <div className="tmk-wrap">
        <p className="tmk-partners-eyebrow">Start a conversation</p>
        <h2 id="support-ways-title">Build Something<br />Meaningful With TMK</h2>
        <p className="tmk-partners-lead">Together, we can turn shared values, collective resources, and a heart for service into meaningful opportunities empowering our young people to realize their potential and change the trajectory of their own lives.</p>
        <p>Connect with TMK to explore how our partnership can strengthen communities, empower generations, and create a lasting legacy of service.</p>
        <ul className="tmk-partners-support-ways">{supportWays.map(way => <li key={way}>{way}</li>)}</ul>
      </div>
    </section>

    <section className="tmk-partners-section tmk-partners-closing">
      <div className="tmk-wrap"><p className="tmk-partners-eyebrow">Shared work. Greater reach.</p><h2>Bring Your Organization<br />Into the Conversation</h2><div className="tmk-partners-actions"><Link className="tmk-partners-button" to="/contact">Contact The Mills Korner <span aria-hidden="true">↗</span></Link><Link className="tmk-partners-link" to="/impact">See TMK's Community Impact →</Link><Link className="tmk-partners-link" to="/donate">Support TMK Through Giving →</Link></div></div>
    </section>
  </div>
}
