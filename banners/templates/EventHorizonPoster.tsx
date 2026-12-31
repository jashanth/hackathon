import kgrcetLogo from '../assets/kgrcet-logo.png'
import { devconPosterData } from '../data/eventPoster'
import type { PosterData } from '../data/eventPoster'
import '../styles/event-horizon.css'

export interface EventHorizonPosterProps {
  data?: PosterData
  contact?: string
}

/**
 * POSTER B — WHITE & PURPLE LUXURY (Editorial Orbit)
 * Clean luxury white-and-purple editorial poster with refined symmetrical
 * astrolabe/orbital linework framing DEVCON 2027, replacing the heavy black hole.
 */
export function EventHorizonPoster({ data = devconPosterData, contact = '' }: EventHorizonPosterProps) {
  const displayContact = contact.trim()

  return (
    <article className="horizon-poster" aria-label="DEVCON 2027 — White and Purple Luxury Poster">
      {/* Symmetrical fine-line orbital astrolabe geometry flanking the hero */}
      <svg
        className="horizon-ornament-svg"
        viewBox="0 0 210 297"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        {/* Left Orbital Arcs */}
        <g fill="none" stroke="#b89346" strokeWidth="0.24" opacity="0.72">
          <circle cx="-8" cy="59" r="38" />
          <circle cx="-5" cy="59" r="33.5" strokeOpacity="0.55" />
          <circle cx="-2" cy="59" r="29" stroke="#4d2280" strokeOpacity="0.22" />
          <circle cx="22" cy="59" r="8.5" strokeOpacity="0.65" />
          <circle cx="22" cy="59" r="4.4" stroke="#4d2280" strokeOpacity="0.32" />
          <line x1="6.5" y1="59" x2="38" y2="59" strokeOpacity="0.6" />
          <line x1="22" y1="43" x2="22" y2="75" strokeOpacity="0.45" />
          <circle cx="22" cy="59" r="1.35" fill="#b89346" stroke="none" />
        </g>

        {/* Right Orbital Arcs (exact mirror) */}
        <g fill="none" stroke="#b89346" strokeWidth="0.24" opacity="0.72">
          <circle cx="218" cy="59" r="38" />
          <circle cx="215" cy="59" r="33.5" strokeOpacity="0.55" />
          <circle cx="212" cy="59" r="29" stroke="#4d2280" strokeOpacity="0.22" />
          <circle cx="188" cy="59" r="8.5" strokeOpacity="0.65" />
          <circle cx="188" cy="59" r="4.4" stroke="#4d2280" strokeOpacity="0.32" />
          <line x1="172" y1="59" x2="203.5" y2="59" strokeOpacity="0.6" />
          <line x1="188" y1="43" x2="188" y2="75" strokeOpacity="0.45" />
          <circle cx="188" cy="59" r="1.35" fill="#b89346" stroke="none" />
        </g>

        {/* Quiet lower-hero horizontal axis hairlines */}
        <g stroke="#b89346" strokeWidth="0.2" opacity="0.45">
          <line x1="13.5" y1="88" x2="62" y2="88" />
          <line x1="148" y1="88" x2="196.5" y2="88" />
        </g>
      </svg>

      {/* Subtle Perimeter Border */}
      <div className="horizon-perimeter" aria-hidden="true" />

      <div className="horizon-inner">
        {/* 1. Institutional Masthead */}
        <header className="horizon-topbar">
          <div className="horizon-logo-wrap">
            <img src={kgrcetLogo} alt="KG Reddy College of Engineering & Technology" />
          </div>
          <div className="horizon-topbar-meta">
            <span className="horizon-topbar-tag">National Edition · 2027</span>
            <span className="horizon-topbar-dept">{data.initiatingDepartment}</span>
          </div>
        </header>

        {/* 2. Centered Luxury Hero */}
        <section className="horizon-hero">
          <p className="horizon-eyebrow">
            <span className="horizon-eyebrow-dot" aria-hidden="true" />
            <span>{data.eyebrow}</span>
            <span className="horizon-eyebrow-dot" aria-hidden="true" />
          </p>

          <h1 className="horizon-wordmark">
            <span className="horizon-wordmark-dev">DEV</span>
            <span className="horizon-wordmark-con">CON</span>
          </h1>
          <div className="horizon-year">{data.eventYear}</div>
          {data.description && (
            <p className="horizon-description">{data.description}</p>
          )}

          <div className="horizon-date-pill">{data.datesHighlight}</div>
        </section>

        <p className="horizon-venue">
          <strong>Venue</strong>
          <span className="horizon-venue-sep" aria-hidden="true">·</span>
          <span>{data.venue}</span>
        </p>

        {/* 3. Framed 3-Column Metrics Bar */}
        <section className="horizon-metrics-frame" aria-label="Key Event Parameters">
          <div className="horizon-metrics-grid">
            {data.metrics.map((metric) => (
              <div className="horizon-metric-card" key={metric.label}>
                <span className="horizon-metric-val">{metric.value}</span>
                <span className="horizon-metric-lbl">{metric.label}</span>
                <span className="horizon-metric-detail">{metric.detail}</span>
              </div>
            ))}
          </div>
        </section>

        {/* 4. Two-Column Middle: Event Schedule | Challenge Tracks */}
        <section className="horizon-middle-grid" aria-label="Schedule and Challenge Tracks">
          <div className="horizon-schedule-col">
            <h2 className="horizon-col-head">
              Event Schedule
              <span>3 Days</span>
            </h2>

            <div className="horizon-schedule-stack">
              {data.schedule.map((entry, idx) => (
                <div className="horizon-day-block" key={entry.day}>
                  <div className="horizon-day-title">Day 0{idx + 1}</div>
                  <div className="horizon-day-meta">
                    {entry.weekdayDate} · {entry.time}
                  </div>
                  <ul className="horizon-day-list">
                    {entry.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                    {entry.food && (
                      <li className="horizon-day-food">Food: {entry.food}</li>
                    )}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          <div className="horizon-tracks-col">
            <h2 className="horizon-col-head">
              Challenge Tracks
              <span>0{data.tracks.length}</span>
            </h2>

            <ol className="horizon-tracks-list">
              {data.tracks.map((track, idx) => (
                <li className="horizon-track-row" key={track}>
                  <span className="horizon-track-num">{String(idx + 1).padStart(2, '0')}</span>
                  <span className="horizon-track-title">{track}</span>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* 5. Four-Column Horizontal Organization & Eligibility Strip */}
        <section className="horizon-org-strip" aria-label="Organizers and Eligibility">
          <div className="horizon-org-cell">
            <h3>Organized By</h3>
            <p><strong>{data.organizedBy}</strong></p>
          </div>

          <div className="horizon-org-cell">
            <h3>In Collaboration With</h3>
            <p><strong>{data.inCollaborationWith}</strong></p>
          </div>

          <div className="horizon-org-cell">
            <h3>Initiating Department</h3>
            <p>{data.initiatingDepartment}</p>
          </div>

          <div className="horizon-org-cell">
            <h3>Eligibility</h3>
            <p>{data.eligibilityHeading}</p>
            <ul className="horizon-elig-points">
              {data.eligibilityPoints.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </div>
        </section>

        {/* 6. Framed Luxury Footer Bar */}
        <footer className="horizon-footer-frame">
          <div className="horizon-footer-left">
            <span className="horizon-footer-label">Register At</span>
            <span className="horizon-footer-pill">{data.registrationUrl}</span>
          </div>

          <div className="horizon-footer-right">
            <span className="horizon-footer-label">Contact</span>
            {displayContact ? (
              <span className="horizon-footer-contact">{displayContact}</span>
            ) : (
              <span className="horizon-footer-line" aria-label="Contact placeholder" />
            )}
          </div>
        </footer>
      </div>
    </article>
  )
}
