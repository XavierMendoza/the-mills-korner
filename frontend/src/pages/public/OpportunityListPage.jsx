import { Link } from 'react-router-dom'
import TmkPhoto from '../../components/public/TmkPhoto.jsx'
import { opportunities } from '../../data/opportunities.js'
import '../../styles/tmk-opportunities.css'

const areaLinks = {
  'academic-success': 'Explore Academic Success',
  'financial-capability': 'Explore Financial Capability',
  'leadership-development': 'Explore Leadership Development',
  wellness: 'Explore Wellness Support',
  mentorship: 'Explore TMK Mentorship',
}

const areaCopy = {
  'academic-success': {
    heading: 'Preparing Students for Graduation and Beyond.',
    description: 'Academic success begins with helping students recognize a clear pathway toward graduation and lifelong learning. TMK equips young people with the knowledge, skills, and confidence to take ownership of their education and pursue their futures with purpose.',
  },
  'financial-capability': {
    heading: 'Preparing Young People Before Money Arrives.',
    description: 'Financial capability begins with financial literacy before greater financial responsibility arrives. TMK equips young people with the practical knowledge, discipline, and confidence to make informed financial decisions, build wealth, and establish financial independence.',
  },
  'leadership-development': {
    heading: 'Developing Character. Cultivating Leaders.',
    description: 'Leadership development strengthens confidence, discipline, character, teamwork, and personal accountability. Athletics serves as one pathway through which young people practice these qualities, preparing them to lead with purpose, serve others, and pursue excellence beyond competition.',
  },
  wellness: {
    heading: 'Strengthening the Mind. Nurturing the Whole Person.',
    description: "Wellness encompasses mental, emotional, and physical well-being. TMK fosters self-awareness, emotional resilience, and healthy habits, equipping young people to navigate life's challenges, recognize their self-worth, and move forward with confidence.",
  },
  mentorship: {
    heading: 'Meaningful Relationships. Lasting Transformation.',
    description: "Mentorship is grounded in consistent, meaningful relationships with trusted adults. Through shared life experiences, guidance, encouragement, and accountability, TMK empowers young people to recognize their potential, navigate life's choices, and change the trajectory of their own lives.",
  },
}

