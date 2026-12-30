import { useMemo } from 'react'
import QRCode from 'qrcode'
import kgrcetLogo from '../assets/kgrcet-logo.png'
import csehLogo from '../../certificates/assets/cseh-club-logo.png'
import { devconPosterData } from '../data/eventPoster'
import type { PosterData } from '../data/eventPoster'
import '../styles/signature-saturn.css'

export interface SignatureSaturnPosterProps {
  data?: PosterData
  contact?: string
}

const REGISTRATION_LINK = 'https://hackathon.cybersec-kgrcet.com'
const DEFAULT_CONTACT = 'cseh@kgrcet.edu.in'

// Planet & ring geometry in millimetres (exact A3 portrait: 297 × 420 mm)
const CX = 276
const CY = 67
const PLANET_R = 67
const TILT_DEG = -15
const RING_RATIO = 0.098 // ry / rx

interface RingLine {
  rx: number
  ry: number
  stroke: string
  width: number
  opacity: number
}

/** Deterministic PRNG so print renders are identical every time. */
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

function buildRingLines(): RingLine[] {
  const rand = mulberry32(20270311)
  const lines: RingLine[] = []

  // Inner C-ring haze (very delicate plum/lilac whispers)
  for (let rx = 86; rx <= 102; rx += 2.5) {
    lines.push({
      rx,
      ry: rx * RING_RATIO,
      stroke: rand() > 0.45 ? '#8B75BA' : '#B8924A',
      width: 0.22 + rand() * 0.26,
      opacity: 0.2 + rand() * 0.18,
    })
  }

  // Dense luminous B-ring (rich champagne gold & antique bronze with plum counterpoints)
  for (let rx = 104; rx <= 149; rx += 1.6) {
    const r = rand()
    const isGold = r < 0.68
    const isPlum = r > 0.85
    const stroke = isPlum
      ? '#392257'
      : isGold
        ? (r < 0.34 ? '#B8924A' : '#CFA960')
        : '#9E85C8'
    lines.push({
      rx,
      ry: rx * RING_RATIO,
      stroke,
      width: isPlum ? 0.2 + rand() * 0.24 : 0.32 + rand() * 0.66,
      opacity: isPlum ? 0.38 + rand() * 0.26 : 0.46 + rand() * 0.4,
    })
  }

  // Cassini division gap: 150.5 .. 157 mm (one ghostly hairline inside)
  lines.push({
    rx: 153.6,
    ry: 153.6 * RING_RATIO,
    stroke: '#241638',
    width: 0.14,
    opacity: 0.14,
  })

  // Crisp A-ring (gold & ink plum engraved lines)
  for (let rx = 158; rx <= 204; rx += 2.1) {
    const r = rand()
    const stroke = r < 0.56 ? '#B8924A' : r < 0.82 ? '#2B1944' : '#A48CCB'
    lines.push({
      rx,
      ry: rx * RING_RATIO,
      stroke,
      width: stroke === '#B8924A' ? 0.28 + rand() * 0.46 : 0.16 + rand() * 0.22,
      opacity: stroke === '#2B1944' ? 0.32 + rand() * 0.26 : 0.36 + rand() * 0.36,
    })
  }

  // Sweeping outer perfume-ribbon extensions across the full page width
  const outerSpecs: Array<[number, string, number, number]> = [
    [212, '#B8924A', 0.48, 0.58],
    [216, '#241638', 0.18, 0.34],
    [221, '#CFA960', 0.34, 0.48],
    [227, '#9A82C4', 0.22, 0.38],
    [233, '#B8924A', 0.62, 0.52],
    [239, '#241638', 0.18, 0.36],
    [245, '#B8924A', 0.3, 0.45],
    [253, '#A48CCB', 0.24, 0.34],
    [260, '#B8924A', 0.44, 0.5],
    [267, '#241638', 0.16, 0.32],
    [274, '#CFA960', 0.36, 0.42],
    [283, '#241638', 0.2, 0.3],
    [291, '#B8924A', 0.52, 0.48],
    [299, '#A48CCB', 0.18, 0.28],
    [307, '#B8924A', 0.28, 0.38],
    [315, '#241638', 0.16, 0.26],
    [323, '#B8924A', 0.38, 0.34],
    [329, '#9A82C4', 0.16, 0.22],
  ]
  for (const [rx, stroke, width, opacity] of outerSpecs) {
    lines.push({ rx, ry: rx * RING_RATIO, stroke, width, opacity })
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

/** Four-point diamond star path centered at (cx, cy). */
function fourPointStar(cx: number, cy: number, rOuter: number, rInner: number) {
  return [
    `M ${cx} ${cy - rOuter}`,
    `Q ${cx + rInner * 0.38} ${cy - rInner * 0.38} ${cx + rOuter} ${cy}`,
    `Q ${cx + rInner * 0.38} ${cy + rInner * 0.38} ${cx} ${cy + rOuter}`,
    `Q ${cx - rInner * 0.38} ${cy + rInner * 0.38} ${cx - rOuter} ${cy}`,
    `Q ${cx - rInner * 0.38} ${cy - rInner * 0.38} ${cx} ${cy - rOuter}`,
    'Z',
  ].join(' ')
}

const STARS = [
  { x: 146, y: 24, r: 4.4, fill: '#B8924A', opacity: 0.92 },
  { x: 192, y: 17, r: 2.8, fill: '#241638', opacity: 0.68 },
  { x: 158, y: 58, r: 2.3, fill: '#B8924A', opacity: 0.78 },
  { x: 201, y: 46, r: 3.1, fill: '#B8924A', opacity: 0.88 },
  { x: 48, y: 88, r: 3.0, fill: '#B8924A', opacity: 0.78 },
  { x: 76, y: 70, r: 2.0, fill: '#241638', opacity: 0.56 },
  { x: 234, y: 150, r: 3.4, fill: '#B8924A', opacity: 0.86 },
]

// Silky curved latitude cloud veils following Saturn's spherical perspective
const CURVED_BANDS = [
  { y0: -52, yc: -42, w: 10, color: '#FAF7FE', opacity: 0.42 },
  { y0: -38, yc: -25, w: 12, color: '#B8A4E2', opacity: 0.52 },
  { y0: -24, yc: -10, w: 9, color: '#FAF3E7', opacity: 0.48 },
  { y0: -11, yc: 5, w: 13, color: '#9680C8', opacity: 0.48 },
  { y0: 4, yc: 21, w: 9, color: '#EFE5D5', opacity: 0.42 },
  { y0: 17, yc: 33, w: 12, color: '#7F67B4', opacity: 0.46 },
  { y0: 32, yc: 48, w: 14, color: '#5D448C', opacity: 0.48 },
]

/**
 * SIGNATURE SATURN — Daylight Luxury Perfume Campaign (Native A3 Portrait: 297 × 420 mm).
 * Warm white (#FDFCF9), ink plum (#241638), champagne gold (#B8924A), pearl lilac (#C9BEE8).
 * Pinyon Script for "Devcon" & one short phrase only; Bodoni Moda for 2027 & prize; Jost for labels & details.
 */
export function SignatureSaturnPoster({
  data = devconPosterData,
  contact = '',
}: SignatureSaturnPosterProps) {
  const qr = useMemo(() => buildQrSvgPath(REGISTRATION_LINK), [])
  const rings = useMemo(() => buildRingLines(), [])
  const displayContact = contact.trim() || DEFAULT_CONTACT

  return (
    <article
      className="signature-saturn-poster"
      aria-label="DEVCON 2027 — Signature Saturn Poster"
    >
      {/* Full-bleed daylight vector planet, sweeping rings, moon, and four-point stars */}
      <svg
        className="ss-art-svg"
        viewBox="0 0 297 420"
        width="297mm"
        height="420mm"
        aria-hidden="true"
      >
        <defs>
          {/* Soft sunlit atmospheric aura behind the sphere */}
          <radialGradient id="ss-planet-aura" cx="50%" cy="50%" r="50%">
            <stop offset="52%" stopColor="#C9BEE8" stopOpacity="0.3" />
            <stop offset="76%" stopColor="#EAE3F7" stopOpacity="0.14" />
            <stop offset="100%" stopColor="#FDFCF9" stopOpacity="0" />
          </radialGradient>

          {/* Soft luminous halo for the tiny moon */}
          <radialGradient id="ss-moon-halo" cx="50%" cy="50%" r="50%">
            <stop offset="32%" stopColor="#C9BEE8" stopOpacity="0.45" />
            <stop offset="68%" stopColor="#DDD5F2" stopOpacity="0.14" />
            <stop offset="100%" stopColor="#FDFCF9" stopOpacity="0" />
          </radialGradient>

          {/* Smooth continuous pearl-to-lilac latitude gradient across rotated planet */}
          <linearGradient id="ss-lat-gradient" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#F5EFFB" />
            <stop offset="14%" stopColor="#E2D9F4" />
            <stop offset="26%" stopColor="#FAF5EC" />
            <stop offset="37%" stopColor="#C9BEE8" />
            <stop offset="48%" stopColor="#F2E8D9" />
            <stop offset="60%" stopColor="#AE9CD6" />
            <stop offset="72%" stopColor="#CBBCE8" />
            <stop offset="84%" stopColor="#8A73B8" />
            <stop offset="100%" stopColor="#563F7E" />
          </linearGradient>

          {/* Sculptural lighting overlay (strong sunlit upper left -> deep velvety plum lower right) */}
          <radialGradient id="ss-sphere-lighting" cx="27%" cy="22%" r="80%">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.72" />
            <stop offset="24%" stopColor="#FFFDF8" stopOpacity="0.32" />
            <stop offset="48%" stopColor="#FDFCF9" stopOpacity="0" />
            <stop offset="70%" stopColor="#3B235B" stopOpacity="0.34" />
            <stop offset="88%" stopColor="#241638" stopOpacity="0.78" />
            <stop offset="100%" stopColor="#190E29" stopOpacity="0.9" />
          </radialGradient>

          {/* Specular pearl highlight near upper-left sunlit limb */}
          <radialGradient id="ss-sphere-specular" cx="26%" cy="21%" r="34%">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.78" />
            <stop offset="52%" stopColor="#F6EBDA" stopOpacity="0.24" />
            <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
          </radialGradient>

          {/* Very subtle bounce rim along the outer limb (centered on sphere, no inner lobe) */}
          <radialGradient id="ss-sphere-bounce" cx="44%" cy="42%" r="58%">
            <stop offset="80%" stopColor="#C9BEE8" stopOpacity="0" />
            <stop offset="94%" stopColor="#D6C7F0" stopOpacity="0.18" />
            <stop offset="100%" stopColor="#E6D2AB" stopOpacity="0.22" />
          </radialGradient>

          {/* Soft planet-cast shadow fading gracefully across the rear-right rings */}
          <radialGradient id="ss-ring-cast-shadow" cx="42%" cy="55%" r="58%">
            <stop offset="0%" stopColor="#241638" stopOpacity="0.62" />
            <stop offset="48%" stopColor="#241638" stopOpacity="0.36" />
            <stop offset="100%" stopColor="#241638" stopOpacity="0" />
          </radialGradient>

          {/* Soft curved ring shadow cast downward onto the planet surface */}
          <linearGradient id="ss-ring-shadow-on-planet" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#241638" stopOpacity="0" />
            <stop offset="28%" stopColor="#241638" stopOpacity="0.28" />
            <stop offset="56%" stopColor="#241638" stopOpacity="0.42" />
            <stop offset="82%" stopColor="#2B1844" stopOpacity="0.18" />
            <stop offset="100%" stopColor="#241638" stopOpacity="0" />
          </linearGradient>

          {/* Moon illumination (lit from upper left) */}
          <radialGradient id="ss-moon-fill" cx="30%" cy="26%" r="76%">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="42%" stopColor="#DDD3F2" />
            <stop offset="80%" stopColor="#6B5395" />
            <stop offset="100%" stopColor="#241638" />
          </radialGradient>

          {/* Delicate translucent band sheen behind rings */}
          <linearGradient id="ss-ring-wash" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#B8924A" stopOpacity="0" />
            <stop offset="22%" stopColor="#C9BEE8" stopOpacity="0.14" />
            <stop offset="52%" stopColor="#DFCA9D" stopOpacity="0.22" />
            <stop offset="84%" stopColor="#C9BEE8" stopOpacity="0.12" />
            <stop offset="100%" stopColor="#B8924A" stopOpacity="0.06" />
          </linearGradient>

          {/* Very gentle soft feather for latitude cloud veils */}
          <filter id="ss-soft-band" x="-20%" y="-80%" width="140%" height="260%">
            <feGaussianBlur stdDeviation="1.15" />
          </filter>

          {/* Gentle soft feather for ring shadow on planet */}
          <filter id="ss-soft-shadow" x="-20%" y="-100%" width="140%" height="300%">
            <feGaussianBlur stdDeviation="1.9" />
          </filter>

          {/* Planet silhouette clip */}
          <clipPath id="ss-planet-clip">
            <circle cx={CX} cy={CY} r={PLANET_R} />
          </clipPath>

          {/* Back half of tilted ring plane (above major axis -> behind planet) */}
          <clipPath id="ss-ring-back-clip">
            <rect x="-360" y="-120" width="720" height="120" />
          </clipPath>

          {/* Front half of tilted ring plane (below major axis -> in front of planet) */}
          <clipPath id="ss-ring-front-clip">
            <rect x="-360" y="0" width="720" height="120" />
          </clipPath>
        </defs>

        {/* Soft daylight lilac aura around Saturn */}
        <circle cx={CX} cy={CY} r={PLANET_R * 1.48} fill="url(#ss-planet-aura)" />

        {/* Subtle four-point stars in upper daylight sky */}
        <g>
          {STARS.map((star, idx) => (
            <path
              key={idx}
              d={fourPointStar(star.x, star.y, star.r, star.r * 0.24)}
              fill={star.fill}
              opacity={star.opacity}
            />
          ))}
        </g>

        {/* Tiny pearl-lilac moon with soft atmospheric glow */}
        <g>
          <circle cx="174" cy="34" r="11.5" fill="url(#ss-moon-halo)" />
          <circle cx="174" cy="34" r="4.8" fill="url(#ss-moon-fill)" />
          <circle cx="174" cy="34" r="4.8" fill="none" stroke="#B8924A" strokeWidth="0.16" opacity="0.4" />
        </g>

        {/* BACK HALF OF RINGS (passes behind Saturn) */}
        <g transform={`translate(${CX} ${CY}) rotate(${TILT_DEG})`}>
          <g clipPath="url(#ss-ring-back-clip)">
            <ellipse cx="0" cy="0" rx="224" ry={224 * RING_RATIO} fill="url(#ss-ring-wash)" />
            {rings.map((ring, idx) => (
              <ellipse
                key={`b-${idx}`}
                cx="0"
                cy="0"
                rx={ring.rx}
                ry={ring.ry}
                fill="none"
                stroke={ring.stroke}
                strokeWidth={ring.width}
                opacity={ring.opacity * 0.88}
              />
            ))}
            {/* Soft planet shadow cast behind Saturn onto the rear-right ring arc */}
            <ellipse cx="105" cy="-14" rx="78" ry="26" fill="url(#ss-ring-cast-shadow)" />
          </g>
        </g>

        {/* PLANET SPHERE */}
        <g clipPath="url(#ss-planet-clip)">
          {/* Smooth continuous pearl-lilac latitude base aligned to planet tilt */}
          <g transform={`translate(${CX} ${CY}) rotate(${TILT_DEG})`}>
            <rect
              x={-PLANET_R - 14}
              y={-PLANET_R - 14}
              width={(PLANET_R + 14) * 2}
              height={(PLANET_R + 14) * 2}
              fill="url(#ss-lat-gradient)"
            />

            {/* Gently curved, softly feathered atmospheric cloud bands */}
            <g filter="url(#ss-soft-band)">
              {CURVED_BANDS.map((band, idx) => (
                <path
                  key={`cband-${idx}`}
                  d={`M ${-PLANET_R - 18} ${band.y0} Q 0 ${band.yc} ${PLANET_R + 18} ${band.y0}`}
                  fill="none"
                  stroke={band.color}
                  strokeWidth={band.w}
                  opacity={band.opacity}
                />
              ))}
            </g>

            {/* Delicate curved ring shadow cast downward onto the sphere */}
            <path
              d={`M ${-PLANET_R - 14} 3 Q 0 23 ${PLANET_R + 14} 8 L ${PLANET_R + 14} 22 Q 0 38 ${-PLANET_R - 14} 15 Z`}
              fill="url(#ss-ring-shadow-on-planet)"
              filter="url(#ss-soft-shadow)"
            />
          </g>

          {/* Sculptural lighting, specular pearl highlight, and warm bounce rim */}
          <circle cx={CX} cy={CY} r={PLANET_R} fill="url(#ss-sphere-lighting)" />
          <circle cx={CX} cy={CY} r={PLANET_R} fill="url(#ss-sphere-specular)" />
          <circle cx={CX} cy={CY} r={PLANET_R} fill="url(#ss-sphere-bounce)" />
        </g>

        {/* Fine delicate champagne trace along lit perimeter */}
        <circle
          cx={CX}
          cy={CY}
          r={PLANET_R}
          fill="none"
          stroke="#B8924A"
          strokeWidth="0.16"
          opacity="0.26"
        />

        {/* FRONT HALF OF RINGS (sweeps diagonally across full page in front of Saturn) */}
        <g transform={`translate(${CX} ${CY}) rotate(${TILT_DEG})`}>
          <g clipPath="url(#ss-ring-front-clip)">
            <ellipse cx="0" cy="0" rx="208" ry={208 * RING_RATIO} fill="url(#ss-ring-wash)" opacity="0.65" />
            {rings.map((ring, idx) => (
              <ellipse
                key={`f-${idx}`}
                cx="0"
                cy="0"
                rx={ring.rx}
                ry={ring.ry}
                fill="none"
                stroke={ring.stroke}
                strokeWidth={ring.width}
                opacity={ring.opacity}
              />
            ))}
          </g>
        </g>
      </svg>

      {/* FOREGROUND TYPOGRAPHY & LAYOUT (strictly zero overlap with planet or rings) */}
      <div className="ss-content">
        {/* 1. KGRCET & CSEH logos, top left */}
        <header className="ss-top-left">
          <div className="ss-logos">
            <img
              className="ss-logo-kgrcet"
              src={kgrcetLogo}
              alt="KG Reddy College of Engineering & Technology"
            />
            <span className="ss-logo-divider" aria-hidden="true" />
            <img
              className="ss-logo-cseh"
              src={csehLogo}
              alt="Cybersecurity & Ethical Hacking Club"
            />
          </div>
          {/* The ONE permitted small script phrase */}
          <p className="ss-script-phrase">Where brilliance gathers</p>
        </header>

        {/* Clear daylight stage reserved exclusively for the ringed planet sweep */}
        <div className="ss-art-stage" aria-hidden="true" />

        {/* 3. "Devcon" signature in Pinyon Script, "2027" in Bodoni Moda tucked beneath */}
        <section className="ss-hero-lockup" aria-label="DEVCON 2027">
          <h1 className="ss-signature">Devcon</h1>
          <div className="ss-year-row">
            <span className="ss-year-rule" aria-hidden="true" />
            <span className="ss-year">{data.eventYear}</span>
          </div>
        </section>

        {/* 4. Format subtitle */}
        <p className="ss-format-label">A 3-Day National Level Hackathon</p>

        {/* 5. ₹2,00,000 Prize Pool — second most prominent */}
        <p className="ss-prize">
          <span className="ss-rupee">₹</span>2,00,000{' '}
          <span className="ss-prize-label">Prize Pool</span>
        </p>

        {/* 6. Dates | venue | ₹549 fee, split by gold hairlines */}
        <section className="ss-info-strip" aria-label="Dates, venue, and fee">
          <div className="ss-info-col">
            <span className="ss-info-main">11–13 March 2027</span>
            <span className="ss-info-sub">3 Days · 700+ Builders</span>
          </div>
          <div className="ss-info-col">
            <span className="ss-info-main">KGRCET, Hyderabad</span>
            <span className="ss-info-sub">Chilkur (V), Moinabad (M)</span>
          </div>
          <div className="ss-info-col">
            <span className="ss-info-main">
              <span className="ss-info-rupee">₹</span>549
            </span>
            <span className="ss-info-sub">Per participant</span>
          </div>
        </section>

        {/* 7. Five tracks as a numbered list in two columns */}
        <section className="ss-tracks-section" aria-label="Challenge tracks">
          <p className="ss-section-label">Challenge Tracks</p>
          <ol className="ss-tracks-grid">
            <li className="ss-track-item">
              <span className="ss-track-num">01</span>
              <span className="ss-track-name">{data.tracks[0]}</span>
            </li>
            <li className="ss-track-item">
              <span className="ss-track-num">04</span>
              <span className="ss-track-name">{data.tracks[3]}</span>
            </li>
            <li className="ss-track-item">
              <span className="ss-track-num">02</span>
              <span className="ss-track-name">{data.tracks[1]}</span>
            </li>
            <li className="ss-track-item">
              <span className="ss-track-num">05</span>
              <span className="ss-track-name">{data.tracks[4]}</span>
            </li>
            <li className="ss-track-item">
              <span className="ss-track-num">03</span>
              <span className="ss-track-name">{data.tracks[2]}</span>
            </li>
          </ol>
        </section>

        {/* 8. Bottom: QR (>= 45 mm) in plum, "Scan to register", website, contact */}
        <section className="ss-bottom-action" aria-label="Registration and contact">
          <div className="ss-qr-wrap">
            <svg
              className="ss-qr-svg"
              viewBox={`-2 -2 ${qr.size + 4} ${qr.size + 4}`}
              shapeRendering="crispEdges"
              role="img"
              aria-label={`QR code for ${REGISTRATION_LINK}`}
            >
              <rect x="-2" y="-2" width={qr.size + 4} height={qr.size + 4} fill="#FDFCF9" />
              <path d={qr.d} fill="#241638" />
            </svg>
          </div>
          <div className="ss-action-copy">
            <p className="ss-scan-label">Scan to register</p>
            <p className="ss-scan-url">{data.registrationUrl}</p>
            <p className="ss-contact">
              <span className="ss-contact-key">Contact</span>
              <span className="ss-contact-sep" aria-hidden="true">·</span>
              {displayContact}
            </p>
          </div>
        </section>

        {/* 9. Organisers and collaborators, small */}
        <footer className="ss-footer">
          {data.organizedBy}
          <span className="ss-footer-sep" aria-hidden="true">·</span>
          {data.inCollaborationWith}
        </footer>
      </div>
    </article>
  )
}
