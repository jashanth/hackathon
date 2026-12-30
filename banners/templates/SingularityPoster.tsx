import { useMemo } from 'react'
import QRCode from 'qrcode'
import { Compass, Rocket, Globe } from 'lucide-react'
import kgrcetLogo from '../assets/kgrcet-logo.png'
import csehLogo from '../../certificates/assets/cseh-club-logo.png'
import blackHoleImg from '../assets/cosmos-black-hole.png'
import { devconPosterData } from '../data/eventPoster'
import type { PosterData } from '../data/eventPoster'
import '../styles/singularity.css'

export interface SingularityPosterProps {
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
 * SINGULARITY — Printed Edition of the DEVCON 2027 Website Hero (A3: 297 × 420 mm).
 * Reuses a 2800 × 1960 px still frame of Cosmos.tsx's WebGL black hole,
 * website typography (Cormorant, Instrument Sans, Geist Mono), gold foil,
 * faint background grid, and gold corner brackets.
 */
export function SingularityPoster({ data = devconPosterData, contact = '' }: SingularityPosterProps) {
  const qr = useMemo(() => buildQrSvgPath(REGISTRATION_LINK), [])
  const displayContact = contact.trim() || DEFAULT_CONTACT

  return (
    <article className="singularity-poster" aria-label="DEVCON 2027 — Singularity Poster">
      {/* Faint background grid matching site's .grid-overlay */}
      <div className="sg-grid-overlay" aria-hidden="true" />

      {/* High-res WebGL black hole still frame in upper right, bleeding off edge */}
      <div className="sg-blackhole-wrap" aria-hidden="true">
        <img className="sg-blackhole-img" src={blackHoleImg} alt="" />
        <div className="sg-blackhole-fade" />
      </div>

      {/* Sparse fine stars */}
      <svg className="sg-stars-svg" viewBox="0 0 297 420" aria-hidden="true">
        <g fill="#f5efe3">
          <circle cx="28" cy="48" r="0.3" opacity="0.5" />
          <circle cx="64" cy="72" r="0.45" opacity="0.65" />
          <circle cx="42" cy="148" r="0.28" opacity="0.45" />
          <circle cx="118" cy="52" r="0.35" opacity="0.48" />
          <circle cx="256" cy="168" r="0.4" opacity="0.55" />
          <circle cx="272" cy="244" r="0.3" opacity="0.42" />
          <circle cx="32" cy="316" r="0.35" opacity="0.4" />
          <circle cx="268" cy="364" r="0.32" opacity="0.45" />
        </g>
      </svg>

      {/* Gold corner brackets */}
      <div className="sg-corner-marks" aria-hidden="true" />

      {/* 12-Column Grid Content */}
      <div className="sg-page-grid">
        {/* 1. Header */}
        <header className="sg-header">
          <div className="sg-logos">
            <div className="sg-logo-plaque">
              <img
                className="sg-logo-kgrcet"
                src={kgrcetLogo}
                alt="KG Reddy College of Engineering & Technology"
              />
            </div>
            <div className="sg-logo-plaque">
              <img
                className="sg-logo-cseh"
                src={csehLogo}
                alt="Cybersecurity & Ethical Hacking Club"
              />
            </div>
          </div>
          <div className="sg-header-meta">National Edition · Dept. of CSE</div>
        </header>

        {/* 2. Hero overlapping only outer faint black hole glow */}
        <section className="sg-hero" aria-label="Event title">
          <p className="sg-hero-kgrcet">KGRCET&apos;S</p>
          <h1 className="sg-hero-devcon">{data.eventName}</h1>
          <p className="sg-hero-year">{data.eventYear}</p>
        </section>

        {/* 3. Format tagline */}
        <p className="sg-tagline">
          <span className="sg-star" aria-hidden="true">✦</span>
          <span>A 3-Day National Level Hackathon</span>
          <span className="sg-star" aria-hidden="true">✦</span>
        </p>

        {/* 4. 3-column Info band split by gold hairlines */}
        <section className="sg-info-band" aria-label="Dates, venue, and fee">
          <div className="sg-info-col">
            <span className="sg-label">Dates</span>
            <span className="sg-info-val">11–13 March 2027</span>
            <span className="sg-info-sub">3 Days · 700+ Student Builders</span>
          </div>
          <div className="sg-info-col">
            <span className="sg-label">Venue</span>
            <span className="sg-info-val">KGRCET, Hyderabad</span>
            <span className="sg-info-sub">Chilkur (V), Moinabad (M)</span>
          </div>
          <div className="sg-info-col">
            <span className="sg-label">Registration Fee</span>
            <span className="sg-info-val">
              <span className="sg-rupee-22">₹</span>549
            </span>
            <span className="sg-info-sub">Per participant</span>
          </div>
        </section>

        {/* 5. Prize pool with generous space around it */}
        <section className="sg-prize-band" aria-label="Prize pool">
          <p className="sg-prize">
            <span className="sg-rupee-48">₹</span>2,00,000 PRIZE POOL
          </p>
        </section>

        {/* 6. Five tracks in two columns */}
        <section className="sg-tracks-section" aria-label="Challenge tracks">
          <span className="sg-label">01 — TRACKS</span>
          <div className="sg-tracks-grid">
            {data.tracks.map((track, idx) => (
              <div className="sg-track-item" key={track}>
                <span className="sg-track-num">{String(idx + 1).padStart(2, '0')}</span>
                <span className="sg-track-name">{track}</span>
              </div>
            ))}
          </div>
        </section>

        {/* 7. Highlights in one row with thin icons */}
        <section className="sg-highlights-section" aria-label="Highlights">
          <span className="sg-label">02 — HIGHLIGHTS</span>
          <div className="sg-highlights-row">
            <span className="sg-highlight-item">
              <Compass className="sg-highlight-icon" size={18} strokeWidth={1.5} aria-hidden="true" />
              <span>Industry Mentorship</span>
            </span>
            <span className="sg-highlight-item">
              <Rocket className="sg-highlight-icon" size={18} strokeWidth={1.5} aria-hidden="true" />
              <span>Incubation Support</span>
            </span>
            <span className="sg-highlight-item">
              <Globe className="sg-highlight-icon" size={18} strokeWidth={1.5} aria-hidden="true" />
              <span>Open to All Colleges</span>
            </span>
          </div>
        </section>

        {/* 8. QR (>= 45 mm) on ivory tile, Scan to register, website, contact */}
        <section className="sg-action-band" aria-label="Registration and contact">
          <div className="sg-qr-left">
            <div className="sg-qr-tile">
              <svg
                className="sg-qr-svg"
                viewBox={`0 0 ${qr.size} ${qr.size}`}
                shapeRendering="crispEdges"
                role="img"
                aria-label={`QR code for ${REGISTRATION_LINK}`}
              >
                <rect width={qr.size} height={qr.size} fill="#f5efe3" />
                <path d={qr.d} fill="#07060a" />
              </svg>
            </div>
            <div className="sg-qr-copy">
              <span className="sg-label">03 — REGISTER</span>
              <p className="sg-scan-heading">Scan to register</p>
              <p className="sg-reg-url">{data.registrationUrl}</p>
            </div>
          </div>

          <div className="sg-contact-right">
            <span className="sg-label">Contact</span>
            <span className="sg-contact-val">{displayContact}</span>
          </div>
        </section>

        {/* 9. Footer: organisers and collaborators */}
        <footer className="sg-footer" aria-label="Organizers and collaborators">
          <p className="sg-footer-text">
            {data.organizedBy}
            <span className="sg-footer-sep" aria-hidden="true">·</span>
            {data.inCollaborationWith}
          </p>
        </footer>
      </div>
    </article>
  )
}
