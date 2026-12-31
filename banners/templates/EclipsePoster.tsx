import { useMemo } from 'react'
import QRCode from 'qrcode'
import kgrcetLogo from '../assets/kgrcet-logo.png'
import csehLogo from '../assets/cseh-club-logo.png'
import { devconPosterData } from '../data/eventPoster'
import type { PosterData } from '../data/eventPoster'
import '../styles/eclipse.css'

export interface EclipsePosterProps {
  data?: PosterData
  contact?: string
}

const REGISTRATION_LINK = 'https://hackathon.cybersec-kgrcet.com'
const OFFICIAL_EMAIL = 'cseh@kgrcet.edu.in'

function buildQrSvgPath(url: string) {
  const qr = QRCode.create(url, { errorCorrectionLevel: 'M' })
  const size = qr.modules.size
  let d = ''
  for (let row = 0; row < size; row += 1) {
    for (let col = 0; col < size; col += 1) {
      if (qr.modules.get(row, col)) {
        d += `M${col} ${row}h1v1h-1z`
      }
    }
  }
  return { size, d }
}

/**
 * ECLIPSE — Luxury watch-campaign aesthetic set in deep space (Native A3: 297 × 420 mm).
 * Deep black-navy (#05060F), gold foil (#8C6A2F -> #F6DFA0 -> #B8903F),
 * solid ivory (#F4EFE3) body copy, subtle deep violet (#2A1B55) eclipse corona.
 */
