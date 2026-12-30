import { useMemo } from 'react'
import QRCode from 'qrcode'
import kgrcetLogo from '../assets/kgrcet-logo.png'
import csehLogo from '../../certificates/assets/cseh-club-logo.png'
import { devconPosterData } from '../data/eventPoster'
import type { PosterData } from '../data/eventPoster'
import '../styles/paper-portal.css'

export interface PaperPortalPosterProps {
  data?: PosterData
  contact?: string
}

const REGISTRATION_LINK = 'https://hackathon.cybersec-kgrcet.com'
const DEFAULT_CONTACT = 'cseh@kgrcet.edu.in'

const ARCH_CX = 148.5
const ARCH_BASE_Y = 196

interface ArchLayer {
  hw: number
  springY: number
  fill: string
  goldEdge?: boolean
  goldWidth?: number
  shadowDx: number
  shadowDy: number
  shadowBlur: number
  shadowOpacity: number
}

// 7 nested cut-paper layers stacked front (index 0) -> back (index 6).
// Depth comes strictly from directional shadows cast onto the sheet behind.
const ARCH_LAYERS: ArchLayer[] = [
  { hw: 104, springY: 128, fill: '#FAF7F0', shadowDx: 0, shadowDy: 3.6, shadowBlur: 4.8, shadowOpacity: 0.23 },
  { hw: 90, springY: 132, fill: '#F5EFE3', shadowDx: 0, shadowDy: 3.6, shadowBlur: 4.8, shadowOpacity: 0.25 },
  { hw: 76, springY: 136, fill: '#F0E8D8', goldEdge: true, goldWidth: 0.48, shadowDx: 0, shadowDy: 3.4, shadowBlur: 4.6, shadowOpacity: 0.27 },
  { hw: 62, springY: 140, fill: '#EAE0CD', shadowDx: 0, shadowDy: 3.2, shadowBlur: 4.3, shadowOpacity: 0.28 },
  { hw: 48, springY: 144, fill: '#E3D7C1', shadowDx: 0, shadowDy: 3.0, shadowBlur: 3.9, shadowOpacity: 0.29 },
  { hw: 35, springY: 148, fill: '#DBCCB3', goldEdge: true, goldWidth: 0.42, shadowDx: 0, shadowDy: 2.7, shadowBlur: 3.5, shadowOpacity: 0.31 },
  { hw: 23, springY: 152, fill: '#D2C1A4', shadowDx: 0, shadowDy: 2.4, shadowBlur: 3.1, shadowOpacity: 0.33 },
]

/** Full-width paper sheet with an arch cutout (evenodd fill rule). */
function archSheetPath(hw: number, springY: number) {
  const xL = ARCH_CX - hw
  const xR = ARCH_CX + hw
  return [
    `M 0 0 H 297 V ${ARCH_BASE_Y} H 0 Z`,
    `M ${xL} ${ARCH_BASE_Y}`,
    `V ${springY}`,
    `A ${hw} ${hw} 0 0 1 ${xR} ${springY}`,
    `V ${ARCH_BASE_Y}`,
    'Z',
  ].join(' ')
}

/** Stroke path following just the arch rim (for gold-gilded edges). */
function archRimPath(hw: number, springY: number) {
  const xL = ARCH_CX - hw
  const xR = ARCH_CX + hw
  return `M ${xL} ${ARCH_BASE_Y} V ${springY} A ${hw} ${hw} 0 0 1 ${xR} ${springY} V ${ARCH_BASE_Y}`
}

