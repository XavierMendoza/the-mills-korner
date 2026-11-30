import { Link } from 'react-router-dom'
import TmkPhoto from '../../components/public/TmkPhoto.jsx'
import '../../styles/tmk-involved.css'

const directEmail = 'kevin@themillskorner.org'
const generalEmail = 'themillskorner@gmail.com'
const phone = '+16263440163'
const emailHref = `mailto:${directEmail}`

export default function GetInvolvedPage() {
  return (
    <div className="tmk-involved">
      <section className="tmk-involved-band tmk-involved-dark" aria-labelledby="involved-title">
        <div className="tmk-wrap tmk-involved-hero">
          <div>
            <h1 id="involved-title">Shared Purpose.<br />Collective Impact.<br /><span>Lasting Change.</span></h1>
            <p className="tmk-involved-lead">Meaningful transformation begins with people who have a heart to serve. Through mentorship, volunteerism, and strategic partnerships, we create opportunities for young people to realize their potential, shape their own futures, and become the best versions of themselves.</p>
            <p>Join TMK in our commitment to empowering others and leaving every life we touch better than we found it.</p>
            <p>Connect with us to discover how you or your organization can turn a shared purpose into lasting impact.</p>
            <a className="tmk-involved-button" href="#participate">Get in Touch With TMK <span aria-hidden="true">↓</span></a>
          </div>
          <TmkPhoto name="huddle" priority sizes="(max-width: 768px) 90vw, 46vw" />
        </div>
      </section>

      <section className="tmk-involved-band" aria-labelledby="involved-partnership">
        <div className="tmk-wrap tmk-involved-split">
          <h2 id="involved-partnership">Shared Purpose. Collective Impact. Lasting Change.</h2>
          <div>
            <p className="tmk-involved-lead">TMK cultivates meaningful partnerships with organizations, community leaders, and individuals who share our commitment to empowering young people to become the best versions of themselves.</p>
            <p>Through shared resources, expertise, collaborative initiatives, mentorship, and community service, we expand opportunities, strengthen communities, and empower young people to change the trajectory of their own lives.</p>
            <p>Connect with us to explore how our collective strengths can transform lives and create a lasting legacy of service.</p>
            <div className="tmk-involved-actions">
              <a className="tmk-involved-button" href={emailHref}>Talk With TMK About Partnership Opportunities</a>
              <Link to="/partners">See Who Has Supported TMK</Link>
            </div>
          </div>
        </div>
      </section>

      <section className="tmk-involved-band tmk-involved-giving" id="giving" aria-labelledby="involved-giving-title">
        <div className="tmk-wrap tmk-involved-split">
          <h2 id="involved-giving-title">Invest in a Young Person’s Future</h2>
          <div>
            <p className="tmk-involved-lead">Your generosity helps TMK cultivate meaningful relationships, expand opportunities, and equip young people with the knowledge, skills, and confidence to become the best versions of themselves and change the trajectory of their own lives.</p>
            <p>Together, we can empower the next generation to lead with purpose, serve others, and create lasting change.</p>
            <Link className="tmk-involved-button" to="/donate">Support TMK Through Giving</Link>
          </div>
        </div>
      </section>

      <section className="tmk-involved-band tmk-involved-dark" id="participate" tabIndex={-1} aria-labelledby="involved-contact">
        <div className="tmk-wrap tmk-involved-contact">
          <TmkPhoto name="kevin" sizes="(max-width: 768px) 90vw, 30vw" />
          <div>
            <h2 id="involved-contact">Get in Touch With TMK</h2>
            <p className="tmk-involved-lead"><strong>Kevin Mills</strong><br />Executive Director / Founder</p>
            <address>
              <div>Direct Email <a href={emailHref}>{directEmail}</a></div>
              <div>General Email <a href={`mailto:${generalEmail}`}>{generalEmail}</a></div>
              <div>Phone <a href={`tel:${phone}`}>626.344.0163</a></div>
            </address>
            <div className="tmk-involved-actions" role="group" aria-label="Contact TMK">
              <a className="tmk-involved-button" href={emailHref}>Email TMK</a>
              <a className="tmk-involved-button tmk-involved-outline" href={`tel:${phone}`}>Call TMK</a>
              <a className="tmk-involved-button tmk-involved-outline" href={`sms:${phone}`}>Text TMK</a>
            </div>
          </div>
        </div>
      </section>

      <section className="tmk-involved-band" aria-labelledby="involved-support">
        <div className="tmk-wrap tmk-involved-split tmk-involved-support">
          <div>
            <h2 id="involved-support">Your Support. Their Opportunity.</h2>
            <p>Meaningful transformation begins with consistent relationships, intentional guidance, and access to opportunity. Your support enables TMK to empower young people through academic success, financial capability, leadership development, wellness, and mentorship.</p>
            <p>Through these five foundational pillars, young people develop the confidence, character, knowledge, and personal accountability necessary to change the trajectory of their own lives.</p>
            <p>Our commitment extends beyond the individual. Through community service and practical assistance, we strengthen families, enrich communities, and inspire the next generation to lead through service and empower others to become the best versions of themselves.</p>
          </div>
          <TmkPhoto name="bench-two" sizes="(max-width: 768px) 90vw, 44vw" />
        </div>
      </section>

      <section className="tmk-involved-band tmk-involved-closing" aria-labelledby="involved-next">
        <div className="tmk-wrap">
          <h2 id="involved-next">Take the Next Step With TMK</h2>
          <div className="tmk-involved-actions">
            <a className="tmk-involved-button" href={emailHref}>Email TMK Directly</a>
            <Link to="/impact">See TMK’s Community Impact</Link>
            <Link to="/donate">Support TMK Through Giving</Link>
          </div>
        </div>
      </section>
    </div>
  )
}