export function EclipsePoster({ data = devconPosterData, contact = '' }: EclipsePosterProps) {
  const customContact = contact.trim()
  const contactLine = customContact ? `${customContact} · ${OFFICIAL_EMAIL}` : OFFICIAL_EMAIL
  const qr = useMemo(() => buildQrSvgPath(REGISTRATION_LINK), [])

  return (
    <article className="eclipse-poster" aria-label="DEVCON 2027 — Eclipse Poster">
      {/* Top 40% Deep-Space Eclipse Hero SVG */}
      <svg
        className="ec-hero-svg"
        viewBox="0 0 297 174"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <defs>
          {/* Gold foil linear gradients for vector typography & eclipse rim */}
          <linearGradient id="ec-gold-foil" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#8C6A2F" />
            <stop offset="28%" stopColor="#D7B262" />
            <stop offset="50%" stopColor="#F6DFA0" />
            <stop offset="74%" stopColor="#B8903F" />
            <stop offset="100%" stopColor="#8C6A2F" />
          </linearGradient>

          <linearGradient id="ec-crescent-gold" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#8C6A2F" stopOpacity="0" />
            <stop offset="18%" stopColor="#B8903F" stopOpacity="0.65" />
            <stop offset="48%" stopColor="#FFF7DA" stopOpacity="1" />
            <stop offset="62%" stopColor="#F6DFA0" stopOpacity="0.98" />
            <stop offset="86%" stopColor="#B8903F" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#8C6A2F" stopOpacity="0" />
          </linearGradient>

          {/* Outer violet corona fading smoothly into #05060F */}
          <radialGradient id="ec-corona-violet" cx="52%" cy="54%" r="50%">
            <stop offset="0%" stopColor="#F6DFA0" stopOpacity="0.42" />
            <stop offset="22%" stopColor="#B8903F" stopOpacity="0.28" />
            <stop offset="46%" stopColor="#2A1B55" stopOpacity="0.68" />
            <stop offset="74%" stopColor="#2A1B55" stopOpacity="0.32" />
            <stop offset="100%" stopColor="#05060F" stopOpacity="0" />
          </radialGradient>

          {/* Tight intense gold-to-violet glow centered on the diamond-ring flare */}
          <radialGradient id="ec-flare-corona" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FFFDF2" stopOpacity="0.98" />
            <stop offset="14%" stopColor="#F6DFA0" stopOpacity="0.76" />
            <stop offset="38%" stopColor="#B8903F" stopOpacity="0.36" />
            <stop offset="68%" stopColor="#2A1B55" stopOpacity="0.36" />
            <stop offset="100%" stopColor="#05060F" stopOpacity="0" />
          </radialGradient>

          {/* Hairline orbit gradient crossing the whole width */}
          <linearGradient id="ec-orbit-line" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#8C6A2F" stopOpacity="0.18" />
            <stop offset="28%" stopColor="#F6DFA0" stopOpacity="0.48" />
            <stop offset="56%" stopColor="#F6DFA0" stopOpacity="0.72" />
            <stop offset="82%" stopColor="#B8903F" stopOpacity="0.36" />
            <stop offset="100%" stopColor="#8C6A2F" stopOpacity="0.14" />
          </linearGradient>

          <filter id="ec-blur-wide" x="-40%" y="-40%" width="180%" height="180%">
            <feGaussianBlur stdDeviation="5.5" />
          </filter>
          <filter id="ec-blur-rim" x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="1.8" />
          </filter>
        </defs>

        {/* Sparse, uneven stars in three sizes */}
        <g>
          {/* Micro pinpricks */}
          <g fill="#F4EFE3">
            <circle cx="19" cy="46" r="0.25" opacity="0.55" />
            <circle cx="42" cy="74" r="0.25" opacity="0.45" />
            <circle cx="33" cy="118" r="0.25" opacity="0.35" />
            <circle cx="244" cy="42" r="0.25" opacity="0.5" />
            <circle cx="276" cy="86" r="0.25" opacity="0.42" />
            <circle cx="262" cy="128" r="0.25" opacity="0.38" />
            <circle cx="222" cy="96" r="0.25" opacity="0.48" />
            <circle cx="71" cy="94" r="0.25" opacity="0.42" />
          </g>
          {/* Medium stars */}
          <g fill="#F6DFA0">
            <circle cx="28" cy="61" r="0.45" opacity="0.72" />
            <circle cx="56" cy="108" r="0.45" opacity="0.55" />
            <circle cx="258" cy="64" r="0.45" opacity="0.75" />
            <circle cx="238" cy="114" r="0.45" opacity="0.6" />
            <circle cx="282" cy="146" r="0.45" opacity="0.42" />
          </g>
          {/* Three sparse brighter stars */}
          <g fill="#F4EFE3">
            <circle cx="38" cy="92" r="0.72" opacity="0.78" />
            <circle cx="268" cy="52" r="0.75" opacity="0.82" />
            <circle cx="246" cy="138" r="0.7" opacity="0.64" />
          </g>
        </g>

        {/* Soft layered corona fading from gold into deep violet (#2A1B55) */}
        <ellipse cx="154" cy="86" rx="142" ry="76" fill="url(#ec-corona-violet)" />
        <circle cx="162" cy="97.2" r="52" fill="url(#ec-flare-corona)" />

        {/* One hairline orbit ring crossing the whole width behind the planet */}
        <ellipse
          cx="148.5"
          cy="44"
          rx="186"
          ry="44"
          transform="rotate(-6.5 148.5 44)"
          fill="none"
          stroke="url(#ec-orbit-line)"
          strokeWidth="0.34"
        />

        {/* Soft gold glow hugging exact lower rim of planet (cx=148.5, cy=-10, r=108) */}
        <path
          d="M 45.8 23.4 A 108 108 0 0 0 251.2 23.4"
          fill="none"
          stroke="url(#ec-crescent-gold)"
          strokeWidth="4.2"
          opacity="0.82"
          filter="url(#ec-blur-wide)"
        />
        <path
          d="M 55.0 44.0 A 108 108 0 0 0 242.0 44.0"
          fill="none"
          stroke="url(#ec-crescent-gold)"
          strokeWidth="1.8"
          opacity="0.96"
          filter="url(#ec-blur-rim)"
        />

        {/* Huge black planet, partly cut off by the top edge */}
        <circle cx="148.5" cy="-10" r="108" fill="#03040A" />

        {/* Crisp brilliant thin gold crescent hugging exact lower planet rim */}
        <path
          d="M 45.8 23.4 A 108 108 0 0 0 251.2 23.4 A 108.9 107.6 0 0 1 45.8 23.4 Z"
          fill="url(#ec-crescent-gold)"
        />
        <path
          d="M 103.0 87.9 A 108 108 0 0 0 212.5 77.2 A 108.4 107.0 0 0 1 103.0 87.9 Z"
          fill="#FFF8DF"
          opacity="0.95"
        />

        {/* Sharp diamond-ring starburst flare at brightest lower-rim point (162, 97.1) */}
        <g transform="translate(162 97.1)">
          <circle cx="0" cy="0" r="3.8" fill="#FFFDF4" opacity="0.96" filter="url(#ec-blur-rim)" />
          <path d="M -28 0 L -1.2 -0.45 L 0 -18 L 1.2 -0.45 L 28 0 L 1.2 0.45 L 0 18 L -1.2 0.45 Z" fill="#FFFDF4" opacity="0.94" />
          <path d="M -9.5 -9.5 L -0.4 -0.8 L 9.5 -9.5 L 0.8 0.4 L 9.5 9.5 L -0.4 0.8 L -9.5 9.5 L -0.8 -0.4 Z" fill="#F6DFA0" opacity="0.78" />
          <circle cx="0" cy="0" r="1.45" fill="#FFFFFF" />
        </g>
      </svg>

      <div className="ec-inner">
        {/* 1. Logos on small ivory tiles, department line opposite */}
        <header className="ec-masthead">
          <div className="ec-logos">
            <div className="ec-logo-tile">
              <img
                className="ec-logo-kgrcet"
                src={kgrcetLogo}
                alt="KG Reddy College of Engineering & Technology"
              />
            </div>
            <div className="ec-logo-tile">
              <img
                className="ec-logo-cseh"
                src={csehLogo}
                alt="Cybersecurity & Ethical Hacking Club"
              />
            </div>
          </div>
          <div className="ec-dept-meta">
            <strong>National Edition</strong> · {data.initiatingDepartment}
          </div>
        </header>

        {/* 2. Eclipse Cavity + DEVCON 2027 in gold foil just under the bright rim */}
        <div className="ec-eclipse-window" aria-hidden="true" />

        <section className="ec-hero-text" aria-label="Event title and dates">
          <p className="ec-eyebrow">{data.eyebrow}</p>
          <h1 className="ec-title">
            {data.eventName} {data.eventYear}
          </h1>

          {/* 3. Subtitle, dates, venue */}
          {data.description && (
            <p className="ec-subtitle">{data.description}</p>
          )}
          <p className="ec-dates">{data.datesHighlight}</p>
          <p className="ec-venue">
            <strong>Venue:</strong> {data.venue}
          </p>
        </section>

        {/* 4. Prize pool as second largest text on the page */}
        <section className="ec-prize-wrap" aria-label="Prize pool">
          <p className="ec-prize">
            <span className="ec-prize-rupee">₹</span>2,00,000 Prize Pool
          </p>
        </section>

        {/* 5. Student count (700+), fee, duration in one row split by gold hairlines */}
        <section className="ec-metrics-row" aria-label="Key event metrics">
          {data.metrics.map((metric) => (
            <div className="ec-metric-cell" key={metric.label}>
              <div className="ec-metric-val">
                {metric.value.startsWith('₹') ? (
                  <>
                    <span className="ec-metric-rupee">₹</span>
                    {metric.value.slice(1)}
                  </>
                ) : (
                  metric.value
                )}
              </div>
              <div className="ec-metric-label">{metric.label}</div>
              <div className="ec-metric-detail">{metric.detail}</div>
            </div>
          ))}
        </section>

        {/* 6. Three-day schedule in three aligned columns, no boxes */}
        <section className="ec-schedule" aria-label="Event Schedule">
          <div className="ec-section-head">
            <h2>Event Schedule</h2>
            <span className="ec-section-rule" aria-hidden="true" />
          </div>

          <div className="ec-schedule-cols">
            {data.schedule.map((entry) => (
              <div className="ec-day-col" key={entry.day}>
                <span className="ec-day-tag">{entry.day}</span>
                <span className="ec-day-date">{entry.weekdayDate}</span>
                <span className="ec-day-time">{entry.time}</span>
                <ul className="ec-day-items">
                  {entry.items.map((item) => (
                    <li key={item}>— {item}</li>
                  ))}
                </ul>
                {entry.food && (
                  <p className="ec-day-food">
                    <strong>Food</strong> · {entry.food}
                  </p>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* 7. Tracks on the left, organisers & eligibility on the right */}
        <section className="ec-lower-grid" aria-label="Challenge Tracks and Organizers">
          <div>
            <div className="ec-col-head">
              <h3>Challenge Tracks</h3>
              <span>0{data.tracks.length}</span>
            </div>
            <ol className="ec-tracks-list">
              {data.tracks.map((track, idx) => (
                <li className="ec-track-row" key={track}>
                  <span className="ec-track-num">{String(idx + 1).padStart(2, '0')}</span>
                  <span className="ec-track-name">{track}</span>
                </li>
              ))}
            </ol>
          </div>

          <div className="ec-org-col">
            <div className="ec-org-item">
              <h4>Organized By</h4>
              <p>{data.organizedBy}</p>
            </div>
            <div className="ec-org-item">
              <h4>In Collaboration With</h4>
              <p>{data.inCollaborationWith}</p>
            </div>
            <div className="ec-org-item">
              <h4>Initiating Department</h4>
              <p>{data.initiatingDepartment}</p>
            </div>
            <div className="ec-org-item">
              <h4>Eligibility</h4>
              <p>{data.eligibilityHeading}</p>
              <ul className="ec-elig-list">
                {data.eligibilityPoints.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* 8. QR (>= 45 mm) on ivory tile, website and contact */}
        <footer className="ec-footer">
          <div className="ec-qr-group">
            <div className="ec-qr-tile">
              <svg
                className="ec-qr-svg"
                viewBox={`0 0 ${qr.size} ${qr.size}`}
                shapeRendering="crispEdges"
                role="img"
                aria-label={`QR code for ${REGISTRATION_LINK}`}
              >
                <rect width={qr.size} height={qr.size} fill="#F4EFE3" />
                <path d={qr.d} fill="#05060F" />
              </svg>
            </div>
            <div className="ec-qr-copy">
              <p className="ec-scan-title">Scan to register</p>
              <span className="ec-reg-label">Register At</span>
              <p className="ec-reg-url">{data.registrationUrl}</p>
            </div>
          </div>

          <div className="ec-contact-block">
            <span className="ec-contact-label">Contact</span>
            <span className="ec-contact-val">{contactLine}</span>
          </div>
        </footer>
      </div>
    </article>
  )
}
