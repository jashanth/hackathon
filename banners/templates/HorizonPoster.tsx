import { useMemo } from 'react'
import QRCode from 'qrcode'
import kgrcetLogo from '../assets/kgrcet-logo.png'
import csehLogo from '../../certificates/assets/cseh-club-logo.png'
import horizonBg from '../assets/cosmos-horizon-portrait.png'
import { devconPosterData } from '../data/eventPoster'
import type { PosterData } from '../data/eventPoster'
import '../styles/horizon.css'

export interface HorizonPosterProps {
  data?: PosterData
  contact?: string
}

const REGISTRATION_LINK = 'https://hackathon.cybersec-kgrcet.com'
const DEFAULT_CONTACT = 'cseh@kgrcet.edu.in'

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
 * THE HORIZON — Theatrical Film Poster Edition (Native A3 Portrait: 297 × 420 mm).
 * Reuses a 2800 × 3960 px portrait render of Cosmos.tsx's Scene 2 (sunset sky,
 * reflective dark water, and centered 18 mm lone walker). Website fonts only.
 */
export function HorizonPoster({ data = devconPosterData, contact = '' }: HorizonPosterProps) {
  const qr = useMemo(() => buildQrSvgPath(REGISTRATION_LINK), [])
  const displayContact = contact.trim() || DEFAULT_CONTACT

  return (
    <article className="horizon-film-poster" aria-label="DEVCON 2027 — The Horizon Poster">
      {/* Re-composed portrait WebGL artwork from Cosmos.tsx Scene 2 */}
      <img className="hz-art-img" src={horizonBg} alt="" aria-hidden="true" />
      <div className="hz-water-scrim" aria-hidden="true" />

      <div className="hz-content">
        {/* SKY */}
        {/* 1. KGRCET and CSEH logos on small ivory tiles, left and right */}
        <header className="hz-logos">
          <div className="hz-logo-tile">
            <img
              className="hz-logo-kgrcet"
              src={kgrcetLogo}
              alt="KG Reddy College of Engineering & Technology"
            />
          </div>
          <div className="hz-logo-tile">
            <img
              className="hz-logo-cseh"
              src={csehLogo}
              alt="Cybersecurity & Ethical Hacking Club"
            />
          </div>
        </header>

        {/* 2. DEVCON 2027 small, mono, gold, widely spaced */}
        <p className="hz-kicker">
          {data.eventName} {data.eventYear}
        </p>

        {/* 3. "Welcome to the" (ivory) / "World of Possibilities." (gold italic) */}
        <p className="hz-tagline-serif">
          <span className="hz-welcome">Welcome to the</span>
          <span className="hz-world">World of Possibilities.</span>
        </p>

        {/* 4. DEVCON very large in ivory & gold serif — biggest text on the page */}
        <h1 className="hz-title">{data.eventName}</h1>

        {/* 5. Format subtitle */}
        <p className="hz-format-line">A 3-Day National Level Hackathon</p>

        {/* HORIZON: 6. Walker & sun left completely unobstructed */}
        <div className="hz-horizon-clear" aria-hidden="true" />

        {/* DARK WATER */}
        <div className="hz-water-block">
          {/* 7. ₹2,00,000 Prize Pool */}
          <p className="hz-prize">
            <span className="hz-rupee">₹</span>2,00,000 Prize Pool
          </p>

          {/* 8. Dates | Venue | ₹549 split by gold hairlines */}
          <section className="hz-info-row" aria-label="Dates, venue, and fee">
            <div className="hz-info-cell">
              <span className="hz-info-main">11–13 March 2027</span>
              <span className="hz-info-sub">3 Days · 700+ Builders</span>
            </div>
            <div className="hz-info-cell">
              <span className="hz-info-main">KGRCET, Hyderabad</span>
              <span className="hz-info-sub">Chilkur (V), Moinabad (M)</span>
            </div>
            <div className="hz-info-cell">
              <span className="hz-info-main">
                <span className="hz-info-rupee">₹</span>549
              </span>
              <span className="hz-info-sub">Per participant</span>
            </div>
          </section>

          {/* 9. Five tracks in two lines */}
          <p className="hz-tracks">
            {data.tracks[0]}
            <span className="hz-dot" aria-hidden="true">·</span>
            {data.tracks[1]}
            <span className="hz-dot" aria-hidden="true">·</span>
            {data.tracks[2]}
            <br />
            {data.tracks[3]}
            <span className="hz-dot" aria-hidden="true">·</span>
            {data.tracks[4]}
          </p>

          {/* 10. QR (>= 45 mm) on ivory tile + Scan to register + website + contact */}
          <section className="hz-action-row" aria-label="Registration and contact">
            <div className="hz-qr-tile">
              <svg
                className="hz-qr-svg"
                viewBox={`0 0 ${qr.size} ${qr.size}`}
                shapeRendering="crispEdges"
                role="img"
                aria-label={`QR code for ${REGISTRATION_LINK}`}
              >
                <rect width={qr.size} height={qr.size} fill="#f5efe3" />
                <path d={qr.d} fill="#060714" />
              </svg>
            </div>
            <div className="hz-action-copy">
              <p className="hz-scan-title">Scan to register</p>
              <p className="hz-url">{data.registrationUrl}</p>
              <p className="hz-contact">
                <strong>Contact</strong> · {displayContact}
              </p>
            </div>
          </section>

          {/* 11. Organisers and collaborators */}
          <footer className="hz-credits">
            {data.organizedBy}
            <span className="hz-dot" aria-hidden="true">·</span>
            {data.inCollaborationWith}
          </footer>
        </div>
      </div>
    </article>
  )
}
