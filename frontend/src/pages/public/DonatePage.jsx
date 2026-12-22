import { useEffect, useRef } from 'react'
import { Link, useLocation } from 'react-router-dom'
import CandidSeal, { CandidProfileLink } from '../../components/public/CandidSeal.jsx'
import DonateLink from '../../components/public/DonateLink.jsx'
import TmkPhoto from '../../components/public/TmkPhoto.jsx'
import { monthlyDonationOptions, oneTimeDonationUrl } from '../../config/donations.js'
import { impactMetrics } from '../../data/impactMetrics.js'
import '../../styles/tmk-donate.css'

const monthlyOptions = monthlyDonationOptions.filter(option => option.url)
const previewMetrics = impactMetrics.filter(metric => ['metric-1', 'metric-2', 'metric-3'].includes(metric.id))
const otherGivingOptions = [
  {
    title: 'Donor Advised Fund',
    paragraphs: [
      'If you are looking for an end-of-year deduction but want more time to make thoughtful giving decisions, consider a donor advised fund (DAF).',
      'You can make grants from your DAF now and in the future to support our work and other causes you care about.',
    ],
  },
  {
    title: 'Charitable Gift Annuity',
    paragraphs: [
      'You can make a meaningful charitable gift while receiving a steady stream of income for the rest of your life. Ask us about a Charitable Gift Annuity, which allows you to make an irrevocable gift to The Mills Korner in exchange for guaranteed, fixed payments for life.',
    ],
  },
  {
    title: 'Appreciated Assets',
    paragraphs: [
      'Have investments that have grown in value over the years? Your appreciated assets could provide a meaningful opportunity to support TMK while receiving valuable tax benefits. Instead of selling appreciated stocks or mutual funds and potentially paying capital gains taxes, donate them directly to The Mills Korner. Contact us for transfer instructions.',
    ],
  },
]

export default function DonatePage() {
  const { hash, key } = useLocation()
  const previousHash = useRef(hash)
  const onceHeading = useRef(null)
  const monthlyHeading = useRef(null)

  useEffect(() => {
    const heading = hash === '#monthly' ? monthlyHeading.current : hash === '#give-once' ? onceHeading.current : null
    if (heading) {
      heading.focus({ preventScroll: true })
      heading.scrollIntoView({ block: 'start', behavior: 'instant' })
    } else if (!hash && previousHash.current) {
      // A plain Donate link can clear a section jump without changing routes.
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
    }
    previousHash.current = hash
  }, [hash, key])

  return (
    <div className="tmk-donate">
      <section className="tmk-donate-band tmk-donate-dark" aria-labelledby="donate-title">
        <div className="tmk-wrap tmk-donate-split tmk-donate-hero">
          <div>
            <h1 id="donate-title">Invest in a <span>Young Person’s Future</span></h1>
            <p className="tmk-donate-lead">Your investment helps TMK cultivate meaningful mentoring relationships, expand opportunities, and empower young people to become confident, capable leaders who positively impact their communities.</p>
            <p>Make a lasting difference through a one-time contribution, recurring monthly giving, or workplace payroll giving, where available.</p>
            <div className="tmk-donate-actions">
              {oneTimeDonationUrl && <Link className="tmk-donate-button" to="#give-once">Give Once</Link>}
              {monthlyOptions.length > 0 && <Link to="#monthly">Explore Monthly Giving</Link>}
            </div>
          </div>
          <TmkPhoto name="service" priority sizes="(max-width: 768px) 92vw, 45vw" />
        </div>
      </section>

      <section className="tmk-donate-band tmk-donate-once" aria-labelledby="give-once">
        <div className="tmk-wrap tmk-donate-split">
          <div>
            <p className="tmk-donate-kicker">GIVE ONCE</p>
            <h2 id="give-once" ref={onceHeading} tabIndex={-1}>Give with Purpose. Empower Potential.</h2>
          </div>
          <div>
            <p className="tmk-donate-lead">Make a one-time contribution of any amount to help TMK expand opportunities, cultivate meaningful relationships, and empower young people to become the best versions of themselves.</p>
            <DonateLink label="Choose Your Donation Amount" className="tmk-donate-button" />
            <p className="tmk-donate-checkout">Donation checkout opens on Stripe in a new tab.</p>
          </div>
        </div>
      </section>

      <section className="tmk-wrap tmk-candid-panel tmk-candid-giving" aria-labelledby="give-confidence-title">
        <div className="tmk-candid-copy">
          <h2 id="give-confidence-title">Give With Confidence</h2>
          <p>Your generosity deserves transparency, accountability and responsible stewardship.</p>
          <CandidProfileLink label="View Our Nonprofit Profile" />
        </div>
        <CandidSeal width={140} />
      </section>

      <section className="tmk-donate-band" aria-labelledby="monthly">
        <div className="tmk-wrap">
          <p className="tmk-donate-kicker">KEEP SHOWING UP</p>
          <h2 id="monthly" ref={monthlyHeading} tabIndex={-1}>Consistent Giving. Lasting Impact.</h2>
          <p className="tmk-donate-lead">Become a monthly donor and help TMK sustain meaningful relationships, expand opportunities, and empower young people to shape their own futures through your ongoing commitment to service.</p>
          <p className="tmk-donate-checkout">Each option opens Stripe checkout in a new tab.</p>
          <ul className="tmk-donate-monthly">
            {monthlyOptions.map(({ amount, label, url }) => (
              <li key={amount}>
                <p className="tmk-donate-amount">${amount}</p>
                <p>per month</p>
                <DonateLink label={`Give ${label}`} url={url} className="tmk-donate-button" />
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="tmk-donate-band tmk-donate-dark">
        <div className="tmk-wrap tmk-donate-split">
          <div>
            <h2>Support That Reaches Further</h2>
            <p className="tmk-donate-lead">TMK connects young people with trusted mentors, meaningful resources, and opportunities to realize their potential. Through academic success, financial capability, leadership development, wellness, and mentorship, we empower young people to shape their own futures while extending our heart of service to families and the broader community.</p>
          </div>
          <TmkPhoto name="supplies" sizes="(max-width: 768px) 92vw, 45vw" />
        </div>
      </section>

      <section className="tmk-donate-band tmk-donate-impact">
        <div className="tmk-wrap">
          <h2>TMK’s Community Impact</h2>
          <ul className="tmk-donate-metrics">
            {previewMetrics.map(metric => (
              <li key={metric.id}>
                <p className="tmk-donate-amount">{metric.prefix}{metric.value.toLocaleString('en-US')}{metric.suffix}</p>
                <strong>{metric.name}</strong>
                <p>{metric.description}</p>
              </li>
            ))}
          </ul>
          <Link className="tmk-donate-button" to="/impact">See TMK's Full Community Impact</Link>
        </div>
      </section>

      <section className="tmk-donate-band" aria-labelledby="other-ways-title">
        <div className="tmk-wrap">
          <h2 id="other-ways-title">Other Ways to Support TMK</h2>
          <ul className="tmk-donate-other-options" role="list">
            {otherGivingOptions.map(({ title, paragraphs }) => (
              <li key={title}>
                <h3>{title}</h3>
                {paragraphs.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
              </li>
            ))}
          </ul>
          <div className="tmk-donate-actions">
            <Link to="/contact">Contact The Mills Korner</Link>
            <Link to="/partners">Talk With TMK About Partnership Opportunities</Link>
            <Link to="/opportunity">See How TMK Supports Young People</Link>
          </div>
        </div>
      </section>
    </div>
  )
}
