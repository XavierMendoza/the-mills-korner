import { Link } from 'react-router-dom'
import CandidSeal, { CandidProfileLink } from '../../components/public/CandidSeal.jsx'
import TmkPhoto from '../../components/public/TmkPhoto.jsx'
import '../../styles/tmk-about.css'

const learningStanzas = [
  'ALL I WANT TO DO IS ...\nLIVE A LIFE WORTH WHILE;\nEVEN, IF AT THE END IT MEANS\nI HAVE NOTHING.',
  'AS LONG AS I CAN SAY\nAT THE END OF ANY\nPARTICULAR YEAR OR DAY\nI DID IT MY WAY ...',
  'ALL I WANT TO DO IS ...\nHELP GUIDE MY CHILDREN AND OTHERS\nTHROUGH THE HUNGRY YEARS ...',
  "SO MUCH IS MADE OF COLOR\nWITHOUT REGARD TO WHAT IS INSIDE;\nWHEN WHAT'S REALLY IMPORTANT IS\nHUMAN LIFE!",
]
const experience = [
  ['Educator', 'Kevin places the well-being and development of young people at the forefront, combining compassion, encouragement, and high expectations to cultivate academic success, confidence, and independent thinking.'],
  ['Coach', 'Kevin uses athletics as a vehicle for life development, instilling discipline, resilience, accountability, and the confidence to overcome adversity and pursue excellence beyond competition.'],
  ['Mentor', 'Drawing upon lived experiences, Kevin builds meaningful relationships, imparts knowledge, and empowers young people to change the trajectory of their own lives while inspiring them to uplift others.'],
]

