import { useMemo } from 'react'
import QRCode from 'qrcode'
import kgrcetLogo from '../assets/kgrcet-logo.png'
import csehLogo from '../../certificates/assets/cseh-club-logo.png'
import { devconPosterData } from '../data/eventPoster'
import type { PosterData } from '../data/eventPoster'
import '../styles/cipher-vault.css'

export interface CipherVaultPosterProps {
  data?: PosterData
  contact?: string
}

const REGISTRATION_LINK = 'https://hackathon.cybersec-kgrcet.com'
const VAULT_TRACKS = 'Cybersecurity · AI/ML · Web & App · Blockchain · Open Innovation'

const CX = 77
const CY = 77

/**
 * Generates mathematically smooth banknote-style guilloche wave paths:
 * N phase-shifted sinusoidal radial curves around (CX, CY).
 */
function buildGuillochePaths(
  midRadius: number,
  amplitude: number,
  petals: number,
  waves: number
) {
  const paths: string[] = []
  const steps = 360
  for (let w = 0; w < waves; w += 1) {
    const phase = (w / waves) * Math.PI * 2
    let d = ''
    for (let s = 0; s <= steps; s += 1) {
      const theta = (s / steps) * Math.PI * 2
      const r = midRadius + amplitude * Math.sin(petals * theta + phase)
      const x = (CX + r * Math.cos(theta)).toFixed(2)
      const y = (CY + r * Math.sin(theta)).toFixed(2)
      d += s === 0 ? `M${x} ${y}` : ` L${x} ${y}`
    }
    paths.push(`${d} Z`)
  }
  return paths
}

/**
 * Generates 120 radial combination-dial ticks around the outer perimeter.
 */
