import kgrcetLogo from '../assets/kgrcet-logo.png'
import { devconPosterData } from '../data/eventPoster'
import type { PosterData } from '../data/eventPoster'

export interface DevconPosterProps {
  data?: PosterData
  contact?: string
}

/**
 * Editorial, print-ready DEVCON 2027 event poster.
 * Uses only the official KGRCET institutional logo and represents the three
 * participating student clubs through structured typography.
 */
export function DevconPoster({ data = devconPosterData, contact = '' }: DevconPosterProps) {
  const displayContact = contact.trim()

  return (
    <article className="devcon-poster" aria-label="DEVCON 2027 Official Event Poster">
      {/* Subtle architectural double hairline frame & corner registration ticks */}
      <div className="poster-frame" aria-hidden="true">
        <span className="poster-tick tl" />
        <span className="poster-tick tr" />
        <span className="poster-tick bl" />
        <span className="poster-tick br" />
      </div>

      <div className="poster-inner">
        {/* Institutional Masthead */}
        <header className="poster-masthead">
          <div className="poster-logo-plaque">
            <img
              src={kgrcetLogo}
              alt="KG Reddy College of Engineering & Technology"
            />
          </div>
          <div className="poster-masthead-meta">
            <span className="poster-meta-kicker">National Edition</span>
            <span className="poster-meta-dept">{data.initiatingDepartment}</span>
          </div>
        </header>

        {/* Hero Title & Event Identity */}
        <section className="poster-hero">
          <p className="poster-eyebrow">{data.eyebrow}</p>

          <div className="poster-wordmark-wrap">
            <h1 className="poster-wordmark">
              <span className="poster-wordmark-main">{data.eventName}</span>
              <span className="poster-wordmark-year">{data.eventYear}</span>
            </h1>
          </div>

          {data.description && (
            <p className="poster-description">{data.description}</p>
          )}

          <div className="poster-date-bar">
            <span className="poster-date-text">{data.datesHighlight}</span>
          </div>
        </section>

        <p className="poster-venue">
          <span className="poster-venue-label">Venue</span>
          <span className="poster-venue-sep" aria-hidden="true">·</span>
          <span>{data.venue}</span>
        </p>

        {/* Joined Key Parameters Bar (mirrors site's .metrics-row) */}
        <section className="poster-metrics" aria-label="Key Event Parameters">
          {data.metrics.map((item) => (
            <div className="poster-metric-cell" key={item.label}>
              <div className="poster-metric-value">{item.value}</div>
              <div className="poster-metric-label">{item.label}</div>
              <div className="poster-metric-detail">{item.detail}</div>
            </div>
          ))}
        </section>

        {/* Event Schedule */}
        <section className="poster-schedule-section" aria-label="Event Schedule">
          <div className="poster-section-head">
            <h2>Event Schedule</h2>
            <span className="poster-section-rule" aria-hidden="true" />
          </div>

          <div className="poster-schedule-grid">
            {data.schedule.map((entry) => (
              <div className="poster-day-col" key={entry.day}>
                <div className="poster-day-header">
                  <span className="poster-day-label">{entry.day}</span>
                  <span className="poster-day-date">{entry.weekdayDate}</span>
                </div>

                <div className="poster-day-time">{entry.time}</div>

                <ul className="poster-day-list">
                  {entry.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>

                {entry.food && (
                  <div className="poster-day-food">
                    <span className="poster-food-tag">Food</span>
                    <span>{entry.food}</span>
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* Lower Split: Organizational Hierarchy & Eligibility | Challenge Tracks */}
        <section className="poster-lower-grid" aria-label="Organizers and Tracks">
          <div className="poster-info-col">
            <div className="poster-info-block">
              <h3>Organized By</h3>
              <p className="poster-org-primary">{data.organizedBy}</p>
            </div>

            <div className="poster-info-block">
              <h3>In Collaboration With</h3>
              <p className="poster-org-secondary">{data.inCollaborationWith}</p>
            </div>

            <div className="poster-info-block">
              <h3>Initiating Department</h3>
              <p>{data.initiatingDepartment}</p>
            </div>

            <div className="poster-info-divider" aria-hidden="true" />

            <div className="poster-info-block">
              <h3>Eligibility</h3>
              <p className="poster-eligibility-lead">{data.eligibilityHeading}</p>
              <ul className="poster-eligibility-list">
                {data.eligibilityPoints.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </div>
          </div>

          <div className="poster-tracks-col">
            <div className="poster-tracks-head">
              <h3>Challenge Tracks</h3>
              <span className="poster-tracks-count">0{data.tracks.length}</span>
            </div>

            <ol className="poster-tracks-ledger">
              {data.tracks.map((track, idx) => (
                <li className="poster-track-row" key={track}>
                  <span className="poster-track-num">{String(idx + 1).padStart(2, '0')}</span>
                  <span className="poster-track-title">{track}</span>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Registration & Contact Footer */}
        <footer className="poster-footer">
          <div className="poster-footer-block">
            <span className="poster-footer-label">Register At</span>
            <span className="poster-footer-url">{data.registrationUrl}</span>
          </div>

          <div className="poster-footer-block is-right">
            <span className="poster-footer-label">Contact</span>
            {displayContact ? (
              <span className="poster-footer-contact">{displayContact}</span>
            ) : (
              <span className="poster-footer-line" aria-label="Contact placeholder" />
            )}
          </div>
        </footer>
      </div>
    </article>
  )
}
