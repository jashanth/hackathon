import { useMemo } from 'react'
import QRCode from 'qrcode'
import kgrcetLogo from '../assets/kgrcet-logo.png'
import csehLogo from '../assets/cseh-club-logo.png'
import { devconPosterData } from '../data/eventPoster'
import type { PosterData } from '../data/eventPoster'
import '../styles/root-access.css'

export interface RootAccessPosterProps {
  data?: PosterData
  contact?: string
}

const REGISTRATION_LINK = 'https://hackathon.cybersec-kgrcet.com'
const DEFAULT_CONTACT = 'cseh@kgrcet.edu.in'

// Deterministic PRNG for repeatable hex character matrix
function mulberry32(seed: number) {
  let a = seed >>> 0
  return () => {
    a |= 0
    a = (a + 0x6d2b79f5) | 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

const HEX_CHARS = '0123456789ABCDEF'

function buildHexMatrix(rows: number, cols: number) {
  const rand = mulberry32(0x20270311)
  const lines: string[] = []
  for (let r = 0; r < rows; r += 1) {
    let line = ''
    for (let c = 0; c < cols; c += 1) {
      const ch = HEX_CHARS[Math.floor(rand() * 16)]
      line += c % 2 === 1 && c < cols - 1 ? `${ch} ` : ch
    }
    lines.push(line)
  }
  return lines
}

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

/** Mathematically symmetrical keyhole silhouette centered at (cx, cy). */
function buildKeyholePath(cx: number, cy: number, r: number, shaftHalfTop: number, shaftHalfBottom: number, shaftBottomY: number) {
  const dy = Math.sqrt(Math.max(0, r * r - shaftHalfTop * shaftHalfTop))
  const xL = (cx - shaftHalfTop).toFixed(2)
  const xR = (cx + shaftHalfTop).toFixed(2)
  const yJoin = (cy + dy).toFixed(2)
  return [
    `M ${xL} ${yJoin}`,
    `A ${r} ${r} 0 1 1 ${xR} ${yJoin}`,
    `L ${(cx + shaftHalfBottom).toFixed(2)} ${shaftBottomY.toFixed(2)}`,
    `L ${(cx - shaftHalfBottom).toFixed(2)} ${shaftBottomY.toFixed(2)}`,
    'Z',
  ].join(' ')
}

const KEYHOLE_PATH = buildKeyholePath(132.5, 50, 30, 15.5, 27.5, 134)
const KEYHOLE_AURA_PATH = buildKeyholePath(132.5, 50, 41, 24, 37.5, 143)
const KEYHOLE_OUTER_PATH = buildKeyholePath(132.5, 50, 53, 34, 48, 150)

/**
 * ROOT ACCESS — Premium Security Product Launch Poster (Native A3 Portrait: 297 × 420 mm).
 * Background #05080A, terminal green #3DFF8B, off-white #EAF2EC, one amber accent #FFB020.
 * Type: Space Grotesk (DEVCON, prize), JetBrains Mono (code & labels).
 */
export function RootAccessPoster({
  data = devconPosterData,
  contact = '',
}: RootAccessPosterProps) {
  const qr = useMemo(() => buildQrSvgPath(REGISTRATION_LINK), [])
  const rows = useMemo(() => buildHexMatrix(38, 66), [])
  const displayContact = contact.trim() || DEFAULT_CONTACT

  return (
    <article
      className="root-access-poster"
      aria-label="DEVCON 2027 — Root Access Poster"
    >
      <div className="ra-inner">
        {/* 1. KGRCET & CSEH logos on small clean white tiles */}
        <header className="ra-header">
          <div className="ra-logos">
            <div className="ra-logo-tile">
              <img
                className="ra-logo-kgrcet"
                src={kgrcetLogo}
                alt="KG Reddy College of Engineering & Technology"
              />
            </div>
            <div className="ra-logo-tile">
              <img
                className="ra-logo-cseh"
                src={csehLogo}
                alt="Cybersecurity & Ethical Hacking Club"
              />
            </div>
          </div>
          <span className="ra-status-tag">SYS://2027.03</span>
        </header>

        {/* 2. Hero Art (top ~45%): dense hex grid sculpted into a glowing keyhole */}
        <div className="ra-art-wrap" aria-hidden="true">
          <svg
            className="ra-art-svg"
            viewBox="0 0 265 150"
            width="265mm"
            height="150mm"
            preserveAspectRatio="xMidYMid meet"
          >
            <defs>
              <radialGradient id="ra-keyhole-glow" cx="50%" cy="44%" r="48%">
                <stop offset="0%" stopColor="#3DFF8B" stopOpacity="0.42" />
                <stop offset="46%" stopColor="#1AD66D" stopOpacity="0.2" />
                <stop offset="82%" stopColor="#092917" stopOpacity="0.06" />
                <stop offset="100%" stopColor="#05080A" stopOpacity="0" />
              </radialGradient>

              <radialGradient id="ra-core-fill" cx="50%" cy="38%" r="54%">
                <stop offset="0%" stopColor="#3DFF8B" stopOpacity="0.34" />
                <stop offset="65%" stopColor="#16A856" stopOpacity="0.22" />
                <stop offset="100%" stopColor="#0A3B21" stopOpacity="0.16" />
              </radialGradient>

              <clipPath id="ra-clip-outer">
                <path d={KEYHOLE_OUTER_PATH} />
              </clipPath>
              <clipPath id="ra-clip-aura">
                <path d={KEYHOLE_AURA_PATH} />
              </clipPath>
              <clipPath id="ra-clip-core">
                <path d={KEYHOLE_PATH} />
              </clipPath>

              {/* Soft vignette fade so hex field dissolves gently into #05080A */}
              <linearGradient id="ra-edge-left" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#05080A" stopOpacity="0.92" />
                <stop offset="100%" stopColor="#05080A" stopOpacity="0" />
              </linearGradient>
              <linearGradient id="ra-edge-right" x1="100%" y1="0%" x2="0%" y2="0%">
                <stop offset="0%" stopColor="#05080A" stopOpacity="0.92" />
                <stop offset="100%" stopColor="#05080A" stopOpacity="0" />
              </linearGradient>
            </defs>

            {/* Ambient green luminescence behind the keyhole */}
            <ellipse cx="132.5" cy="74" rx="92" ry="70" fill="url(#ra-keyhole-glow)" />

            {/* Subtle dark precision frame hairlines (top & bottom only) */}
            <line x1="0" y1="0.3" x2="265" y2="0.3" stroke="rgba(61, 255, 139, 0.2)" strokeWidth="0.3" />
            <line x1="0" y1="149.7" x2="265" y2="149.7" stroke="rgba(61, 255, 139, 0.2)" strokeWidth="0.3" />

            {/* Layer 1: Base dim orderly hex code matrix */}
            <g className="ra-hex-dim">
              {rows.map((line, i) => (
                <text key={`d-${i}`} x="132.5" y={3.4 + i * 3.92} textAnchor="middle">
                  {line}
                </text>
              ))}
            </g>

            {/* Layer 2: Outer halo brightness step */}
            <g className="ra-hex-outer" clipPath="url(#ra-clip-outer)">
              {rows.map((line, i) => (
                <text key={`o-${i}`} x="132.5" y={3.4 + i * 3.92} textAnchor="middle">
                  {line}
                </text>
              ))}
            </g>

            {/* Layer 3: Mid aura brightness step */}
            <g className="ra-hex-aura" clipPath="url(#ra-clip-aura)">
              {rows.map((line, i) => (
                <text key={`a-${i}`} x="132.5" y={3.4 + i * 3.92} textAnchor="middle">
                  {line}
                </text>
              ))}
            </g>

            {/* Solid radiant wash inside keyhole so silhouette pops cleanly in thumbnails */}
            <path d={KEYHOLE_PATH} fill="url(#ra-core-fill)" />

            {/* Layer 4: Blazing bright mint-green hex code forming the keyhole */}
            <g className="ra-hex-core" clipPath="url(#ra-clip-core)">
              {rows.map((line, i) => (
                <text key={`c-${i}`} x="132.5" y={3.4 + i * 3.92} textAnchor="middle">
                  {line}
                </text>
              ))}
            </g>

            {/* Whisper-soft optical keyhole contour so code defines the shape */}
            <path
              d={KEYHOLE_PATH}
              fill="none"
              stroke="#3DFF8B"
              strokeWidth="0.45"
              opacity="0.32"
            />

            {/* Soft lateral fades */}
            <rect x="0" y="0" width="24" height="150" fill="url(#ra-edge-left)" />
            <rect x="241" y="0" width="24" height="150" fill="url(#ra-edge-right)" />
          </svg>
        </div>

        {/* 3. "> access_granted" small (amber accent), then DEVCON 2027 huge */}
        <section className="ra-hero-block" aria-label="DEVCON 2027">
          <p className="ra-prompt">&gt; access_granted</p>
          <h1 className="ra-title">
            <span className="ra-title-name">{data.eventName}</span>{' '}
            <span className="ra-title-year">{data.eventYear}</span>
          </h1>
        </section>

        {/* 4. Format line */}
        <p className="ra-subtitle">A 3-Day National Level Hackathon</p>

        {/* 5. ₹2,00,000 Prize Pool in terminal green */}
        <p className="ra-prize">
          <span className="ra-rupee">₹</span>2,00,000 Prize Pool
        </p>

        {/* 6. Dates | venue | ₹549 in three columns */}
        <section className="ra-info-grid" aria-label="Dates, venue, and fee">
          <div className="ra-info-cell">
            <span className="ra-info-key">Dates</span>
            <span className="ra-info-val">11–13 March 2027</span>
            <span className="ra-info-sub">3 Days · 700+ Builders</span>
          </div>
          <div className="ra-info-cell">
            <span className="ra-info-key">Venue</span>
            <span className="ra-info-val">KGRCET, Hyderabad</span>
            <span className="ra-info-sub">Chilkur (V), Moinabad (M)</span>
          </div>
          <div className="ra-info-cell">
            <span className="ra-info-key">Entry Fee</span>
            <span className="ra-info-val">
              <span className="ra-info-rupee">₹</span>549
            </span>
            <span className="ra-info-sub">Per participant</span>
          </div>
        </section>

        {/* 7. Five tracks as a clean numbered list */}
        <section className="ra-tracks-section" aria-label="Tracks">
          <p className="ra-section-label">Tracks</p>
          <ol className="ra-tracks-grid">
            {data.tracks.map((track, idx) => (
              <li className="ra-track-item" key={track}>
                <span className="ra-track-num">0{idx + 1}</span>
                <span className="ra-track-name">{track}</span>
              </li>
            ))}
          </ol>
        </section>

        {/* 8. QR (>= 45 mm) on white + Scan to register + website + contact */}
        <section className="ra-action-row" aria-label="Registration and contact">
          <div className="ra-qr-tile">
            <svg
              className="ra-qr-svg"
              viewBox={`-1 -1 ${qr.size + 2} ${qr.size + 2}`}
              shapeRendering="crispEdges"
              role="img"
              aria-label={`QR code for ${REGISTRATION_LINK}`}
            >
              <rect x="-1" y="-1" width={qr.size + 2} height={qr.size + 2} fill="#FFFFFF" />
              <path d={qr.d} fill="#05080A" />
            </svg>
          </div>
          <div className="ra-action-copy">
            <p className="ra-scan-title">Scan to register</p>
            <p className="ra-url">{data.registrationUrl}</p>
            <p className="ra-contact">
              <span className="ra-contact-key">Contact</span> · {displayContact}
            </p>
          </div>
        </section>

        {/* 9. Organisers and collaborators */}
        <footer className="ra-footer">
          {data.organizedBy}
          <span className="ra-sep" aria-hidden="true">/</span>
          {data.inCollaborationWith}
        </footer>
      </div>
    </article>
  )
}
