import kgrcetLogo from '../assets/kgrcet-logo.png'
import { devconPosterData } from '../data/eventPoster'
import type { PosterData } from '../data/eventPoster'
import '../styles/cosmic-orbit.css'

export interface CosmicOrbitPosterProps {
  data?: PosterData
  contact?: string
}

/**
 * POSTER A — COSMIC ORBIT (Direction A: Dark Luxury)
 * Features a monumental layered ringed planet as the hero centerpiece,
 * rendered purely with crisp inline vector graphics, gradients, and masks.
 */
export function CosmicOrbitPoster({ data = devconPosterData, contact = '' }: CosmicOrbitPosterProps) {
  const displayContact = contact.trim()

  return (
    <article className="cosmic-poster" aria-label="DEVCON 2027 — Cosmic Orbit Poster">
      {/* Full-bleed atmospheric backdrop & monumental ringed planet */}
      <svg
        className="cosmic-backdrop-svg"
        viewBox="0 0 210 297"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        <defs>
          {/* Planet Sphere Body Gradient (upper-left lit into deep midnight terminator) */}
          <radialGradient id="co-sphere-base" cx="34%" cy="28%" r="74%">
            <stop offset="0%" stopColor="#6c49a8" />
            <stop offset="28%" stopColor="#352063" />
            <stop offset="58%" stopColor="#171236" />
            <stop offset="86%" stopColor="#08081c" />
            <stop offset="100%" stopColor="#04040d" />
          </radialGradient>

          {/* Subtle champagne sunlit crescent rim */}
          <radialGradient id="co-sunlit-rim" cx="24%" cy="22%" r="58%">
            <stop offset="0%" stopColor="#f6e7c2" stopOpacity="0.48" />
            <stop offset="32%" stopColor="#b08be8" stopOpacity="0.26" />
            <stop offset="68%" stopColor="#3b2069" stopOpacity="0" />
          </radialGradient>

          {/* Terminator shadow across lower-right hemisphere */}
          <radialGradient id="co-terminator" cx="76%" cy="74%" r="66%">
            <stop offset="0%" stopColor="#02030a" stopOpacity="0.94" />
            <stop offset="48%" stopColor="#040511" stopOpacity="0.72" />
            <stop offset="78%" stopColor="#07081a" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#07081a" stopOpacity="0" />
          </radialGradient>

          {/* Atmospheric outer halo */}
          <radialGradient id="co-atmo-halo" cx="50%" cy="50%" r="50%">
            <stop offset="56%" stopColor="#5e3aa8" stopOpacity="0.42" />
            <stop offset="72%" stopColor="#301e68" stopOpacity="0.2" />
            <stop offset="88%" stopColor="#1b1240" stopOpacity="0.06" />
            <stop offset="100%" stopColor="#050613" stopOpacity="0" />
          </radialGradient>

          {/* Soft champagne glow along outer ring */}
          <linearGradient id="co-ring-gold" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#8d6b30" stopOpacity="0.05" />
            <stop offset="18%" stopColor="#dfc082" stopOpacity="0.72" />
            <stop offset="46%" stopColor="#f8ebd0" stopOpacity="0.88" />
            <stop offset="72%" stopColor="#b388cf" stopOpacity="0.62" />
            <stop offset="92%" stopColor="#734ca8" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#462d73" stopOpacity="0.04" />
          </linearGradient>

          <linearGradient id="co-ring-violet" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#4e2e82" stopOpacity="0.04" />
            <stop offset="22%" stopColor="#9d7be0" stopOpacity="0.54" />
            <stop offset="52%" stopColor="#dfc082" stopOpacity="0.44" />
            <stop offset="80%" stopColor="#6c45a8" stopOpacity="0.48" />
            <stop offset="100%" stopColor="#2f1a55" stopOpacity="0.02" />
          </linearGradient>

          {/* Clip for planet sphere surface */}
          <clipPath id="co-planet-clip">
            <circle cx="105" cy="76" r="30.5" />
          </clipPath>

          {/* Clip for BACK half of tilted rings (upper half in rotated ring space) */}
          <clipPath id="co-ring-back-clip">
            <rect x="-120" y="-42" width="240" height="42" />
          </clipPath>

          {/* Clip for FRONT half of tilted rings (lower half in rotated ring space) */}
          <clipPath id="co-ring-front-clip">
            <rect x="-120" y="0" width="240" height="42" />
          </clipPath>

          {/* Subtle blur filter for cloud strata & glow */}
          <filter id="co-soft" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="1.4" />
          </filter>
          <filter id="co-glow" x="-35%" y="-35%" width="170%" height="170%">
            <feGaussianBlur stdDeviation="3.4" />
          </filter>
        </defs>

        {/* Subtle restrained starfield */}
        <g fill="#f6efe2">
          <circle cx="22" cy="36" r="0.32" opacity="0.55" />
          <circle cx="38" cy="54" r="0.22" opacity="0.42" />
          <circle cx="18" cy="84" r="0.28" opacity="0.38" />
          <circle cx="52" cy="24" r="0.26" opacity="0.45" />
          <circle cx="164" cy="28" r="0.3" opacity="0.52" />
          <circle cx="188" cy="46" r="0.24" opacity="0.45" />
          <circle cx="192" cy="78" r="0.34" opacity="0.4" />
          <circle cx="174" cy="96" r="0.22" opacity="0.36" />
          <circle cx="34" cy="112" r="0.24" opacity="0.32" />
          <circle cx="152" cy="120" r="0.28" opacity="0.3" />
          <circle cx="24" cy="186" r="0.22" opacity="0.24" />
          <circle cx="194" cy="212" r="0.26" opacity="0.24" />
          <circle cx="64" cy="276" r="0.2" opacity="0.25" />
          <circle cx="182" cy="264" r="0.24" opacity="0.28" />
        </g>

        {/* Precision orbital hairline circles behind planet */}
        <g fill="none" stroke="#dfc082" strokeWidth="0.16" opacity="0.22">
          <circle cx="105" cy="76" r="46" strokeDasharray="1.4 2.2" />
          <circle cx="105" cy="76" r="64" opacity="0.55" />
          <line x1="16" y1="76" x2="194" y2="76" opacity="0.32" />
        </g>

        {/* Atmospheric outer glow halo */}
        <circle cx="105" cy="76" r="48" fill="url(#co-atmo-halo)" />

        {/* BACK RING SYSTEM (drawn behind planet sphere) */}
        <g transform="translate(105 76) rotate(-13)" clipPath="url(#co-ring-back-clip)">
          {/* Soft bloom beneath ring plane */}
          <ellipse cx="0" cy="0" rx="76" ry="14" fill="none" stroke="#7f59c4" strokeWidth="6" opacity="0.18" filter="url(#co-glow)" />
          {/* Outer delicate ring */}
          <ellipse cx="0" cy="0" rx="90" ry="16.8" fill="none" stroke="url(#co-ring-gold)" strokeWidth="1.2" opacity="0.58" />
          {/* Primary A-ring broad band */}
          <ellipse cx="0" cy="0" rx="81" ry="15.1" fill="none" stroke="url(#co-ring-violet)" strokeWidth="5.4" opacity="0.65" />
          <ellipse cx="0" cy="0" rx="77.5" ry="14.4" fill="none" stroke="url(#co-ring-gold)" strokeWidth="0.65" opacity="0.82" />
          {/* Cassini-style dark gap created naturally by spacing */}
          {/* Inner luminous B-ring */}
          <ellipse cx="0" cy="0" rx="64" ry="12" fill="none" stroke="url(#co-ring-gold)" strokeWidth="6.2" opacity="0.72" />
          <ellipse cx="0" cy="0" rx="59" ry="11" fill="none" stroke="#f6e7c2" strokeWidth="0.45" opacity="0.68" />
          {/* Innermost crepe ring */}
          <ellipse cx="0" cy="0" rx="49" ry="9.1" fill="none" stroke="url(#co-ring-violet)" strokeWidth="3.2" opacity="0.42" />
        </g>

        {/* PLANET SPHERE */}
        <g>
          {/* Sphere base */}
          <circle cx="105" cy="76" r="30.5" fill="url(#co-sphere-base)" />

          {/* Procedural latitude cloud strata clipped inside planet sphere */}
          <g clipPath="url(#co-planet-clip)" transform="rotate(-13 105 76)">
            <g filter="url(#co-soft)" opacity="0.62">
              <ellipse cx="105" cy="54" rx="38" ry="5.2" fill="#8b6ad1" opacity="0.45" />
              <ellipse cx="103" cy="61" rx="40" ry="3.8" fill="#dfc082" opacity="0.34" />
              <ellipse cx="106" cy="67" rx="42" ry="4.4" fill="#4b2c86" opacity="0.55" />
              <ellipse cx="102" cy="73.5" rx="42" ry="3.2" fill="#f5e6c4" opacity="0.28" />
              <ellipse cx="107" cy="80" rx="44" ry="4.8" fill="#2c1c5a" opacity="0.65" />
              <ellipse cx="104" cy="86.5" rx="42" ry="3.6" fill="#6f48a8" opacity="0.36" />
              <ellipse cx="106" cy="94" rx="40" ry="5.5" fill="#1b143b" opacity="0.72" />
            </g>

            {/* Fine atmospheric shear lines */}
            <g fill="none" stroke="#f6e7c2" strokeWidth="0.22" opacity="0.22">
              <path d="M70 59 Q105 63 140 58" />
              <path d="M68 68 Q105 72 142 66.5" />
              <path d="M70 79 Q105 83 140 77.5" />
            </g>

            {/* Subtle ring shadow band falling across planet equator */}
            <path d="M68 74.5 Q105 81.5 142 74.5 L142 82.2 Q105 88.5 68 81.5 Z" fill="#03040e" opacity="0.48" filter="url(#co-soft)" />
          </g>

          {/* Upper-left sunlit atmospheric scattering rim */}
          <circle cx="105" cy="76" r="30.5" fill="url(#co-sunlit-rim)" />

          {/* Lower-right terminator shadow */}
          <circle cx="105" cy="76" r="30.5" fill="url(#co-terminator)" />

          {/* Ultra-crisp backlit atmospheric edge highlight */}
          <path
            d="M80.5 58.2 A30.5 30.5 0 0 1 124.2 52.3"
            fill="none"
            stroke="#f6e7c2"
            strokeWidth="0.55"
            opacity="0.72"
            filter="url(#co-soft)"
          />
          <circle cx="105" cy="76" r="30.5" fill="none" stroke="#dfc082" strokeWidth="0.2" opacity="0.3" />
        </g>

        {/* FRONT RING SYSTEM (drawn over planet equator for true 3D depth) */}
        <g transform="translate(105 76) rotate(-13)" clipPath="url(#co-ring-front-clip)">
          <ellipse cx="0" cy="0" rx="76" ry="14" fill="none" stroke="#dfc082" strokeWidth="4.6" opacity="0.16" filter="url(#co-glow)" />
          <ellipse cx="0" cy="0" rx="90" ry="16.8" fill="none" stroke="url(#co-ring-gold)" strokeWidth="1.35" opacity="0.68" />
          <ellipse cx="0" cy="0" rx="81" ry="15.1" fill="none" stroke="url(#co-ring-violet)" strokeWidth="5.8" opacity="0.78" />
          <ellipse cx="0" cy="0" rx="77.5" ry="14.4" fill="none" stroke="url(#co-ring-gold)" strokeWidth="0.7" opacity="0.92" />
          <ellipse cx="0" cy="0" rx="64" ry="12" fill="none" stroke="url(#co-ring-gold)" strokeWidth="6.4" opacity="0.82" />
          <ellipse cx="0" cy="0" rx="59" ry="11" fill="none" stroke="#f8ebd0" strokeWidth="0.5" opacity="0.82" />
          <ellipse cx="0" cy="0" rx="49" ry="9.1" fill="none" stroke="url(#co-ring-violet)" strokeWidth="3.4" opacity="0.5" />
          {/* Shadow cast by the planet onto the rear-right inner ring edge */}
        </g>

        {/* Delicate diagonal motion pointer guiding the eye toward DEVCON */}
        <g fill="none" stroke="#dfc082" strokeWidth="0.18" opacity="0.36">
          <line x1="105" y1="108" x2="105" y2="117" />
          <circle cx="105" cy="117.5" r="0.65" fill="#dfc082" stroke="none" />
        </g>
      </svg>

      {/* Perimeter Hairline Frame */}
      <div className="cosmic-frame" aria-hidden="true">
        <span className="cosmic-corner tl" />
        <span className="cosmic-corner tr" />
        <span className="cosmic-corner bl" />
        <span className="cosmic-corner br" />
      </div>

      {/* Editorial Content Arranged Around the Ringed Planet */}
      <div className="cosmic-inner">
        {/* 1. Institutional Masthead */}
        <header className="cosmic-masthead">
          <div className="cosmic-logo-plaque">
            <img src={kgrcetLogo} alt="KG Reddy College of Engineering & Technology" />
          </div>
          <div className="cosmic-masthead-meta">
            <span className="cosmic-meta-tag">National Edition · 2027</span>
            <span className="cosmic-meta-dept">{data.initiatingDepartment}</span>
          </div>
        </header>

        {/* 2. Hero Zone (Planet shines across upper cavity, title locks beneath) */}
        <section className="cosmic-hero-zone">
          <p className="cosmic-eyebrow">{data.eyebrow}</p>

          <div className="cosmic-planet-window" aria-hidden="true">
            <div className="cosmic-axis-note left">
              <strong>11–13 MAR</strong>
              <span>Hyderabad</span>
            </div>
            <div className="cosmic-axis-note right">
              <strong>05 Tracks</strong>
              <span>700+ Builders</span>
            </div>
          </div>

          <div className="cosmic-title-block">
            <h1 className="cosmic-title">
              <span className="cosmic-title-main">{data.eventName}</span>
              <span className="cosmic-title-year">{data.eventYear}</span>
            </h1>
            {data.description && (
              <p className="cosmic-description">{data.description}</p>
            )}

            <div className="cosmic-date-venue">
              <div className="cosmic-date-strip">{data.datesHighlight}</div>
            </div>
          </div>
        </section>

        <p className="cosmic-venue">
          <strong>Venue</strong>
          <span className="cosmic-venue-sep" aria-hidden="true">·</span>
          <span>{data.venue}</span>
        </p>

        {/* 3. Key Telemetry Strip */}
        <section className="cosmic-telemetry" aria-label="Key Event Parameters">
          {data.metrics.map((metric) => (
            <div className="cosmic-stat" key={metric.label}>
              <span className="cosmic-stat-val">{metric.value}</span>
              <div className="cosmic-stat-copy">
                <span className="cosmic-stat-label">{metric.label}</span>
                <span className="cosmic-stat-detail">{metric.detail}</span>
              </div>
            </div>
          ))}
        </section>

        {/* 4. Event Schedule */}
        <section className="cosmic-schedule" aria-label="Event Schedule">
          <div className="cosmic-section-bar">
            <h2>Event Schedule</h2>
            <span className="cosmic-section-line" aria-hidden="true" />
          </div>

          <div className="cosmic-days-grid">
            {data.schedule.map((entry) => (
              <div className="cosmic-day-card" key={entry.day}>
                <div className="cosmic-day-head">
                  <span className="cosmic-day-num">{entry.day}</span>
                  <span className="cosmic-day-date">{entry.weekdayDate}</span>
                </div>
                <div className="cosmic-day-time">{entry.time}</div>
                <ul className="cosmic-day-items">
                  {entry.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                {entry.food && (
                  <div className="cosmic-day-food">
                    <span>Food</span>
                    <span>{entry.food}</span>
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* 5. Lower Asymmetric Band: Tracks | Organization & Eligibility */}
        <section className="cosmic-lower-grid" aria-label="Challenge Tracks and Organizers">
          <div className="cosmic-tracks-col">
            <div className="cosmic-subhead">
              <h3>Challenge Tracks</h3>
              <span>0{data.tracks.length}</span>
            </div>
            <ol className="cosmic-tracks-list">
              {data.tracks.map((track, idx) => (
                <li className="cosmic-track-item" key={track}>
                  <span className="cosmic-track-idx">{String(idx + 1).padStart(2, '0')}</span>
                  <span className="cosmic-track-name">{track}</span>
                </li>
              ))}
            </ol>
          </div>

          <div className="cosmic-org-col">
            <div className="cosmic-org-block">
              <h4>Organized By</h4>
              <p className="is-lead">{data.organizedBy}</p>
            </div>
            <div className="cosmic-org-block">
              <h4>In Collaboration With</h4>
              <p className="is-lead">{data.inCollaborationWith}</p>
            </div>
            <div className="cosmic-org-block">
              <h4>Initiating Department</h4>
              <p>{data.initiatingDepartment}</p>
            </div>
            <div className="cosmic-org-rule" aria-hidden="true" />
            <div className="cosmic-org-block">
              <h4>Eligibility</h4>
              <p>{data.eligibilityHeading}</p>
              <ul className="cosmic-elig-list">
                {data.eligibilityPoints.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* 6. Footer */}
        <footer className="cosmic-footer">
          <div className="cosmic-footer-block">
            <span className="cosmic-footer-label">Register At</span>
            <span className="cosmic-footer-url">{data.registrationUrl}</span>
          </div>
          <div className="cosmic-footer-block is-right">
            <span className="cosmic-footer-label">Contact</span>
            {displayContact ? (
              <span className="cosmic-footer-contact">{displayContact}</span>
            ) : (
              <span className="cosmic-footer-line" aria-label="Contact placeholder" />
            )}
          </div>
        </footer>
      </div>
    </article>
  )
}