/** Upper semicircular text path for "World of Possibilities". */
function archTextCurve(radius: number, springY: number) {
  const xL = ARCH_CX - radius
  const xR = ARCH_CX + radius
  return `M ${xL} ${springY} A ${radius} ${radius} 0 0 1 ${xR} ${springY}`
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

/**
 * PAPER PORTAL — Layered Museum Paper Exhibition Poster (Native A3 Portrait: 297 × 420 mm).
 * Paper white (#FAF7F0), cream (#F1EADC), ink (#1F1B2E), gold (#B68A3E),
 * soft peach-to-lilac portal glow with rising gold sun & the website's lone walker silhouette.
 */
export function PaperPortalPoster({
  data = devconPosterData,
  contact = '',
}: PaperPortalPosterProps) {
  const qr = useMemo(() => buildQrSvgPath(REGISTRATION_LINK), [])
  const displayContact = contact.trim() || DEFAULT_CONTACT

  return (
    <article
      className="paper-portal-poster"
      aria-label="DEVCON 2027 — Paper Portal Poster"
    >
      {/* Top 48%: 7 layered cut-paper arches casting soft recessed shadows */}
      <svg
        className="pp-arches-svg"
        viewBox="0 0 297 204"
        width="297mm"
        height="204mm"
        aria-hidden="true"
      >
        <defs>
          {/* Soft directional paper drop-shadow filters (warm umber-plum ink, never flat grey) */}
          {ARCH_LAYERS.map((layer, idx) => (
            <filter
              key={`f-${idx}`}
              id={`pp-shadow-${idx}`}
              x="-20%"
              y="-20%"
              width="140%"
              height="140%"
              colorInterpolationFilters="sRGB"
            >
              <feDropShadow
                dx={layer.shadowDx}
                dy={layer.shadowDy}
                stdDeviation={layer.shadowBlur}
                floodColor="#2B1F2E"
                floodOpacity={layer.shadowOpacity}
              />
            </filter>
          ))}

          {/* Inner doorway sky: soft lilac -> rose-peach -> warm golden horizon */}
          <linearGradient id="pp-portal-sky" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#CFC0E8" />
            <stop offset="32%" stopColor="#E9C9DC" />
            <stop offset="64%" stopColor="#F8CFB0" />
            <stop offset="100%" stopColor="#FCE9C4" />
          </linearGradient>

          {/* Rising gold sun glow */}
          <radialGradient id="pp-sun-glow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FFF7DE" stopOpacity="0.95" />
            <stop offset="32%" stopColor="#F3CE81" stopOpacity="0.62" />
            <stop offset="65%" stopColor="#E8B26A" stopOpacity="0.24" />
            <stop offset="100%" stopColor="#F8CFB0" stopOpacity="0" />
          </radialGradient>

          {/* Solid gold sun disc */}
          <radialGradient id="pp-sun-disc" cx="50%" cy="38%" r="64%">
            <stop offset="0%" stopColor="#FFF5D6" />
            <stop offset="55%" stopColor="#E6BE6C" />
            <stop offset="100%" stopColor="#C4913E" />
          </radialGradient>

          {/* Soft golden reflection across the portal floor */}
          <linearGradient id="pp-floor-grad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#E8B872" />
            <stop offset="38%" stopColor="#C4956A" />
            <stop offset="100%" stopColor="#5D4858" />
          </linearGradient>

          <linearGradient id="pp-floor-path" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#FFF2CE" stopOpacity="0.82" />
            <stop offset="55%" stopColor="#E7BD77" stopOpacity="0.34" />
            <stop offset="100%" stopColor="#5D4858" stopOpacity="0" />
          </linearGradient>

          {/* Bottom transition shadow dissolving baseline smoothly into #FAF7F0 */}
          <linearGradient id="pp-base-fade" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#2B1F2E" stopOpacity="0.1" />
            <stop offset="45%" stopColor="#2B1F2E" stopOpacity="0.03" />
            <stop offset="100%" stopColor="#FAF7F0" stopOpacity="0" />
          </linearGradient>

          {/* Fine tactile museum paper grain */}
          <filter id="pp-paper-grain" x="0%" y="0%" width="100%" height="100%">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.85"
              numOctaves="2"
              stitchTiles="stitch"
            />
            <feColorMatrix type="saturate" values="0" />
          </filter>

          {/* Curved text path centered cleanly inside the cream band between Arch 1 and Arch 2 */}
          <path id="pp-world-curve" d={archTextCurve(81.5, 134)} />

          {/* Clip for innermost doorway scene */}
          <clipPath id="pp-portal-clip">
            <rect x={ARCH_CX - 25} y="126" width="50" height={ARCH_BASE_Y - 126} />
          </clipPath>

          {/* Clip each sheet cleanly so outer shadow never leaks outside baseline */}
          <clipPath id="pp-stage-clip">
            <rect x="0" y="0" width="297" height={ARCH_BASE_Y} />
          </clipPath>
        </defs>

        <g clipPath="url(#pp-stage-clip)">
          {/* INNERMOST PORTAL: Soft peach-to-lilac sky, rising gold sun & lone walker */}
          <g clipPath="url(#pp-portal-clip)">
            <rect
              x={ARCH_CX - 25}
              y="126"
              width="50"
              height={ARCH_BASE_Y - 126}
              fill="url(#pp-portal-sky)"
            />
            {/* Sun halo & rising sun */}
            <circle cx={ARCH_CX} cy="179" r="24" fill="url(#pp-sun-glow)" />
            <circle cx={ARCH_CX} cy="179" r="9.6" fill="url(#pp-sun-disc)" />

            {/* Threshold plain & golden light path */}
            <rect
              x={ARCH_CX - 25}
              y="179"
              width="50"
              height={ARCH_BASE_Y - 179}
              fill="url(#pp-floor-grad)"
            />
            <polygon
              points={`${ARCH_CX - 4},179 ${ARCH_CX + 4},179 ${ARCH_CX + 15},${ARCH_BASE_Y} ${ARCH_CX - 15},${ARCH_BASE_Y}`}
              fill="url(#pp-floor-path)"
            />

            {/* Lone walker silhouette traced verbatim from src/world/Cosmos.tsx walker() SDF */}
            {/* Origin at feet (ARCH_CX - 0.1, 184.5), height = 17.5 mm, facing into the light */}
            <g
              transform={`translate(${ARCH_CX - 0.2} 184.5) scale(17.5 -17.5)`}
              fill="#1F1B2E"
              stroke="#1F1B2E"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              {/* Head */}
              <circle cx="0.07" cy="0.9" r="0.1" stroke="none" />
              {/* Leaning torso */}
              <line x1="0" y1="0.46" x2="0.06" y2="0.76" strokeWidth="0.24" />
              {/* Backpack / folded coat */}
              <line x1="-0.06" y1="0.62" x2="-0.08" y2="0.78" strokeWidth="0.2" />
              {/* Striding legs */}
              <line x1="0" y1="0.46" x2="-0.14" y2="0.02" strokeWidth="0.11" />
              <line x1="0.02" y1="0.46" x2="0.15" y2="0.03" strokeWidth="0.11" />
              {/* Forward arm */}
              <line x1="0.06" y1="0.7" x2="0.2" y2="0.5" strokeWidth="0.08" />
            </g>
          </g>

          {/* 7 PAPER ARCHES rendered BACK (index 6) -> FRONT (index 0) */}
          {[...ARCH_LAYERS].reverse().map((layer, revIdx) => {
            const idx = ARCH_LAYERS.length - 1 - revIdx
            return (
              <g key={`layer-${idx}`}>
                <path
                  d={archSheetPath(layer.hw, layer.springY)}
                  fill={layer.fill}
                  fillRule="evenodd"
                  filter={`url(#pp-shadow-${idx})`}
                />
                {layer.goldEdge && (
                  <path
                    d={archRimPath(layer.hw + 0.2, layer.springY)}
                    fill="none"
                    stroke="#B68A3E"
                    strokeWidth={layer.goldWidth ?? 0.4}
                    opacity="0.92"
                  />
                )}
              </g>
            )
          })}

          {/* Curved phrase along the upper band of Arch 1 / Arch 2 (never over doorway) */}
          <text
            className="pp-arch-phrase"
            fill="#1F1B2E"
            opacity="0.86"
            textAnchor="middle"
          >
            <textPath href="#pp-world-curve" startOffset="50%">
              World of Possibilities
            </textPath>
          </text>

          {/* Very fine tactile paper grain across the stacked sheets */}
          <rect
            x="0"
            y="0"
            width="297"
            height={ARCH_BASE_Y}
            filter="url(#pp-paper-grain)"
            opacity="0.055"
          />
        </g>

        {/* Crisp baseline rule & whisper-soft grounding fade onto paper white */}
        <line
          x1="16"
          y1={ARCH_BASE_Y}
          x2="281"
          y2={ARCH_BASE_Y}
          stroke="#B68A3E"
          strokeWidth="0.35"
          opacity="0.55"
        />
        <rect x="0" y={ARCH_BASE_Y} width="297" height="7" fill="url(#pp-base-fade)" />
      </svg>

      {/* FOREGROUND TYPOGRAPHY (centred, inside 16 mm margins) */}
      <div className="pp-content">
        {/* 1. KGRCET and CSEH logos (clean corners over outer paper margin) */}
        <header className="pp-logos">
          <img
            className="pp-logo-kgrcet"
            src={kgrcetLogo}
            alt="KG Reddy College of Engineering & Technology"
          />
          <img
            className="pp-logo-cseh"
            src={csehLogo}
            alt="Cybersecurity & Ethical Hacking Club"
          />
        </header>

        {/* Reserved height for the layered arches */}
        <div className="pp-arch-stage" aria-hidden="true" />

        {/* 3. DEVCON very large in ink, 2027 in gold below */}
        <section className="pp-hero-title" aria-label="DEVCON 2027">
          <h1 className="pp-devcon">{data.eventName}</h1>
          <p className="pp-year">{data.eventYear}</p>
        </section>

        {/* 4. Format subtitle */}
        <p className="pp-format">A 3-Day National Level Hackathon</p>

        {/* 5. ₹2,00,000 Prize Pool — second most prominent */}
        <p className="pp-prize">
          <span className="pp-rupee">₹</span>2,00,000{' '}
          <span className="pp-prize-sub">Prize Pool</span>
        </p>

        {/* 6. Dates | venue | ₹549 split by gold hairlines */}
        <section className="pp-info-row" aria-label="Dates, venue, and fee">
          <div className="pp-info-cell">
            <span className="pp-info-main">11–13 March 2027</span>
            <span className="pp-info-sub">3 Days · 700+ Builders</span>
          </div>
          <div className="pp-info-cell">
            <span className="pp-info-main">KGRCET, Hyderabad</span>
            <span className="pp-info-sub">Chilkur (V), Moinabad (M)</span>
          </div>
          <div className="pp-info-cell">
            <span className="pp-info-main">
              <span className="pp-info-rupee">₹</span>549
            </span>
            <span className="pp-info-sub">Per participant</span>
          </div>
        </section>

        {/* 7. Five tracks in two centred lines */}
        <p className="pp-tracks">
          {data.tracks[0]}
          <span className="pp-dot" aria-hidden="true">·</span>
          {data.tracks[1]}
          <span className="pp-dot" aria-hidden="true">·</span>
          {data.tracks[2]}
          <br />
          {data.tracks[3]}
          <span className="pp-dot" aria-hidden="true">·</span>
          {data.tracks[4]}
        </p>

        {/* 8. QR (>= 45 mm) in ink, "Scan to register", website, contact */}
        <section className="pp-action-row" aria-label="Registration and contact">
          <div className="pp-qr-wrap">
            <svg
              className="pp-qr-svg"
              viewBox={`-2 -2 ${qr.size + 4} ${qr.size + 4}`}
              shapeRendering="crispEdges"
              role="img"
              aria-label={`QR code for ${REGISTRATION_LINK}`}
            >
              <rect x="-2" y="-2" width={qr.size + 4} height={qr.size + 4} fill="#FAF7F0" />
              <path d={qr.d} fill="#1F1B2E" />
            </svg>
          </div>
          <div className="pp-action-copy">
            <p className="pp-scan-title">Scan to register</p>
            <p className="pp-url">{data.registrationUrl}</p>
            <p className="pp-contact">
              <strong>Contact</strong> · {displayContact}
            </p>
          </div>
        </section>

        {/* 9. Organisers and collaborators, small */}
        <footer className="pp-footer">
          {data.organizedBy}
          <span className="pp-dot" aria-hidden="true">·</span>
          {data.inCollaborationWith}
        </footer>
      </div>
    </article>
  )
}