function buildDialTicks() {
  const ticks: { x1: string; y1: string; x2: string; y2: string; width: number }[] = []
  const count = 120
  for (let i = 0; i < count; i += 1) {
    const theta = (i / count) * Math.PI * 2 - Math.PI / 2
    const isMajor = i % 10 === 0
    const isMid = !isMajor && i % 5 === 0
    const rInner = isMajor ? 67.4 : isMid ? 68.8 : 70.6
    const rOuter = 73.8
    const width = isMajor ? 0.44 : isMid ? 0.34 : 0.26
    ticks.push({
      x1: (CX + rInner * Math.cos(theta)).toFixed(2),
      y1: (CY + rInner * Math.sin(theta)).toFixed(2),
      x2: (CX + rOuter * Math.cos(theta)).toFixed(2),
      y2: (CY + rOuter * Math.sin(theta)).toFixed(2),
      width,
    })
  }
  return ticks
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

// ASCII binary for "DEVCON 2027 · " repeated cleanly for a seamless 360° ring
const BINARY_RING_TEXT =
  '01000100 01000101 01010110 01000011 01001111 01001110 00100000 00110010 00110000 00110010 00110111 00100000 '

/**
 * CIPHER VAULT — Engraved Bank Vault Seal Poster (Native A3: 297 × 420 mm).
 * Deep emerald (#0B2E26), engraved gold (#C9A45C), ivory (#F3EDDD).
 * Cinzel for DEVCON, Cormorant Garamond for the prize, Inter for details.
 */
export function CipherVaultPoster({ data = devconPosterData, contact = '' }: CipherVaultPosterProps) {
  const displayContact = contact.trim() || 'cseh@kgrcet.edu.in'

  const seal = useMemo(() => {
    const outerGuilloche = buildGuillochePaths(58.4, 5.4, 24, 9)
    const innerGuilloche = buildGuillochePaths(32.5, 6.2, 16, 7)
    const ticks = buildDialTicks()
    return { outerGuilloche, innerGuilloche, ticks }
  }, [])

  const qr = useMemo(() => buildQrSvgPath(REGISTRATION_LINK), [])

  return (
    <article className="cipher-vault-poster" aria-label="DEVCON 2027 — Cipher Vault Poster">
      {/* Engraved double hairline frame */}
      <div className="cv-frame" aria-hidden="true">
        <div className="cv-frame-inner" />
      </div>

      <div className="cv-inner">
        {/* 1. KGRCET & CSEH logos on small ivory tiles, left and right */}
        <header className="cv-header">
          <div className="cv-logo-tile">
            <img
              className="cv-logo-kgrcet"
              src={kgrcetLogo}
              alt="KG Reddy College of Engineering & Technology"
            />
          </div>
          <div className="cv-logo-tile">
            <img
              className="cv-logo-cseh"
              src={csehLogo}
              alt="Cybersecurity & Ethical Hacking Club"
            />
          </div>
        </header>

        {/* 2. Hero Art: 150 mm engraved bank vault seal (pure vector SVG, >= 0.25 mm strokes) */}
        <div className="cv-seal-wrap" aria-hidden="true">
          <svg
            className="cv-seal-svg"
            viewBox="0 0 154 154"
            xmlns="http://www.w3.org/2000/svg"
          >
            <defs>
              {/* Circular path for the thin ring of small binary digits (r = 46.2 mm) */}
              <path
                id="cv-binary-ring-path"
                d={`M ${CX} ${CY - 46.2} A 46.2 46.2 0 1 1 ${CX - 0.01} ${CY - 46.2}`}
              />
            </defs>

            {/* Outer dial enclosure rings */}
            <circle cx={CX} cy={CY} r="75.6" fill="none" stroke="#C9A45C" strokeWidth="0.45" opacity="0.88" />
            <circle cx={CX} cy={CY} r="74.2" fill="none" stroke="#C9A45C" strokeWidth="0.26" opacity="0.55" />
            <circle cx={CX} cy={CY} r="67.2" fill="none" stroke="#C9A45C" strokeWidth="0.34" opacity="0.85" />

            {/* Combination-dial tick marks */}
            <g stroke="#C9A45C" strokeLinecap="butt">
              {seal.ticks.map((t, idx) => (
                <line
                  key={idx}
                  x1={t.x1}
                  y1={t.y1}
                  x2={t.x2}
                  y2={t.y2}
                  strokeWidth={t.width}
                  opacity={t.width > 0.3 ? 0.92 : 0.65}
                />
              ))}
            </g>

            {/* Outer guilloche currency-note weave band (r ≈ 52..65 mm) */}
            <circle cx={CX} cy={CY} r="65.2" fill="none" stroke="#C9A45C" strokeWidth="0.28" opacity="0.65" />
            <g fill="none" stroke="#C9A45C" strokeWidth="0.26" opacity="0.62">
              {seal.outerGuilloche.map((d, idx) => (
                <path key={idx} d={d} />
              ))}
            </g>
            <circle cx={CX} cy={CY} r="51.6" fill="none" stroke="#C9A45C" strokeWidth="0.34" opacity="0.88" />

            {/* Thin ring of small binary digits (r = 46.2 mm) */}
            <circle cx={CX} cy={CY} r="50.4" fill="none" stroke="#C9A45C" strokeWidth="0.26" opacity="0.5" />
            <text className="cv-binary-text">
              <textPath href="#cv-binary-ring-path" startOffset="0%" textLength="290">
                {BINARY_RING_TEXT}
              </textPath>
            </text>
            <circle cx={CX} cy={CY} r="42.1" fill="none" stroke="#C9A45C" strokeWidth="0.34" opacity="0.88" />

            {/* Inner guilloche security-weave band (r ≈ 25..40 mm) */}
            <circle cx={CX} cy={CY} r="40.9" fill="none" stroke="#C9A45C" strokeWidth="0.26" opacity="0.55" />
            <g fill="none" stroke="#C9A45C" strokeWidth="0.26" opacity="0.68">
              {seal.innerGuilloche.map((d, idx) => (
                <path key={idx} d={d} />
              ))}
            </g>
            <circle cx={CX} cy={CY} r="24.2" fill="none" stroke="#C9A45C" strokeWidth="0.4" opacity="0.92" />

            {/* Central vault lock escutcheon */}
            <circle cx={CX} cy={CY} r="21.4" fill="#08241D" stroke="#C9A45C" strokeWidth="0.3" opacity="0.95" />
            <circle cx={CX} cy={CY} r="18.6" fill="none" stroke="#C9A45C" strokeWidth="0.28" opacity="0.65" />

            {/* Four cardinal lock rivets */}
            <g fill="#C9A45C">
              <circle cx={CX} cy={CY - 20.0} r="0.85" />
              <circle cx={CX + 20.0} cy={CY} r="0.85" />
              <circle cx={CX} cy={CY + 20.0} r="0.85" />
              <circle cx={CX - 20.0} cy={CY} r="0.85" />
            </g>

            {/* Clean symmetrical solid-gold keyhole at the centre */}
            <g fill="#C9A45C">
              <circle cx={CX} cy={71.0} r="5.8" />
              <polygon points="74.8,75.2 79.2,75.2 81.2,89.4 72.8,89.4" />
            </g>
          </svg>
        </div>

        {/* 3–6. Core Identity & Prize */}
        <section className="cv-identity" aria-label="Event identity and prize pool">
          <h1 className="cv-title">DEVCON 2027</h1>
          <p className="cv-subtitle">National-Level Hackathon</p>
          <p className="cv-prize">
            <span className="cv-prize-rupee">₹</span>2,00,000 Prize Pool
          </p>
          <p className="cv-date-venue">
            11–13 March 2027<span className="cv-gold-dot" aria-hidden="true">·</span>KGRCET, Hyderabad
          </p>
        </section>

        {/* 7. QR (>= 55mm) on ivory tile + registration details beside it */}
        <section className="cv-action" aria-label="Registration QR code">
          <div className="cv-qr-tile">
            <svg
              className="cv-qr-svg"
              viewBox={`0 0 ${qr.size} ${qr.size}`}
              shapeRendering="crispEdges"
              role="img"
              aria-label={`QR code for ${REGISTRATION_LINK}`}
            >
              <rect width={qr.size} height={qr.size} fill="#F3EDDD" />
              <path d={qr.d} fill="#07211B" />
            </svg>
          </div>
          <div className="cv-action-copy">
            <p className="cv-cta-title">Scan to register</p>
            <p className="cv-cta-fee">
              <span className="cv-cta-fee-rupee">₹</span>549 per participant
            </p>
            <p className="cv-cta-url">{data.registrationUrl}</p>
          </div>
        </section>

        {/* 8. Footer */}
        <footer className="cv-footer" aria-label="Tracks, organizers, and contact">
          <p className="cv-footer-tracks">{VAULT_TRACKS}</p>
          <p className="cv-footer-org">
            {data.organizedBy} · {data.inCollaborationWith}
          </p>
          <p className="cv-footer-meta">
            {data.initiatingDepartment} · {displayContact}
          </p>
        </footer>
      </div>
    </article>
  )
}