export default function OpportunityListPage() {
  return <div className="tmk-opportunities-page">
    <section className="tmk-op-hero" aria-labelledby="opportunity-title">
      <div className="tmk-wrap">
        <div className="tmk-op-hero-heading">
          <div><p className="tmk-op-eyebrow">The Mills Korner / Opportunity areas</p><h1 id="opportunity-title">Creating Pathways.<br /><span>Empowering Futures.</span></h1></div>
          <div className="tmk-op-hero-intro"><p className="tmk-op-lead">TMK creates meaningful pathways for young people to develop the relationships, knowledge, skills, and confidence to overcome barriers, realize their potential, and change the trajectory of their own lives.</p><a className="tmk-op-link" href="#opportunity-areas">Find Your TMK Opportunity <span aria-hidden="true">↓</span></a></div>
        </div>
        <div className="tmk-op-hero-photos">
          <TmkPhoto name="youth-pair" priority sizes="(max-width: 640px) 90vw, 60vw" />
          <TmkPhoto name="bench-two" sizes="(max-width: 640px) 90vw, 35vw" />
        </div>
        <p className="tmk-op-photo-note">Relationships. Skills. Opportunity.</p>
      </div>
    </section>

    <section id="opportunity-areas" tabIndex={-1} className="tmk-op-section" aria-labelledby="areas-title">
      <div className="tmk-wrap">
        <p className="tmk-op-eyebrow">Five areas of opportunity</p>
        <h2 id="areas-title">Different Pathways.<br />One Purpose.</h2>
        <div className="tmk-op-areas">
          {opportunities.map((item, index) => {
            const { heading = item.short_description, description = item.description } = areaCopy[item.slug] ?? {}
            return <article className={`tmk-op-area tmk-op-area--${item.slug}`} key={item.id}>
              <div className="tmk-op-area-copy"><span className="tmk-op-number" aria-hidden="true">0{index + 1} /</span><h3>{item.title}</h3><p className="tmk-op-area-short">{heading}</p><p className="tmk-op-area-description">{description}</p><Link className="tmk-op-area-link" to={`/opportunity/${item.slug}`}>{areaLinks[item.slug]} <span aria-hidden="true">↗</span></Link></div>
              {item.slug === 'leadership-development' && <TmkPhoto name="champions" sizes="(max-width: 768px) 90vw, 50vw" />}
            </article>
          })}
        </div>
      </div>
    </section>

    <section className="tmk-op-section tmk-op-connected" aria-labelledby="connected-title">
      <div className="tmk-wrap">
        <div className="tmk-op-connected-heading"><div><p className="tmk-op-eyebrow">The whole young person</p><h2 id="connected-title">Connected Support.<br />Holistic Growth.</h2></div><p className="tmk-op-lead">Academic success, financial capability, leadership development, wellness, and mentorship work together to develop the whole person. Through meaningful relationships, practical skills, and access to opportunity, TMK empowers young people to become the best versions of themselves and take ownership of their futures.</p></div>
        <ul className="tmk-op-connections">{opportunities.map((item, index) => <li key={item.id}><span aria-hidden="true">0{index + 1}</span>{item.title}</li>)}</ul>
      </div>
    </section>

    <section className="tmk-op-athletics">
      <TmkPhoto name="child-on-athletic-field" sizes="(max-width: 768px) 100vw, 52.4vw" />
      <div className="tmk-op-feature-copy">
        <p className="tmk-op-eyebrow">A pathway within Leadership Development</p>
        <h2>Leadership Is Built<br />in the Moment</h2>
        <p className="tmk-op-lead">Athletics provides a setting where young people develop, practice, and embody the qualities of effective leadership.</p>
        <p><strong>Discipline. Accountability. Teamwork. Confidence. Character.</strong></p>
        <p>These qualities extend beyond competition, preparing young people to navigate life, lead with purpose, and serve others.</p>
        <Link className="tmk-op-button" to="/opportunity/leadership-development">Explore Leadership Development <span aria-hidden="true">↗</span></Link>
      </div>
    </section>

    <section className="tmk-op-section tmk-op-mentorship">
      <div className="tmk-wrap tmk-op-mentorship-grid">
        <div>
          <p className="tmk-op-eyebrow">Trust. Consistency. Connection.</p>
          <h2>Meaningful Relationships Expand What Young People Believe Is Possible</h2>
          <p className="tmk-op-lead">For Kevin Mills, it begins with a meaningful relationship.</p>
          <p>Through trust, consistency, shared life experiences, and intentional guidance, young people develop the confidence to recognize their potential, navigate life's challenges, and take ownership of their futures.</p>
          <p>The ultimate purpose is to equip them to change the trajectory of their own lives.</p>
          <Link className="tmk-op-button" to="/opportunity/mentorship">Explore TMK Mentorship <span aria-hidden="true">↗</span></Link>
        </div>
        <figure><TmkPhoto name="huddle" sizes="(max-width: 640px) 90vw, 35vw" /><figcaption>Kevin Mills with the Bulldogs football team.</figcaption></figure>
      </div>
    </section>

    <section className="tmk-op-section tmk-op-closing">
      <div className="tmk-wrap">
        <h2>Help Opportunity<br />Reach Further</h2>
        <p className="tmk-op-lead">Find Your Purpose Through Service.</p>
        <div className="tmk-op-actions">
          <Link className="tmk-op-button" to="/get-involved">Become a TMK Mentor <span aria-hidden="true">↗</span></Link>
          <Link className="tmk-op-link" to="/impact">See TMK’s Community Impact <span aria-hidden="true">→</span></Link>
          <Link className="tmk-op-link" to="/stories">Read TMK’s Success Stories <span aria-hidden="true">→</span></Link>
        </div>
      </div>
    </section>
  </div>
}
