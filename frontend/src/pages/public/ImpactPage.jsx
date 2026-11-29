import { Link } from 'react-router-dom'
import TmkPhoto from '../../components/public/TmkPhoto.jsx'
import { impactMetrics } from '../../data/impactMetrics.js'
import '../../styles/tmk-impact.css'

const metricsById = Object.fromEntries(impactMetrics.map(metric => [metric.id, metric]))

function MetricFigure({ metric, heading: Heading = 'p' }) {
  return <div className="tmk-impact-figure">
    <p className="tmk-impact-value">{metric.prefix}{metric.value.toLocaleString('en-US')}{metric.suffix}</p>
    <Heading className="tmk-impact-label">{metric.name}</Heading>
    {metric.description && <p className="tmk-impact-period">{metric.description}</p>}
  </div>
}

export default function ImpactPage() {
  const academic = metricsById['metric-6']
  return <div className="tmk-impact-page">
    <section className="tmk-impact-hero" aria-labelledby="impact-title">
      <div className="tmk-wrap tmk-impact-hero-grid">
        <div>
          <p className="tmk-impact-eyebrow">Relationships. Service. Opportunity</p>
          <h1 id="impact-title">TMK’s<br /><span>Community<br />Impact</span></h1>
          <p className="tmk-impact-lead">TMK’s impact is measured not simply by the lives we reach, but by the lives we empower through meaningful relationships, opportunity, and sustained community investment.</p>
          <a className="tmk-impact-link" href="#verified-impact">See TMK's Verified Impact <span aria-hidden="true">↓</span></a>
        </div>
        <figure><TmkPhoto name="supplies" priority sizes="(max-width: 768px) 90vw, 45vw" /><figcaption>A heart of service, in the community.</figcaption></figure>
      </div>
    </section>

    <section id="verified-impact" tabIndex={-1} className="tmk-impact-section tmk-impact-evidence" aria-labelledby="evidence-title">
      <div className="tmk-wrap"><p className="tmk-impact-eyebrow">Youth. Families. Volunteers. Leaders. Partnerships.</p><h2 id="evidence-title">Reach made visible.</h2><div className="tmk-impact-metric-grid">{impactMetrics.map(metric => <article key={metric.id}><MetricFigure metric={metric} heading="h3" /></article>)}</div></div>
    </section>

    <section className="tmk-impact-section tmk-impact-action" aria-labelledby="action-title">
      <div className="tmk-wrap">
        <div className="tmk-impact-editorial">
          <div><p className="tmk-impact-eyebrow">A heart of service</p><h2 id="action-title">Impact You<br />Can See</h2></div>
          <p className="tmk-impact-lead">TMK's commitment extends beyond athletics and the classroom. Through community service, practical assistance, and family support, we turn compassion into action, creating opportunities for young people to thrive while leaving every life we touch better than we found it.</p>
        </div>
        <div className="tmk-impact-action-photos"><figure><TmkPhoto name="bench-two" sizes="(max-width: 640px) 90vw, 45vw" /><figcaption>From the TMK photo collection.</figcaption></figure><figure><TmkPhoto name="evening-gathering" sizes="(max-width: 768px) 90vw, 45vw" /><figcaption>A moment of community connection.</figcaption></figure></div>
      </div>
    </section>

    <section className="tmk-impact-section tmk-impact-young-people">
      <div className="tmk-wrap tmk-impact-editorial">
        <div>
          <p className="tmk-impact-eyebrow">Youth + families</p>
          <h2>Building a Foundation<br />for Success</h2>
          <p>TMK equips young people ages 10–22 with the supportive relationships, knowledge, skills, and opportunities to overcome barriers, realize their potential, and shape their own futures.</p>
          <p>Grounded in consistent, meaningful relationships with trusted adults, our approach to mentorship fosters confidence, accountability, resilience, and personal growth while recognizing the vital role families play in youth development.</p>
          <Link className="tmk-impact-link" to="/opportunity">Explore TMK Opportunities →</Link>
        </div>
        <div className="tmk-impact-support-metrics"><MetricFigure metric={metricsById['metric-1']} /><MetricFigure metric={metricsById['metric-2']} /></div>
      </div>
    </section>

    <section className="tmk-impact-volunteers">
      <div className="tmk-impact-volunteer-copy">
        <p className="tmk-impact-eyebrow">Volunteers + leaders</p>
        <h2>People Who Lead<br />Through Service</h2>
        <p>Through volunteerism, servant leadership, mentorship, and community engagement, TMK brings together individuals committed to sharing their knowledge, experiences, and talents to empower others to become the best versions of themselves.</p>
        <div className="tmk-impact-volunteer-metrics"><MetricFigure metric={metricsById['metric-3']} /><MetricFigure metric={metricsById['metric-4']} /></div>
      </div>
      <figure><TmkPhoto name="service" sizes="(max-width: 768px) 90vw, 45vw" /><figcaption>TMK in the community.</figcaption></figure>
    </section>

    <section className="tmk-impact-section tmk-impact-partnerships">
      <div className="tmk-wrap tmk-impact-partnership-grid">
        <MetricFigure metric={metricsById['metric-5']} />
        <div>
          <p className="tmk-impact-eyebrow">Community collaboration</p>
          <h2>Shared Purpose.<br />Greater Impact.</h2>
          <p>Through strategic partnerships with schools, foundations, businesses, municipalities, and faith communities, TMK leverages collective resources, expertise, and a shared commitment to service to expand opportunities, empower young people, and strengthen communities.</p>
          <Link className="tmk-impact-link" to="/partners">See Who Has Supported TMK →</Link>
        </div>
      </div>
    </section>

    <section className="tmk-impact-section tmk-impact-academic" aria-labelledby="academic-title">
      <div className="tmk-wrap tmk-impact-academic-grid">
        <p className="tmk-impact-academic-value">{academic.prefix}{academic.value.toLocaleString('en-US')}{academic.suffix}</p>
        <div>
          <p className="tmk-impact-eyebrow">Academic outcomes</p>
          <h2 id="academic-title">Turning Academic Potential into Achievement</h2>
          <p className="tmk-impact-lead">{academic.name}</p>
          <Link className="tmk-impact-link" to="/opportunity/academic-success">Explore Academic Success →</Link>
        </div>
      </div>
    </section>

    <section className="tmk-impact-section tmk-impact-closing">
      <div className="tmk-wrap"><p className="tmk-impact-eyebrow">Be part of what comes next</p><h2>Help Opportunity<br />Reach Further</h2><div className="tmk-impact-actions"><Link className="tmk-impact-button" to="/opportunity">Explore TMK Opportunities <span aria-hidden="true">↗</span></Link><Link className="tmk-impact-link" to="/stories">Read TMK Success Stories →</Link><Link className="tmk-impact-link" to="/donate">Support TMK Through Giving →</Link><Link className="tmk-impact-link" to="/get-involved">Partner With The Mills Korner →</Link></div></div>
    </section>
  </div>
}
