import { useMemo } from 'react'
import QRCode from 'qrcode'
import kgrcetLogo from '../assets/kgrcet-logo.png'
import csehLogo from '../../certificates/assets/cseh-club-logo.png'
import { devconPosterData } from '../data/eventPoster'
import type { PosterData } from '../data/eventPoster'
import '../styles/cosmic-prime.css'

export interface CosmicPrimePosterProps {
  data?: PosterData
  contact?: string
}

const REGISTRATION_LINK = 'https://hackathon.cybersec-kgrcet.com'
const QUIET_TRACKS = 'Cybersecurity · AI/ML · Web & App · Blockchain · Open Innovation'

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
 * COSMIC PRIME — Minimalist flagship sibling of CosmicOrbitPoster.
 * Native A3 portrait (297 × 420 mm), scales cleanly to A4 (210 × 297 mm)
 * with every font kept >= 14.5pt at A3 (>= 10.25pt at A4).
 */
export function CosmicPrimePoster({ data = devconPosterData, contact = '' }: CosmicPrimePosterProps) {
  const qr = useMemo(() => buildQrSvgPath(REGISTRATION_LINK), [])
  const displayContact = contact.trim() || 'cseh@kgrcet.edu.in'

  return (
    <article className="cosmic-prime-poster" aria-label="DEVCON 2027 — Cosmic Prime Poster">
      {/* Full-bleed dark navy/purple cosmos & upgraded monumental ringed planet */}
      <svg
        className="cp-backdrop-svg"
        viewBox="0 0 297 420"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        <defs>
          {/* Planet Sphere Body Gradient (upper-left lit into deep obsidian terminator) */}
          <radialGradient id="cp-sphere-base" cx="32%" cy="26%" r="76%">
            <stop offset="0%" stopColor="#815ec4" />
            <stop offset="22%" stopColor="#4c2c8c" />
            <stop offset="50%" stopColor="#1e1545" />
            <stop offset="80%" stopColor="#090920" />
            <stop offset="100%" stopColor="#04040e" />
          </radialGradient>

          {/* Soft champagne sunlit crescent scattering */}
          <radialGradient id="cp-sunlit-rim" cx="22%" cy="20%" r="58%">
            <stop offset="0%" stopColor="#fbf0d6" stopOpacity="0.58" />
            <stop offset="28%" stopColor="#c4a2f0" stopOpacity="0.32" />
            <stop offset="64%" stopColor="#46267d" stopOpacity="0" />
          </radialGradient>

          {/* Subtle warm bounce-light reflected up from the sunlit front ring */}
          <radialGradient id="cp-ring-bounce" cx="56%" cy="86%" r="50%">
            <stop offset="0%" stopColor="#f2d69b" stopOpacity="0.22" />
            <stop offset="48%" stopColor="#7f59c4" stopOpacity="0.1" />
            <stop offset="100%" stopColor="#050613" stopOpacity="0" />
          </radialGradient>

          {/* Deep terminator shadow across lower-right hemisphere */}
          <radialGradient id="cp-terminator" cx="76%" cy="74%" r="64%">
            <stop offset="0%" stopColor="#02030a" stopOpacity="0.95" />
            <stop offset="46%" stopColor="#040511" stopOpacity="0.72" />
            <stop offset="76%" stopColor="#07081a" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#07081a" stopOpacity="0" />
          </radialGradient>

          {/* Expansive layered atmospheric halo */}
          <radialGradient id="cp-atmo-halo" cx="50%" cy="50%" r="50%">
            <stop offset="46%" stopColor="#764ec9" stopOpacity="0.48" />
            <stop offset="62%" stopColor="#402482" stopOpacity="0.28" />
            <stop offset="80%" stopColor="#21144d" stopOpacity="0.1" />
            <stop offset="100%" stopColor="#050613" stopOpacity="0" />
          </radialGradient>

          {/* Soft nebula wash behind ring plane */}
          <radialGradient id="cp-ring-ambient" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#f6e7c2" stopOpacity="0.26" />
            <stop offset="45%" stopColor="#8f63d9" stopOpacity="0.18" />
            <stop offset="100%" stopColor="#050613" stopOpacity="0" />
          </radialGradient>

          {/* Champagne & violet glowing ring gradients */}
          <linearGradient id="cp-ring-gold" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#785826" stopOpacity="0.06" />
            <stop offset="16%" stopColor="#dfc082" stopOpacity="0.78" />
            <stop offset="44%" stopColor="#fdf3dc" stopOpacity="0.96" />
            <stop offset="68%" stopColor="#d9b478" stopOpacity="0.78" />
            <stop offset="86%" stopColor="#8d62bd" stopOpacity="0.34" />
            <stop offset="100%" stopColor="#462d73" stopOpacity="0.04" />
          </linearGradient>

          <linearGradient id="cp-ring-violet" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#4e2e82" stopOpacity="0.04" />
            <stop offset="20%" stopColor="#ab86ee" stopOpacity="0.62" />
            <stop offset="48%" stopColor="#f6e7c2" stopOpacity="0.54" />
            <stop offset="76%" stopColor="#7a4fba" stopOpacity="0.56" />
            <stop offset="100%" stopColor="#2f1a55" stopOpacity="0.02" />
          </linearGradient>

          {/* Soft ring shadow masked strictly inside the rear-right ring annulus (zero sky box!) */}
          <mask id="cp-ring-annulus-mask">
            <rect x="-150" y="-40" width="300" height="42" fill="#000" />
            <ellipse cx="0" cy="0" rx="135.5" ry="25.8" fill="#fff" />
            <ellipse cx="0" cy="0" rx="70.5" ry="13.2" fill="#000" />
          </mask>

          {/* Planet surface clip */}
          <clipPath id="cp-planet-clip">
            <circle cx="148.5" cy="111" r="46" />
          </clipPath>

          {/* Ring depth masks (back half vs front half in rotated ring space) */}
          <clipPath id="cp-ring-back-clip">
            <rect x="-175" y="-65" width="350" height="65" />
          </clipPath>
          <clipPath id="cp-ring-front-clip">
            <rect x="-175" y="0" width="350" height="65" />
          </clipPath>

          {/* Volumetric soft blurs */}
          <filter id="cp-soft" x="-25%" y="-25%" width="150%" height="150%">
            <feGaussianBlur stdDeviation="2.1" />
          </filter>
          <filter id="cp-glow" x="-40%" y="-40%" width="180%" height="180%">
            <feGaussianBlur stdDeviation="5.2" />
          </filter>
          <filter id="cp-rim-glow" x="-40%" y="-40%" width="180%" height="180%">
            <feGaussianBlur stdDeviation="1.6" />
          </filter>
        </defs>

        {/* Restrained luxury starfield */}
        <g fill="#f6efe2">
          <circle cx="30" cy="48" r="0.46" opacity="0.58" />
          <circle cx="52" cy="76" r="0.32" opacity="0.42" />
          <circle cx="24" cy="128" r="0.4" opacity="0.38" />
          <circle cx="72" cy="34" r="0.38" opacity="0.46" />
          <circle cx="232" cy="40" r="0.44" opacity="0.55" />
          <circle cx="268" cy="66" r="0.34" opacity="0.44" />
          <circle cx="272" cy="118" r="0.48" opacity="0.42" />
          <circle cx="246" cy="144" r="0.32" opacity="0.38" />
          <circle cx="44" cy="168" r="0.36" opacity="0.34" />
          <circle cx="218" cy="176" r="0.4" opacity="0.3" />
          <circle cx="34" cy="252" r="0.34" opacity="0.28" />
          <circle cx="266" cy="284" r="0.38" opacity="0.28" />
          <circle cx="76" cy="336" r="0.3" opacity="0.26" />
          <circle cx="248" cy="354" r="0.36" opacity="0.28" />
          <circle cx="198" cy="46" r="0.28" opacity="0.4" />
          <circle cx="98" cy="60" r="0.3" opacity="0.35" />
        </g>

        {/* Three delicate 4-point champagne glint stars */}
        <g fill="#f6e7c2" opacity="0.7">
          <path d="M242 52 L242.5 55.2 L245.7 55.7 L242.5 56.2 L242 59.4 L241.5 56.2 L238.3 55.7 L241.5 55.2 Z" />
          <path d="M46 88 L46.4 90.4 L48.8 90.8 L46.4 91.2 L46 93.6 L45.6 91.2 L43.2 90.8 L45.6 90.4 Z" opacity="0.75" />
          <path d="M258 156 L258.35 158 L260.4 158.35 L258.35 158.7 L258 160.7 L257.65 158.7 L255.6 158.35 L257.65 158 Z" opacity="0.55" />
        </g>

        {/* Precision orbital hairlines framing the planet */}
        <g fill="none" stroke="#dfc082" strokeWidth="0.22" opacity="0.2">
          <circle cx="148.5" cy="111" r="71" strokeDasharray="2 3.2" />
          <circle cx="148.5" cy="111" r="98" opacity="0.5" />
          <line x1="20" y1="111" x2="277" y2="111" opacity="0.28" />
        </g>

        {/* Soft glowing atmospheric halo behind planet */}
        <circle cx="148.5" cy="111" r="80" fill="url(#cp-atmo-halo)" />
        <ellipse cx="148.5" cy="111" rx="142" ry="34" transform="rotate(-13 148.5 111)" fill="url(#cp-ring-ambient)" />

        {/* BACK RING SYSTEM (behind planet sphere) */}
        <g transform="translate(148.5 111) rotate(-13)" clipPath="url(#cp-ring-back-clip)">
          <ellipse cx="0" cy="0" rx="112" ry="21.2" fill="none" stroke="#8a62d1" strokeWidth="12" opacity="0.24" filter="url(#cp-glow)" />
          <ellipse cx="0" cy="0" rx="134" ry="25.2" fill="none" stroke="url(#cp-ring-gold)" strokeWidth="1.6" opacity="0.62" />
          <ellipse cx="0" cy="0" rx="121" ry="22.8" fill="none" stroke="url(#cp-ring-violet)" strokeWidth="8.2" opacity="0.68" />
          <ellipse cx="0" cy="0" rx="115.5" ry="21.8" fill="none" stroke="url(#cp-ring-gold)" strokeWidth="0.95" opacity="0.86" />
          {/* Cassini gap */}
          <ellipse cx="0" cy="0" rx="96" ry="18.1" fill="none" stroke="url(#cp-ring-gold)" strokeWidth="9.4" opacity="0.76" />
          <ellipse cx="0" cy="0" rx="88.5" ry="16.7" fill="none" stroke="#f8ebd0" strokeWidth="0.7" opacity="0.72" />
          <ellipse cx="0" cy="0" rx="73.5" ry="13.8" fill="none" stroke="url(#cp-ring-violet)" strokeWidth="4.8" opacity="0.46" />
          {/* Realistic shadow cast by the planet sphere strictly onto the rear-right rings */}
          <g mask="url(#cp-ring-annulus-mask)">
            <ellipse cx="54" cy="-10" rx="44" ry="16" fill="#03040e" opacity="0.62" filter="url(#cp-soft)" />
          </g>
        </g>

        {/* PLANET SPHERE */}
        <g>
          <circle cx="148.5" cy="111" r="46" fill="url(#cp-sphere-base)" />

          {/* Clipped latitude cloud strata & shear lines */}
          <g clipPath="url(#cp-planet-clip)" transform="rotate(-13 148.5 111)">
            <g filter="url(#cp-soft)" opacity="0.72">
              <ellipse cx="148.5" cy="76" rx="58" ry="7.8" fill="#9a78de" opacity="0.48" />
              <ellipse cx="145" cy="87" rx="61" ry="5.6" fill="#e5c88a" opacity="0.38" />
              <ellipse cx="150" cy="96.5" rx="63" ry="6.8" fill="#523196" opacity="0.58" />
              <ellipse cx="144" cy="107" rx="64" ry="4.8" fill="#f8ebd0" opacity="0.32" />
              <ellipse cx="152" cy="117" rx="66" ry="7.4" fill="#2d1d60" opacity="0.68" />
              <ellipse cx="146" cy="127" rx="63" ry="5.4" fill="#7c52bd" opacity="0.42" />
              <ellipse cx="150" cy="138" rx="60" ry="8.5" fill="#181238" opacity="0.78" />
            </g>

            {/* Delicate atmospheric shear streaks */}
            <g fill="none" stroke="#f6e7c2" strokeWidth="0.32" opacity="0.26">
              <path d="M96 84.5 Q148.5 91 201 83" />
              <path d="M92 98 Q148.5 104 205 95.5" />
              <path d="M96 115 Q148.5 121 201 112.5" />
              <path d="M102 128.5 Q148.5 133 195 126.5" />
            </g>

            {/* Soft ring shadow falling across equator */}
            <path d="M94 108 Q148.5 119 204 108 L204 120 Q148.5 130 94 119 Z" fill="#03040e" opacity="0.52" filter="url(#cp-soft)" />
          </g>

          {/* Upper-left sunlit atmospheric scattering rim */}
          <circle cx="148.5" cy="111" r="46" fill="url(#cp-sunlit-rim)" />

          {/* Lower reflected champagne bounce light from the front ring */}
          <circle cx="148.5" cy="111" r="46" fill="url(#cp-ring-bounce)" />

          {/* Lower-right terminator shadow */}
          <circle cx="148.5" cy="111" r="46" fill="url(#cp-terminator)" />

          {/* Luminous backlit upper-left crescent rim */}
          <path
            d="M111.5 84.2 A46 46 0 0 1 177.5 75.2"
            fill="none"
            stroke="#fbf0d6"
            strokeWidth="1.05"
            opacity="0.82"
            filter="url(#cp-rim-glow)"
          />
          <circle cx="148.5" cy="111" r="46" fill="none" stroke="#dfc082" strokeWidth="0.28" opacity="0.34" />
        </g>

        {/* FRONT RING SYSTEM (over planet equator for true 3D depth & glow) */}
        <g transform="translate(148.5 111) rotate(-13)" clipPath="url(#cp-ring-front-clip)">
          <ellipse cx="0" cy="0" rx="112" ry="21.2" fill="none" stroke="#f0d599" strokeWidth="9.5" opacity="0.22" filter="url(#cp-glow)" />
          <ellipse cx="0" cy="0" rx="134" ry="25.2" fill="none" stroke="url(#cp-ring-gold)" strokeWidth="1.9" opacity="0.72" />
          <ellipse cx="0" cy="0" rx="121" ry="22.8" fill="none" stroke="url(#cp-ring-violet)" strokeWidth="8.8" opacity="0.82" />
          <ellipse cx="0" cy="0" rx="115.5" ry="21.8" fill="none" stroke="url(#cp-ring-gold)" strokeWidth="1.1" opacity="0.95" />
          <ellipse cx="0" cy="0" rx="96" ry="18.1" fill="none" stroke="url(#cp-ring-gold)" strokeWidth="9.8" opacity="0.88" />
          <ellipse cx="0" cy="0" rx="88.5" ry="16.7" fill="none" stroke="#fdf3dc" strokeWidth="0.85" opacity="0.88" />
          <ellipse cx="0" cy="0" rx="73.5" ry="13.8" fill="none" stroke="url(#cp-ring-violet)" strokeWidth="5.2" opacity="0.54" />
          {/* Specular champagne shimmer on front sunlit arc */}
          <path d="M-86 10.6 A102 19.2 0 0 0 18 18.8" fill="none" stroke="#fff7e3" strokeWidth="1.4" opacity="0.58" filter="url(#cp-rim-glow)" />
        </g>
      </svg>

      {/* Perimeter Hairline Frame & Corner Ticks */}
      <div className="cp-frame" aria-hidden="true">
        <span className="cp-corner tl" />
        <span className="cp-corner tr" />
        <span className="cp-corner bl" />
        <span className="cp-corner br" />
      </div>

      <div className="cp-inner">
        {/* 1. Small, clean KGRCET and CSEH logos */}
        <header className="cp-masthead">
          <div className="cp-logo-plaque">
            <img
              className="cp-logo-kgrcet"
              src={kgrcetLogo}
              alt="KG Reddy College of Engineering & Technology"
            />
            <span className="cp-logo-divider" aria-hidden="true" />
            <img
              className="cp-logo-cseh"
              src={csehLogo}
              alt="Cybersecurity & Ethical Hacking Club"
            />
          </div>
        </header>

        {/* 2. Planet Hero Window */}
        <div className="cp-planet-window" aria-hidden="true" />

        {/* 3. DEVCON 2027 overlapping lower ring slightly */}
        <section className="cp-title-block" aria-label="DEVCON 2027">
          <h1 className="cp-title">
            <span className="cp-title-main">{data.eventName}</span>
            <span className="cp-title-year">{data.eventYear}</span>
          </h1>

          {/* 4. National-Level Hackathon */}
          <p className="cp-subtitle">National-Level Hackathon</p>

          <div className="cp-ornament" aria-hidden="true">
            <span className="cp-ornament-line" />
            <span className="cp-ornament-diamond" />
            <span className="cp-ornament-line" />
          </div>

          {/* 5. ₹2,00,000 Prize Pool — second most prominent text */}
          <p className="cp-prize">
            <span className="cp-prize-rupee">₹</span>2,00,000 Prize Pool
          </p>

          {/* 6. Dates & Venue */}
          <p className="cp-date-venue">
            11–13 March 2027<span className="cp-sep-dot" aria-hidden="true">·</span>KGRCET, Hyderabad
          </p>
        </section>

        {/* 7. QR Code on an ivory tile */}
        <section className="cp-qr-section" aria-label="Registration QR code">
          <div className="cp-qr-tile">
            <svg
              className="cp-qr-svg"
              viewBox={`0 0 ${qr.size} ${qr.size}`}
              shapeRendering="crispEdges"
              role="img"
              aria-label={`QR code for ${REGISTRATION_LINK}`}
            >
              <rect width={qr.size} height={qr.size} fill="#f8f4ec" />
              <path d={qr.d} fill="#0b0816" />
            </svg>
          </div>
          <div className="cp-qr-caption">
            <p className="cp-qr-label">Scan to register · ₹549</p>
            <p className="cp-qr-url">{data.registrationUrl}</p>
          </div>
        </section>

        {/* 8. Quiet Footer */}
        <footer className="cp-footer" aria-label="Tracks, organizers, and contact">
          <p className="cp-footer-tracks">{QUIET_TRACKS}</p>
          <p className="cp-footer-org">
            {data.organizedBy} · {data.inCollaborationWith}
          </p>
          <p className="cp-footer-meta">
            {data.initiatingDepartment} · {displayContact}
          </p>
        </footer>
      </div>
    </article>
  )
}
