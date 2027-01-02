import { useMemo } from 'react'
import type { ReactNode } from 'react'
import QRCode from 'qrcode'
import kgrcetLogo from '../assets/kgrcet-logo.png'
import csehLogo from '../assets/cseh-club-logo.png'
import { devconPosterData } from '../data/eventPoster'
import type { PosterData } from '../data/eventPoster'
import '../styles/social-posters.css'

export interface SocialPosterProps {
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

function SocialMasthead({
  rightBadge,
}: {
  rightBadge: ReactNode
}) {
  return (
    <header className="soc-logos">
      <div className="soc-logo-group">
        <div className="soc-logo-tile">
          <img
            src={kgrcetLogo}
            alt="KG Reddy College of Engineering & Technology"
          />
        </div>
        <div className="soc-logo-tile">
          <img
            src={csehLogo}
            alt="Cybersecurity & Ethical Hacking Club"
          />
        </div>
      </div>
      {rightBadge}
    </header>
  )
}

function QrBlock({
  qr,
  bg,
  fg,
  className,
}: {
  qr: { size: number; d: string }
  bg: string
  fg: string
  className: string
}) {
  return (
    <div className={className}>
      <svg
        className="soc-qr-svg"
        viewBox={`0 0 ${qr.size} ${qr.size}`}
        shapeRendering="crispEdges"
        role="img"
        aria-label={`QR code for ${REGISTRATION_LINK}`}
      >
        <rect width={qr.size} height={qr.size} fill={bg} />
        <path d={qr.d} fill={fg} />
      </svg>
    </div>
  )
}

/**
 * Social Poster 1: Prize Drop — High-impact brutalist feed poster.
 */
export function SocialPrizeDropPoster({
  data = devconPosterData,
  contact = '',
}: SocialPosterProps) {
  const qr = useMemo(() => buildQrSvgPath(REGISTRATION_LINK), [])
  const displayContact = contact.trim()

  return (
    <article
      className="soc-poster soc-prize"
      aria-label="DEVCON 2027 — Prize Pool Social Poster"
    >
      <SocialMasthead
        rightBadge={<span className="soc-prize-tag">DEVCON // 2027</span>}
      />

      <section className="soc-prize-hero">
        <p className="soc-prize-kicker">NATIONAL LEVEL HACKATHON · HYDERABAD</p>
        <h1 className="soc-prize-amount">
          <span className="soc-rupee">₹</span>2,00,000
        </h1>
        <p className="soc-prize-subhead">
          3 Days. 5 Tracks.
          <br />
          Zero Excuses.
        </p>
      </section>

      <div className="soc-prize-tape" aria-hidden="true">
        <span>MARCH 11–13, 2027</span>
        <span>◆</span>
        <span>REGISTRATIONS OPEN</span>
        <span>◆</span>
        <span>₹549</span>
      </div>

      <section className="soc-prize-stats" aria-label="Event Highlights">
        <div className="soc-prize-stat">
          <strong>700+</strong>
          <span>Builders Across India</span>
        </div>
        <div className="soc-prize-stat">
          <strong>
            <span className="soc-rupee">₹</span>549
          </strong>
          <span>Per Participant</span>
        </div>
        <div className="soc-prize-stat">
          <strong>3 Days</strong>
          <span>KGRCET Campus</span>
        </div>
      </section>

      <footer className="soc-prize-footer">
        <div className="soc-prize-cta">
          <p className="soc-prize-cta-title">Scan to Lock Your Slot →</p>
          <p className="soc-prize-cta-url">{data.registrationUrl}</p>
          <p className="soc-prize-cta-org">
            {data.organizedBy} · {data.inCollaborationWith}
            {displayContact ? ` · ${displayContact}` : ''}
          </p>
        </div>
        <QrBlock qr={qr} bg="#f7f4ec" fg="#0a0a0d" className="soc-prize-qr" />
      </footer>
    </article>
  )
}

/**
 * Social Poster 2: Builder Access Pass — Shareable boarding-pass ticket design.
 */
export function SocialBuilderPassPoster({
  data = devconPosterData,
  contact = '',
}: SocialPosterProps) {
  const qr = useMemo(() => buildQrSvgPath(REGISTRATION_LINK), [])
  const displayContact = contact.trim()

  return (
    <article
      className="soc-poster soc-pass"
      aria-label="DEVCON 2027 — Builder Access Pass Social Poster"
    >
      <SocialMasthead
        rightBadge={<span className="soc-pass-top-tag">PASS #2027</span>}
      />

      <div className="soc-pass-headline">
        <h1>700+ Builders. Are You In?</h1>
        <p>Claim your squad&apos;s boarding pass to KGRCET&apos;s flagship sprint.</p>
      </div>

      <section className="soc-ticket" aria-label="DEVCON 2027 Boarding Pass">
        <div className="soc-ticket-head">
          <span className="soc-ticket-code">DEVCON // BOARDING PASS</span>
          <span className="soc-ticket-status">OPEN NOW</span>
        </div>

        <h2 className="soc-ticket-title">
          DEVCON <span>2027</span>
        </h2>

        <div className="soc-ticket-grid">
          <div className="soc-ticket-cell">
            <label>Dates</label>
            <strong>11–13 March 2027</strong>
          </div>
          <div className="soc-ticket-cell">
            <label>Prize Pool</label>
            <strong>
              <span className="soc-rupee">₹</span>2,00,000
            </strong>
          </div>
          <div className="soc-ticket-cell">
            <label>Venue</label>
            <strong>KGRCET, Hyderabad</strong>
          </div>
          <div className="soc-ticket-cell">
            <label>Entry Fee</label>
            <strong>
              <span className="soc-rupee">₹</span>549 / Person
            </strong>
          </div>
        </div>

        <div className="soc-ticket-stub">
          <div className="soc-ticket-cta">
            <strong>Scan &amp; Register Your Team</strong>
            <span>{data.registrationUrl}</span>
          </div>
          <QrBlock qr={qr} bg="#ffffff" fg="#0b1224" className="soc-ticket-qr" />
        </div>
      </section>

      <footer className="soc-pass-foot">
        {data.organizedBy} · {data.inCollaborationWith}
        {displayContact ? ` · ${displayContact}` : ''}
      </footer>
    </article>
  )
}

/**
 * Social Poster 3: Pick Your Arena — 5 Challenge Tracks Spotlight.
 */
export function SocialTracksArenaPoster({
  data = devconPosterData,
  contact = '',
}: SocialPosterProps) {
  const qr = useMemo(() => buildQrSvgPath(REGISTRATION_LINK), [])
  const displayContact = contact.trim()

  return (
    <article
      className="soc-poster soc-arena"
      aria-label="DEVCON 2027 — Pick Your Arena Social Poster"
    >
      <SocialMasthead
        rightBadge={<span className="soc-arena-badge">5 TRACKS</span>}
      />

      <section className="soc-arena-head">
        <p className="soc-arena-eyebrow">DEVCON 2027 · 11–13 MARCH</p>
        <h1 className="soc-arena-title">Pick Your Arena.</h1>
      </section>

      <ol className="soc-arena-list" aria-label="Hackathon Tracks">
        {data.tracks.map((track, idx) => (
          <li className="soc-arena-row" key={track}>
            <div className="soc-arena-row-left">
              <span className="soc-arena-num">0{idx + 1}</span>
              <span className="soc-arena-name">{track}</span>
            </div>
            <span className="soc-arena-arrow" aria-hidden="true">
              ↗
            </span>
          </li>
        ))}
      </ol>

      <section className="soc-arena-bottom" aria-label="Register Now">
        <div className="soc-arena-copy">
          <strong>
            <span className="soc-rupee">₹</span>2,00,000 Prize Pool ·{' '}
            <span className="soc-rupee">₹</span>549 Entry
          </strong>
          <span>{data.registrationUrl}</span>
        </div>
        <QrBlock qr={qr} bg="#ffffff" fg="#101216" className="soc-arena-qr" />
      </section>

      <footer className="soc-arena-org">
        {data.organizedBy} · {data.inCollaborationWith}
        {displayContact ? ` · ${displayContact}` : ''}
      </footer>
    </article>
  )
}

/**
 * Social Poster 4: Stop Scrolling, Ship It — Bright Cream & Crimson Magazine Cover.
 */
export function SocialShipItCoverPoster({
  data = devconPosterData,
  contact = '',
}: SocialPosterProps) {
  const qr = useMemo(() => buildQrSvgPath(REGISTRATION_LINK), [])
  const displayContact = contact.trim()

  return (
    <article
      className="soc-poster soc-cover"
      aria-label="DEVCON 2027 — Ship It Editorial Social Poster"
    >
      <div className="soc-cover-frame" aria-hidden="true" />

      <SocialMasthead
        rightBadge={<span className="soc-cover-issue">KGRCET · HYD</span>}
      />

      <section className="soc-cover-hero">
        <p className="soc-cover-kicker">STOP SCROLLING. START BUILDING.</p>
        <h1 className="soc-cover-title">
          Build Bold.
          <em>Ship It.</em>
        </h1>
        <p className="soc-cover-lead">
          No slide-deck theater. Three days of real code, live mentor reviews,
          and 700+ student builders competing for glory at DEVCON 2027.
        </p>

        <div className="soc-cover-seal" aria-label="Prize pool and entry fee">
          <strong>
            <span className="soc-rupee">₹</span>2,00,000
          </strong>
          <span>PRIZE POOL</span>
          <span>
            ENTRY <span className="soc-rupee">₹</span>549
          </span>
        </div>
      </section>

      <div className="soc-cover-strip">
        <span>DEVCON 2027</span>
        <span>11–13 MARCH 2027</span>
        <span>3 DAYS</span>
      </div>

      <footer className="soc-cover-footer">
        <div className="soc-cover-meta">
          <strong>Register Your Team Today</strong>
          <span>{data.registrationUrl}</span>
          <small>
            {data.organizedBy} · {data.inCollaborationWith}
            {displayContact ? ` · ${displayContact}` : ''}
          </small>
        </div>
        <QrBlock qr={qr} bg="#ffffff" fg="#1b1122" className="soc-cover-qr" />
      </footer>
    </article>
  )
}