export default function AboutPage() {
  return <div className="tmk-about">
    <section className="tmk-about-hero" aria-labelledby="kevin-title">
      <div className="tmk-wrap tmk-about-hero-grid">
        <div className="tmk-about-hero-copy">
          <p className="tmk-about-eyebrow">The Person Behind The Mills Korner</p>
          <h1 id="kevin-title">Meet<br /><span>Kevin Mills</span></h1>
          <p className="tmk-about-role">Founder. Mentor. Educator. Coach. Parent.</p>
          <p className="tmk-about-lead">For Kevin Mills, it starts with a relationship.</p>
          <a className="tmk-about-button" href="#kevins-story">Read Kevin's Story <span aria-hidden="true">↓</span></a>
        </div>
        <figure className="tmk-about-portrait">
          <TmkPhoto name="kevin" priority sizes="(max-width: 768px) 90vw, 40vw" />
          <figcaption>Kevin Mills / Founder of The Mills Korner</figcaption>
        </figure>
      </div>
    </section>

    <section id="kevins-story" tabIndex={-1} className="tmk-about-section">
      <div className="tmk-wrap tmk-about-editorial">
        <div>
          <p className="tmk-about-eyebrow">01 / A personal commitment</p>
          <p className="tmk-about-editorial-caption">Seeing Himself in Those He Serves</p>
        </div>
        <div className="tmk-about-prose">
          <h2>Kevin's commitment to young people is rooted in lived experience and guided by a heart of service.</h2>
          <p>Having navigated adversity himself, Kevin recognizes something of his own journey in the young people he serves. Active connection shapes how he listens, nurtures, challenges, and empowers them to overcome barriers and realize their potential.</p>
          <p>As an educator, coach, and mentor, he believes meaningful relationships are the foundation of lasting growth. His purpose is not to determine their path, but to equip them to change the trajectory of their own lives, guided by an unwavering commitment to leave them better than he found them.</p>
        </div>
      </div>
    </section>

    <section className="tmk-about-belief" aria-label="Kevin's belief">
      <div className="tmk-wrap">
        <p className="tmk-about-eyebrow">The belief at the heart of his work</p>
        <figure><blockquote>Every young person deserves <span>hope, guidance, and opportunity</span>, not to be defined by their circumstances, but empowered to change the trajectory of their own life.</blockquote><figcaption>— Kevin Mills</figcaption></figure>
      </div>
    </section>

    <section className="tmk-about-section tmk-about-experience">
      <div className="tmk-wrap">
        <p className="tmk-about-eyebrow">02 / Experience with purpose</p>
        <h2>Different roles. One purpose.</h2>
        <p className="tmk-about-lead">An unwavering commitment to empowering others and leaving every life better than we found it.</p>
        <div className="tmk-about-experience-grid">{experience.map(([title, text], index) => <article key={title}><span className="tmk-about-number" aria-hidden="true">0{index + 1}</span><h3>{title}</h3><p>{text}</p></article>)}</div>
        <div className="tmk-about-education"><h3>A foundation in learning</h3><p>Kevin holds three master's degrees:</p><ul><li>MBA in Business</li><li>MA in Human Development</li><li>MS in Coaching and Athletic Administration</li></ul></div>
      </div>
    </section>

    <section className="tmk-about-section tmk-about-purpose">
      <div className="tmk-wrap tmk-about-editorial">
        <div>
          <p className="tmk-about-eyebrow">03 / Why The Mills Korner exists</p>
          <p className="tmk-about-editorial-caption">Transforming Relationships into Opportunities</p>
        </div>
        <div className="tmk-about-prose">
          <h2>The Mills Korner extends Kevin's commitment to service beyond the classroom, the athletic field, and individual mentorship.</h2>
          <p>The Mills Korner connects young people with trusted mentors, meaningful resources, and opportunities to navigate life's challenges and realize their potential through five foundational pillars: academic success, financial capability, leadership development, wellness, and mentorship.</p>
          <p>At its heart is the belief, meaningful relationships, shared life experiences, and intentional guidance empower young people to become the best versions of themselves, change the trajectory of their own lives, and positively influence the lives of others.</p>
          <p>Our purpose remains steadfast: to leave every life we touch better than we found it.</p>
          <Link className="tmk-about-link" to="/opportunity">See How TMK Supports Young People →</Link>
        </div>
      </div>
    </section>

    <section className="tmk-about-section tmk-about-learning" aria-labelledby="learning-title">
      <div className="tmk-wrap">
        <p className="tmk-about-eyebrow">04 / A learning statement · Selected excerpt</p>
        <h2 id="learning-title">All I Want To Do</h2>
        <blockquote className="tmk-about-stanzas">{learningStanzas.map((stanza, index) => <p key={stanza}><span className="tmk-about-stanza-number" aria-hidden="true">0{index + 1} /</span>{stanza}</p>)}</blockquote>
        <p className="tmk-about-learning-credit">From Kevin Mills' legacy learning statement</p>
      </div>
    </section>

    <section className="tmk-about-athletics">
      <TmkPhoto name="football-night-huddle" />
      <div className="tmk-about-feature-copy">
        <p className="tmk-about-eyebrow">05 / Athletics as a pathway</p>
        <h2>Coaching Beyond<br />the Game</h2>
        <p>The huddle is one place to practice leadership. The lessons of discipline, character, teamwork, and personal responsibility extend far beyond the playing field.</p>
        <p>Within TMK's Leadership Development pillar, athletics serves as a vehicle for mentorship, personal growth, and character development. It is one part of a broader commitment to developing the whole person.</p>
        <Link className="tmk-about-button" to="/opportunity/leadership-development">See How TMK Builds Young Leaders <span aria-hidden="true">↗</span></Link>
      </div>
    </section>

    <section className="tmk-about-section">
      <div className="tmk-wrap tmk-about-service">
        <figure><TmkPhoto name="community-event" sizes="(max-width: 768px) 90vw, 45vw" /><figcaption>From the TMK photo collection.</figcaption></figure>
        <div>
          <p className="tmk-about-eyebrow">06 / Heart of Service</p>
          <h2>Where Compassion<br />Becomes Action.</h2>
          <p>TMK's work extends beyond athletics and the classroom. Community service, practical assistance, and family support reflect the same unwavering commitment to young people's futures.</p>
          <p>Through meaningful mentorship and community partnerships, we foster the supportive relationships and opportunities young people need to overcome barriers, realize their potential, and move forward with confidence.</p>
          <p>At the heart of our service is a simple commitment: to leave every life we touch better than we found it.</p>
          <Link className="tmk-about-link" to="/impact">See TMK's Community Impact →</Link>
        </div>
      </div>
    </section>

    <section className="tmk-about-section tmk-candid-about" aria-labelledby="about-transparency-title">
      <div className="tmk-wrap tmk-candid-panel">
        <div className="tmk-candid-copy">
          <h2 id="about-transparency-title">Committed to Transparency. Dedicated to Impact.</h2>
          <p>At The Mills Korner, we believe the trust placed in us deserves accountability, integrity and responsible stewardship.</p>
          <p>Candid awarded The Mills Korner its Platinum Seal of Transparency based on the information we shared.</p>
          <p>We invite our donors, partners and community members to explore our nonprofit profile and learn how their support helps us create meaningful opportunities and transform lives.</p>
          <CandidProfileLink />
        </div>
        <CandidSeal width={160} />
      </div>
    </section>

    <section className="tmk-about-section tmk-about-closing">
      <div className="tmk-wrap"><p className="tmk-about-eyebrow">Be part of what comes next</p><h2>Help Opportunity<br />Reach Further</h2><div className="tmk-about-actions"><Link className="tmk-about-button" to="/opportunity">See How TMK Supports Young People <span aria-hidden="true">↗</span></Link><Link className="tmk-about-link" to="/stories">Read TMK Success Stories →</Link><Link className="tmk-about-link" to="/donate">Support TMK Through Giving →</Link></div></div>
    </section>
  </div>
}
