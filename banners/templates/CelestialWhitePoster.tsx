import { useMemo } from 'react'
import QRCode from 'qrcode'
import kgrcetLogo from '../assets/kgrcet-logo.png'
import csehLogo from '../../certificates/assets/cseh-club-logo.png'
import { devconPosterData } from '../data/eventPoster'
import type { PosterData } from '../data/eventPoster'
import '../styles/celestial-white.css'

export interface CelestialWhitePosterProps {
  data?: PosterData
  contact?: string
}

const REGISTRATION_LINK = 'https://hackathon.cybersec-kgrcet.com'
const CELESTIAL_TRACKS = 'Cybersecurity · AI/ML · Web & App · Blockchain · Open Innovation'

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
 * CELESTIAL WHITE — Luminous light-mode sibling of CosmicPrimePoster.
 * Native A3 portrait (297 × 420 mm), warm white (#FCFBF8), royal purple (#2E1A5E),
 * soft lilac (#B9A8E3), champagne gold (#C2A15A). Zero boxes or borders.
 */
export function CelestialWhitePoster({ data = devconPosterData, contact = '' }: CelestialWhitePosterProps) {
  const qr = useMemo(() => buildQrSvgPath(REGISTRATION_LINK), [])
  const displayContact = contact.trim() || 'cseh@kgrcet.edu.in'

  return (
    <article className="celestial-white-poster" aria-label="DEVCON 2027 — Celestial White Poster">
      {/* Full-bleed vector cosmos: faint lilac nebula, scattered stars, two moons, dimensional ringed planet */}
      <svg
        className="cw-backdrop-svg"
        viewBox="0 0 297 420"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        <defs>
          {/* Very faint lilac nebula haze fading smoothly and completely into #FCFBF8 */}
          <radialGradient id="cw-nebula-main" cx="48%" cy="46%" r="50%">
            <stop offset="0%" stopColor="#B9A8E3" stopOpacity="0.34" />
            <stop offset="35%" stopColor="#CEC1EE" stopOpacity="0.18" />
            <stop offset="68%" stopColor="#EAE3FA" stopOpacity="0.06" />
            <stop offset="100%" stopColor="#FCFBF8" stopOpacity="0" />
          </radialGradient>

          <radialGradient id="cw-nebula-gold" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#C2A15A" stopOpacity="0.16" />
            <stop offset="50%" stopColor="#DFCBA0" stopOpacity="0.06" />
            <stop offset="100%" stopColor="#FCFBF8" stopOpacity="0" />
          </radialGradient>

          {/* Planet sphere: pearl white (top-left lit) -> soft lilac -> deep royal purple */}
          <radialGradient id="cw-sphere-base" cx="29%" cy="23%" r="76%">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="14%" stopColor="#F1ECFB" />
            <stop offset="34%" stopColor="#B9A8E3" />
            <stop offset="58%" stopColor="#5D3BA1" />
            <stop offset="82%" stopColor="#2E1A5E" />
            <stop offset="100%" stopColor="#160A33" />
          </radialGradient>

          {/* Top-left pearl specular sheen */}
          <radialGradient id="cw-pearl-highlight" cx="24%" cy="20%" r="42%">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.96" />
            <stop offset="42%" stopColor="#F6F1FD" stopOpacity="0.48" />
            <stop offset="100%" stopColor="#B9A8E3" stopOpacity="0" />
          </radialGradient>

          {/* Deep royal-purple terminator shadow across lower-right hemisphere */}
          <radialGradient id="cw-terminator" cx="76%" cy="76%" r="64%">
            <stop offset="0%" stopColor="#120729" stopOpacity="0.88" />
            <stop offset="44%" stopColor="#2E1A5E" stopOpacity="0.56" />
            <stop offset="76%" stopColor="#53388F" stopOpacity="0.14" />
            <stop offset="100%" stopColor="#53388F" stopOpacity="0" />
          </radialGradient>

          {/* Warm champagne bounce light reflected up from sunlit front gold ring */}
          <radialGradient id="cw-ring-bounce" cx="56%" cy="84%" r="42%">
            <stop offset="0%" stopColor="#E6C987" stopOpacity="0.46" />
            <stop offset="52%" stopColor="#C2A15A" stopOpacity="0.16" />
            <stop offset="100%" stopColor="#2E1A5E" stopOpacity="0" />
          </radialGradient>

          {/* Dimensional gold ring gradients (deepened antique gold + specular highlight) */}
          <linearGradient id="cw-gold-ring-rich" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#86641F" stopOpacity="0.28" />
            <stop offset="18%" stopColor="#B58E3C" stopOpacity="0.95" />
            <stop offset="44%" stopColor="#F6E9C6" stopOpacity="0.98" />
            <stop offset="68%" stopColor="#BA9442" stopOpacity="0.92" />
            <stop offset="86%" stopColor="#7E5C1B" stopOpacity="0.68" />
            <stop offset="100%" stopColor="#5E4412" stopOpacity="0.16" />
          </linearGradient>

          <linearGradient id="cw-gold-ring-deep" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#735316" stopOpacity="0.22" />
            <stop offset="22%" stopColor="#9E782B" stopOpacity="0.88" />
            <stop offset="50%" stopColor="#DFC487" stopOpacity="0.95" />
            <stop offset="78%" stopColor="#8C6821" stopOpacity="0.82" />
            <stop offset="100%" stopColor="#573E10" stopOpacity="0.14" />
          </linearGradient>

          {/* Shaded moon gradients (lit from top left) */}
          <radialGradient id="cw-moon-lilac" cx="30%" cy="28%" r="72%">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="38%" stopColor="#B9A8E3" />
            <stop offset="82%" stopColor="#43287B" />
            <stop offset="100%" stopColor="#2E1A5E" />
          </radialGradient>
          <radialGradient id="cw-moon-gold" cx="30%" cy="28%" r="72%">
            <stop offset="0%" stopColor="#FFF8E7" />
            <stop offset="45%" stopColor="#D8B973" />
            <stop offset="88%" stopColor="#8B6820" />
            <stop offset="100%" stopColor="#5E4412" />
          </radialGradient>

          {/* Clips & ring shadow mask (planet centered at 148.5, 105) */}
          <clipPath id="cw-planet-clip">
            <circle cx="148.5" cy="105" r="45" />
          </clipPath>
          <clipPath id="cw-ring-back-clip">
            <rect x="-135" y="-42" width="270" height="42" />
          </clipPath>
          <clipPath id="cw-ring-front-clip">
            <rect x="-135" y="0" width="270" height="42" />
          </clipPath>
          <mask id="cw-ring-annulus-mask">
            <rect x="-135" y="-42" width="270" height="44" fill="#000" />
            <ellipse cx="0" cy="0" rx="108" ry="20.6" fill="#fff" />
            <ellipse cx="0" cy="0" rx="56" ry="10.6" fill="#000" />
          </mask>

          <filter id="cw-soft" x="-25%" y="-25%" width="150%" height="150%">
            <feGaussianBlur stdDeviation="2.0" />
          </filter>
          <filter id="cw-glow" x="-40%" y="-40%" width="180%" height="180%">
            <feGaussianBlur stdDeviation="4.4" />
          </filter>
        </defs>

        {/* Faint lilac nebula haze fading smoothly into #FCFBF8 */}
        <circle cx="148.5" cy="105" r="134" fill="url(#cw-nebula-main)" />
        <ellipse cx="148.5" cy="105" rx="142" ry="48" transform="rotate(-13 148.5 105)" fill="url(#cw-nebula-gold)" />

        {/* Scattered gold & purple stars — denser near the planet, fading outward */}
        <g>
          {/* Gold 4-point stars */}
          <g fill="#C2A15A">
            <path d="M84 62 L84.5 65 L87.5 65.5 L84.5 66 L84 69 L83.5 66 L80.5 65.5 L83.5 65 Z" opacity="0.88" />
            <path d="M214 54 L214.6 57.6 L218.2 58.2 L214.6 58.8 L214 62.4 L213.4 58.8 L209.8 58.2 L213.4 57.6 Z" opacity="0.92" />
            <path d="M254 128 L254.4 130.5 L256.9 130.9 L254.4 131.3 L254 133.8 L253.6 131.3 L251.1 130.9 L253.6 130.5 Z" opacity="0.82" />
            <path d="M50 120 L50.4 122.4 L52.8 122.8 L50.4 123.2 L50 125.6 L49.6 123.2 L47.2 122.8 L49.6 122.4 Z" opacity="0.78" />
            <circle cx="96" cy="48" r="0.65" opacity="0.8" />
            <circle cx="118" cy="38" r="0.5" opacity="0.68" />
            <circle cx="188" cy="42" r="0.7" opacity="0.84" />
            <circle cx="204" cy="74" r="0.55" opacity="0.72" />
            <circle cx="72" cy="90" r="0.6" opacity="0.75" />
            <circle cx="228" cy="112" r="0.55" opacity="0.7" />
            <circle cx="92" cy="136" r="0.6" opacity="0.7" />
            <circle cx="212" cy="144" r="0.55" opacity="0.68" />
            <circle cx="34" cy="68" r="0.45" opacity="0.45" />
            <circle cx="264" cy="72" r="0.5" opacity="0.45" />
            <circle cx="48" cy="242" r="0.45" opacity="0.35" />
            <circle cx="256" cy="268" r="0.48" opacity="0.35" />
          </g>

          {/* Royal purple stars */}
          <g fill="#2E1A5E">
            <path d="M226 80 L226.4 82.2 L228.6 82.6 L226.4 83 L226 85.2 L225.6 83 L223.4 82.6 L225.6 82.2 Z" opacity="0.72" />
            <path d="M68 114 L68.35 115.9 L70.2 116.25 L68.35 116.6 L68 118.5 L67.65 116.6 L65.8 116.25 L67.65 115.9 Z" opacity="0.68" />
            <circle cx="106" cy="66" r="0.55" opacity="0.65" />
            <circle cx="176" cy="36" r="0.5" opacity="0.58" />
            <circle cx="202" cy="58" r="0.6" opacity="0.68" />
            <circle cx="88" cy="106" r="0.5" opacity="0.62" />
            <circle cx="216" cy="128" r="0.6" opacity="0.64" />
            <circle cx="114" cy="142" r="0.5" opacity="0.55" />
            <circle cx="192" cy="146" r="0.55" opacity="0.55" />
            <circle cx="42" cy="44" r="0.45" opacity="0.38" />
            <circle cx="258" cy="46" r="0.45" opacity="0.38" />
            <circle cx="28" cy="176" r="0.42" opacity="0.32" />
            <circle cx="268" cy="192" r="0.45" opacity="0.32" />
          </g>
        </g>

        {/* Thin gold moon orbit paths behind planet */}
        <g fill="none" stroke="#C2A15A">
          <ellipse cx="148.5" cy="105" rx="79" ry="52" transform="rotate(-18 148.5 105)" strokeWidth="0.34" opacity="0.56" />
          <ellipse cx="148.5" cy="105" rx="108" ry="67" transform="rotate(14 148.5 105)" strokeWidth="0.3" strokeDasharray="1.8 2.6" opacity="0.48" />
        </g>

        {/* BACK GOLD RINGS (4 distinct tilted rings of varied widths) */}
        <g transform="translate(148.5 105) rotate(-13)" clipPath="url(#cw-ring-back-clip)">
          <ellipse cx="0" cy="0" rx="84" ry="15.8" fill="none" stroke="#B9A8E3" strokeWidth="8" opacity="0.28" filter="url(#cw-glow)" />
          {/* Ring 1: Outer fine champagne ring */}
          <ellipse cx="0" cy="0" rx="105" ry="19.8" fill="none" stroke="url(#cw-gold-ring-deep)" strokeWidth="1.45" opacity="0.78" />
          {/* Ring 2: Broad luminous A-ring */}
          <ellipse cx="0" cy="0" rx="94.5" ry="17.8" fill="none" stroke="url(#cw-gold-ring-rich)" strokeWidth="5.4" opacity="0.88" />
          <ellipse cx="0" cy="0" rx="91.6" ry="17.3" fill="none" stroke="#7A5A1A" strokeWidth="0.6" opacity="0.58" />
          {/* Ring 3: Primary broad B-ring */}
          <ellipse cx="0" cy="0" rx="78" ry="14.7" fill="none" stroke="url(#cw-gold-ring-rich)" strokeWidth="8.2" opacity="0.92" />
          <ellipse cx="0" cy="0" rx="73.5" ry="13.8" fill="none" stroke="#FFF4D8" strokeWidth="0.75" opacity="0.88" />
          {/* Ring 4: Inner delicate C-ring */}
          <ellipse cx="0" cy="0" rx="61.5" ry="11.6" fill="none" stroke="url(#cw-gold-ring-deep)" strokeWidth="2.9" opacity="0.68" />

          {/* Soft planet shadow cast strictly across rear-right rings */}
          <g mask="url(#cw-ring-annulus-mask)">
            <ellipse cx="52" cy="-9" rx="40" ry="14.5" fill="#2E1A5E" opacity="0.52" filter="url(#cw-soft)" />
          </g>
        </g>

        {/* PLANET SPHERE */}
        <g>
          <circle cx="148.5" cy="105" r="45" fill="url(#cw-sphere-base)" />

          {/* Latitude cloud strata & ring shadow clipped inside planet sphere */}
          <g clipPath="url(#cw-planet-clip)" transform="rotate(-13 148.5 105)">
            <g filter="url(#cw-soft)" opacity="0.66">
              <ellipse cx="146" cy="72" rx="56" ry="6.8" fill="#FFFFFF" opacity="0.58" />
              <ellipse cx="149" cy="82" rx="60" ry="5.2" fill="#B9A8E3" opacity="0.56" />
              <ellipse cx="145" cy="91" rx="62" ry="6.0" fill="#6F4BB0" opacity="0.48" />
              <ellipse cx="151" cy="101" rx="63" ry="4.5" fill="#EDE6FA" opacity="0.36" />
              <ellipse cx="147" cy="111" rx="64" ry="6.5" fill="#3A1F70" opacity="0.6" />
              <ellipse cx="150" cy="122" rx="60" ry="5.5" fill="#221149" opacity="0.72" />
            </g>

            {/* Fine atmospheric shear wisps */}
            <g fill="none" stroke="#FFFFFF" strokeWidth="0.34" opacity="0.38">
              <path d="M98 79 Q148.5 85 199 77.5" />
              <path d="M94 92 Q148.5 98 203 90" />
              <path d="M98 110 Q148.5 116 199 108" />
            </g>

            {/* Soft shadow cast by rings across sphere equator */}
            <path d="M96 102 Q148.5 112 201 102 L201 113 Q148.5 122 96 112 Z" fill="#170A35" opacity="0.48" filter="url(#cw-soft)" />
          </g>

          {/* Pearl-white top-left highlight & royal-purple terminator */}
          <circle cx="148.5" cy="105" r="45" fill="url(#cw-pearl-highlight)" />
          <circle cx="148.5" cy="105" r="45" fill="url(#cw-ring-bounce)" />
          <circle cx="148.5" cy="105" r="45" fill="url(#cw-terminator)" />

          {/* Crisp pearlescent outer contour so the sphere holds sharp against warm white */}
          <circle cx="148.5" cy="105" r="45" fill="none" stroke="#4D3388" strokeWidth="0.48" opacity="0.48" />
        </g>

        {/* FRONT GOLD RINGS (passing cleanly in front of planet equator) */}
        <g transform="translate(148.5 105) rotate(-13)" clipPath="url(#cw-ring-front-clip)">
          <ellipse cx="0" cy="0" rx="84" ry="15.8" fill="none" stroke="#C2A15A" strokeWidth="7.5" opacity="0.18" filter="url(#cw-glow)" />
          {/* Ring 1 */}
          <ellipse cx="0" cy="0" rx="105" ry="19.8" fill="none" stroke="url(#cw-gold-ring-deep)" strokeWidth="1.6" opacity="0.86" />
          {/* Ring 2 */}
          <ellipse cx="0" cy="0" rx="94.5" ry="17.8" fill="none" stroke="url(#cw-gold-ring-rich)" strokeWidth="5.8" opacity="0.94" />
          <ellipse cx="0" cy="0" rx="91.6" ry="17.3" fill="none" stroke="#6E4F12" strokeWidth="0.65" opacity="0.65" />
          {/* Ring 3 */}
          <ellipse cx="0" cy="0" rx="78" ry="14.7" fill="none" stroke="url(#cw-gold-ring-rich)" strokeWidth="8.8" opacity="0.96" />
          <ellipse cx="0" cy="0" rx="73.5" ry="13.8" fill="none" stroke="#FFF6DF" strokeWidth="0.95" opacity="0.92" />
          {/* Ring 4 */}
          <ellipse cx="0" cy="0" rx="61.5" ry="11.6" fill="none" stroke="url(#cw-gold-ring-deep)" strokeWidth="3.2" opacity="0.78" />
        </g>

        {/* TWO SMALL SHADED MOONS ON THEIR GOLD ORBIT PATHS */}
        <g>
          <circle cx="81" cy="81" r="3.8" fill="url(#cw-moon-lilac)" stroke="#2E1A5E" strokeWidth="0.25" strokeOpacity="0.4" />
          <circle cx="247" cy="89" r="2.6" fill="url(#cw-moon-gold)" stroke="#6E4F12" strokeWidth="0.22" strokeOpacity="0.42" />
        </g>
      </svg>

      {/* Centred Content Stack */}
      <div className="cw-inner">
        {/* 1. KGRCET & CSEH logos */}
        <header className="cw-masthead">
          <img
            className="cw-logo-kgrcet"
            src={kgrcetLogo}
            alt="KG Reddy College of Engineering & Technology"
          />
          <img
            className="cw-logo-cseh"
            src={csehLogo}
            alt="Cybersecurity & Ethical Hacking Club"
          />
        </header>

        {/* 2. Planet Cavity */}
        <div className="cw-planet-window" aria-hidden="true" />

        {/* 3. DEVCON 2027 overlapping lower ring slightly */}
        <section className="cw-title-block" aria-label="Event identity and prize pool">
          <h1 className="cw-title">
            <span className="cw-title-main">{data.eventName}</span>
            <span className="cw-title-year">{data.eventYear}</span>
          </h1>

          {/* 4. National-Level Hackathon */}
          <p className="cw-subtitle">National-Level Hackathon</p>

          <span className="cw-accent-mark" aria-hidden="true" />

          {/* 5. ₹2,00,000 Prize Pool — large darkened gold serif */}
          <p className="cw-prize">
            <span className="cw-prize-rupee">₹</span>2,00,000 Prize Pool
          </p>

          {/* 6. 11–13 March 2027 · KGRCET, Hyderabad */}
          <p className="cw-date-venue">
            11–13 March 2027<span className="cw-sep-dot" aria-hidden="true">·</span>KGRCET, Hyderabad
          </p>
        </section>

        {/* 7. Purple QR (>= 55 mm) + Scan to register · ₹549 + website */}
        <section className="cw-qr-section" aria-label="Registration QR code">
          <div className="cw-qr-wrap">
            <svg
              className="cw-qr-svg"
              viewBox={`0 0 ${qr.size} ${qr.size}`}
              shapeRendering="crispEdges"
              role="img"
              aria-label={`QR code for ${REGISTRATION_LINK}`}
            >
              <rect width={qr.size} height={qr.size} fill="#FCFBF8" />
              <path d={qr.d} fill="#2E1A5E" />
            </svg>
          </div>
          <div className="cw-qr-caption">
            <p className="cw-qr-label">Scan to register · ₹549</p>
            <p className="cw-qr-url">{data.registrationUrl}</p>
          </div>
        </section>

        {/* 8. Footer: tracks in one line, then organisers, collaborators, department, contact */}
        <footer className="cw-footer" aria-label="Tracks, organizers, and contact">
          <p className="cw-footer-tracks">{CELESTIAL_TRACKS}</p>
          <p className="cw-footer-org">
            {data.organizedBy} · {data.inCollaborationWith}
          </p>
          <p className="cw-footer-meta">
            {data.initiatingDepartment} · {displayContact}
          </p>
        </footer>
      </div>
    </article>
  )
}
