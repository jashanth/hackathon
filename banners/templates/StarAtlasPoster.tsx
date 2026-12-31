import { useMemo } from 'react'
import QRCode from 'qrcode'
import kgrcetLogo from '../assets/kgrcet-logo.png'
import csehLogo from '../assets/cseh-club-logo.png'
import { devconPosterData } from '../data/eventPoster'
import type { PosterData } from '../data/eventPoster'
import '../styles/star-atlas.css'

export interface StarAtlasPosterProps {
  data?: PosterData
  contact?: string
}

const REGISTRATION_LINK = 'https://hackathon.cybersec-kgrcet.com'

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
 * STAR ATLAS — Vintage Astronomy Chart Poster (Native A3: 297 × 420 mm).
 * Uses ALL copy from the Original poster template with a warm ivory (#F7F2E7),
 * ink blue (#14284B), and copper (#A8622D) celestial-chart layout.
 * Celestial globe & constellation art sits strictly behind the title zone only.
 */
export function StarAtlasPoster({ data = devconPosterData, contact = '' }: StarAtlasPosterProps) {
  const displayContact = contact.trim()
  const qr = useMemo(() => buildQrSvgPath(REGISTRATION_LINK), [])

  return (
    <article className="star-atlas-poster" aria-label="DEVCON 2027 — Star Atlas Poster">
      {/* Inline SVG: half celestial globe & fine constellation lines strictly behind the title zone */}
      <svg
        className="sa-celestial-art"
        viewBox="0 0 297 99"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        {/* Half celestial globe emerging from the top horizon behind the title */}
        <g fill="none">
          {/* Outer graduation rings & degree ticks */}
          <circle cx="148.5" cy="8" r="88" stroke="#14284B" strokeWidth="0.35" opacity="0.28" />
          <circle cx="148.5" cy="8" r="82" stroke="#A8622D" strokeWidth="0.3" opacity="0.38" />
          <circle cx="148.5" cy="8" r="76" stroke="#14284B" strokeWidth="0.25" strokeDasharray="1.8 2.2" opacity="0.24" />

          {/* Meridian arcs */}
          <ellipse cx="148.5" cy="8" rx="64" ry="82" stroke="#14284B" strokeWidth="0.24" opacity="0.18" />
          <ellipse cx="148.5" cy="8" rx="42" ry="82" stroke="#14284B" strokeWidth="0.24" opacity="0.18" />
          <ellipse cx="148.5" cy="8" rx="20" ry="82" stroke="#14284B" strokeWidth="0.24" opacity="0.18" />
          <line x1="148.5" y1="0" x2="148.5" y2="96" stroke="#A8622D" strokeWidth="0.26" opacity="0.28" />

          {/* Parallel latitude arcs */}
          <path d="M67 26 Q148.5 50 230 26" stroke="#14284B" strokeWidth="0.24" opacity="0.2" />
          <path d="M77 50 Q148.5 70 220 50" stroke="#14284B" strokeWidth="0.24" opacity="0.2" />
          <path d="M98 72 Q148.5 86 199 72" stroke="#A8622D" strokeWidth="0.26" opacity="0.24" />

          {/* Inclined ecliptic ring */}
          <ellipse
            cx="148.5"
            cy="12"
            rx="104"
            ry="28"
            transform="rotate(-8 148.5 12)"
            stroke="#A8622D"
            strokeWidth="0.32"
            strokeDasharray="2.2 2.2"
            opacity="0.35"
          />
        </g>

        {/* Left constellation chart lines & star bearings (framing left of DEVCON) */}
        <g stroke="#A8622D" strokeWidth="0.28" fill="none" opacity="0.48">
          <polyline points="16,38 36,52 54,44 68,66 48,84 22,76" />
          <line x1="36" y1="52" x2="22" y2="76" strokeDasharray="1.2 1.6" />
          <polyline points="68,66 90,82" />
        </g>
        <g fill="#14284B" opacity="0.58">
          <circle cx="16" cy="38" r="0.9" />
          <circle cx="36" cy="52" r="1.25" fill="#A8622D" />
          <circle cx="54" cy="44" r="0.95" />
          <circle cx="68" cy="66" r="1.25" />
          <circle cx="48" cy="84" r="0.9" />
          <circle cx="22" cy="76" r="1.05" fill="#A8622D" />
          <circle cx="90" cy="82" r="0.85" />
        </g>

        {/* Right constellation chart lines & star bearings (framing right of 2027) */}
        <g stroke="#A8622D" strokeWidth="0.28" fill="none" opacity="0.48">
          <polyline points="280,38 260,52 242,44 232,68 250,86 276,74" />
          <line x1="260" y1="52" x2="276" y2="74" strokeDasharray="1.2 1.6" />
          <polyline points="232,68 214,84" />
        </g>
        <g fill="#14284B" opacity="0.58">
          <circle cx="280" cy="38" r="0.95" />
          <circle cx="260" cy="52" r="1.25" fill="#A8622D" />
          <circle cx="242" cy="44" r="0.9" />
          <circle cx="232" cy="68" r="1.2" />
          <circle cx="250" cy="86" r="0.9" />
          <circle cx="276" cy="74" r="1.05" fill="#A8622D" />
          <circle cx="214" cy="84" r="0.85" />
        </g>
      </svg>

      {/* Vintage Chart Double Hairline Border */}
      <div className="sa-chart-border" aria-hidden="true" />

      <div className="sa-inner">
        {/* 1. Logos + National Edition · Department of Computer Science and Engineering */}
        <header className="sa-masthead">
          <div className="sa-logos">
            <img
              className="sa-logo-kgrcet"
              src={kgrcetLogo}
              alt="KG Reddy College of Engineering & Technology"
            />
            <img
              className="sa-logo-cseh"
              src={csehLogo}
              alt="Cybersecurity & Ethical Hacking Club"
            />
          </div>
          <div className="sa-masthead-meta">
            <strong>National Edition</strong> · {data.initiatingDepartment}
          </div>
        </header>

        {/* 2. KGRCET · Presents, DEVCON 2027, National-Level Hackathon · 2027 */}
        <section className="sa-title-zone" aria-label="Event title">
          <p className="sa-eyebrow">{data.eyebrow}</p>
          <h1 className="sa-title">
            <span className="sa-title-main">{data.eventName}</span>
            <span className="sa-title-year">{data.eventYear}</span>
          </h1>
          {data.description && (
            <p className="sa-description">{data.description}</p>
          )}
        </section>

        {/* 3. Dates and full venue */}
        <section className="sa-date-venue" aria-label="Dates and venue">
          <p className="sa-dates">{data.datesHighlight}</p>
          <p className="sa-venue">
            <strong>Venue:</strong> {data.venue}
          </p>
        </section>

        {/* 4. Prize line */}
        <section className="sa-prize-row" aria-label="Prize pool">
          <p className="sa-prize">
            <span className="sa-rupee">₹</span>2,00,000 Prize Pool
          </p>
        </section>

        {/* 5. Metrics strip (all 3 metrics from Original, no boxes) */}
        <section className="sa-metrics-strip" aria-label="Key event parameters">
          {data.metrics.map((item) => (
            <div className="sa-metric-item" key={item.label}>
              <div className="sa-metric-val">
                {item.value.startsWith('₹') ? (
                  <>
                    <span className="sa-rupee-sm">₹</span>
                    {item.value.slice(1)}
                  </>
                ) : (
                  item.value
                )}
              </div>
              <div className="sa-metric-label">{item.label}</div>
              <div className="sa-metric-detail">{item.detail}</div>
            </div>
          ))}
        </section>

        {/* 6. Event Schedule as ONE joined constellation timeline */}
        <section className="sa-schedule" aria-label="Event Schedule">
          <div className="sa-section-head">
            <h2>Event Schedule</h2>
            <span className="sa-section-rule" aria-hidden="true" />
          </div>

          <div className="sa-constellation-track">
            <span className="sa-constellation-line" aria-hidden="true" />
            {data.schedule.map((entry) => (
              <div className="sa-day-node" key={entry.day}>
                <span className="sa-star-marker" aria-hidden="true">
                  <svg viewBox="0 0 16 16">
                    <path
                      d="M8 0.5 L9.7 6.3 L15.5 8 L9.7 9.7 L8 15.5 L6.3 9.7 L0.5 8 L6.3 6.3 Z"
                      fill="#A8622D"
                    />
                    <circle cx="8" cy="8" r="1.4" fill="#F7F2E7" />
                  </svg>
                </span>
                <span className="sa-day-label">{entry.day}</span>
                <span className="sa-day-date">{entry.weekdayDate}</span>
                <span className="sa-day-time">{entry.time}</span>
                <ul className="sa-day-items">
                  {entry.items.map((item) => (
                    <li key={item}>— {item}</li>
                  ))}
                </ul>
                {entry.food && (
                  <p className="sa-day-food">
                    <strong>Food</strong> · {entry.food}
                  </p>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* 7. Two Columns: Challenge Tracks | Organizers & Eligibility */}
        <section className="sa-two-col" aria-label="Challenge Tracks and Organizers">
          <div>
            <div className="sa-col-head">
              <h3>Challenge Tracks</h3>
              <span>0{data.tracks.length}</span>
            </div>
            <ol className="sa-tracks-list">
              {data.tracks.map((track, idx) => (
                <li className="sa-track-row" key={track}>
                  <span className="sa-track-num">{String(idx + 1).padStart(2, '0')}</span>
                  <span className="sa-track-name">{track}</span>
                </li>
              ))}
            </ol>
          </div>

          <div className="sa-org-col">
            <div className="sa-org-item">
              <h4>Organized By</h4>
              <p>{data.organizedBy}</p>
            </div>
            <div className="sa-org-item">
              <h4>In Collaboration With</h4>
              <p>{data.inCollaborationWith}</p>
            </div>
            <div className="sa-org-item">
              <h4>Initiating Department</h4>
              <p>{data.initiatingDepartment}</p>
            </div>
            <div className="sa-org-item">
              <h4>Eligibility</h4>
              <p>{data.eligibilityHeading}</p>
              <ul className="sa-elig-list">
                {data.eligibilityPoints.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* 8. Bottom: QR (>= 45 mm), Scan to register, URL, and Contact */}
        <footer className="sa-footer">
          <div className="sa-qr-group">
            <div className="sa-qr-box">
              <svg
                className="sa-qr-svg"
                viewBox={`0 0 ${qr.size} ${qr.size}`}
                shapeRendering="crispEdges"
                role="img"
                aria-label={`QR code for ${REGISTRATION_LINK}`}
              >
                <rect width={qr.size} height={qr.size} fill="#FFFFFF" />
                <path d={qr.d} fill="#14284B" />
              </svg>
            </div>
            <div className="sa-qr-copy">
              <p className="sa-scan-title">Scan to register</p>
              <span className="sa-reg-label">Register At</span>
              <p className="sa-reg-url">{data.registrationUrl}</p>
            </div>
          </div>

          <div className="sa-contact-block">
            <span className="sa-contact-label">Contact</span>
            {displayContact ? (
              <span className="sa-contact-val">{displayContact}</span>
            ) : (
              <span className="sa-contact-rule" aria-label="Contact placeholder" />
            )}
          </div>
        </footer>
      </div>
    </article>
  )
}
