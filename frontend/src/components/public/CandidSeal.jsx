import { useState } from 'react'
import '../../styles/tmk-candid.css'

const sealUrl = 'https://widgets.guidestar.org/prod/v1/pdp/transparency-seal/9835950/svg'
const widgetProfileUrl = 'https://app.candid.org/profile/9835950/the-mills-korner-83-3427188/?pkId=a3421301-e67f-4f53-9af7-aa57faf2c84a'
const shareableProfileUrl = 'https://app.candid.org/profile/9835950/the-mills-korner/?pkId=a3421301-e67f-4f53-9af7-aa57faf2c84a&isActive=true'

export function CandidProfileLink({ label = 'View Our Candid Nonprofit Profile' }) {
  return (
    <a
      className="tmk-candid-profile-link"
      href={shareableProfileUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${label} (opens in a new tab)`}
    >
      {label}
    </a>
  )
}

export default function CandidSeal({ width, variant }) {
  const [imageFailed, setImageFailed] = useState(false)
  const inHeader = variant === 'header'
  const fallbackLabel = inHeader ? 'Candid profile' : 'View our Candid profile'

  return (
    <a
      className="tmk-candid-seal"
      style={{ width }}
      href={widgetProfileUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={imageFailed
        ? `${fallbackLabel} (opens in a new tab)`
        : 'View The Mills Korner’s Candid Seal of Transparency and profile (opens in a new tab)'}
    >
      {imageFailed ? (
        <span>{fallbackLabel}</span>
      ) : (
        <img
          src={sealUrl}
          alt=""
          width={width}
          height={width}
          loading={inHeader ? 'eager' : 'lazy'}
          decoding="async"
          onError={() => setImageFailed(true)}
        />
      )}
    </a>
  )
}
