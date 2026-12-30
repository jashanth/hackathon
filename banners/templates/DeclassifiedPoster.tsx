import { useMemo } from 'react'
import QRCode from 'qrcode'
import kgrcetLogo from '../assets/kgrcet-logo.png'
import csehLogo from '../assets/cseh-club-logo.png'
import { devconPosterData } from '../data/eventPoster'
import type { PosterData } from '../data/eventPoster'
import '../styles/declassified.css'

export interface DeclassifiedPosterProps {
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

// Fine technical network diagram nodes (NO fingerprint, NO government emblems)
const NET_NODES = [
  { id: '01', x: 24, y: 20, r: 2.2 },
  { id: '02', x: 66, y: 12, r: 1.9 },
  { id: '03', x: 112, y: 22, r: 2.1 },
  { id: '04', x: 168, y: 16, r: 1.9 },
  { id: '05', x: 218, y: 26, r: 2.0 },
  { id: '06', x: 248, y: 14, r: 1.7 },
  { id: '07', x: 48, y: 46, r: 2.0 },
  { id: '08', x: 132, y: 42, r: 3.1, target: true },
  { id: '09', x: 204, y: 48, r: 2.1 },
  { id: '10', x: 86, y: 60, r: 1.8 },
  { id: '11', x: 176, y: 62, r: 1.8 },
  { id: '12', x: 240, y: 58, r: 1.7 },
  { id: '13', x: 18, y: 58, r: 1.6 },
]

const NET_EDGES: Array<[number, number]> = [
  [0, 1], [1, 2], [2, 3], [3, 4], [4, 5],
  [0, 6], [1, 6], [2, 7], [3, 7], [3, 8],
  [4, 8], [5, 11], [6, 9], [6, 7], [7, 8],
  [7, 9], [7, 10], [8, 10], [8, 11], [9, 10],
  [6, 12], [10, 11], [2, 9], [4, 10],
]

/**
 * DECLASSIFIED — Opened Intelligence Dossier Poster (Native A3 Portrait: 297 × 420 mm).
 * Paper #F6F3EC, ink #141414, signal red #C8281E, subtle paper grain & one fold crease.
 * Type: Archivo Black (DEVCON, prize), Courier Prime (file text), Inter (small details).
 */
export function DeclassifiedPoster({
  data = devconPosterData,
  contact = '',
}: DeclassifiedPosterProps) {
  const qr = useMemo(() => buildQrSvgPath(REGISTRATION_LINK), [])
  const displayContact = contact.trim() || DEFAULT_CONTACT

  return (
    <article
      className="declassified-poster"
      aria-label="DEVCON 2027 — Declassified Poster"
    >
      {/* Subtle tactile paper grain overlay */}
      <svg className="dc-grain-svg" viewBox="0 0 297 420" width="297mm" height="420mm" aria-hidden="true">
        <defs>
          <filter id="dc-paper-noise" x="0%" y="0%" width="100%" height="100%">
            <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="1" stitchTiles="stitch" />
            <feColorMatrix type="saturate" values="0" />
          </filter>
        </defs>
        <rect width="297" height="420" filter="url(#dc-paper-noise)" opacity="0.048" />
      </svg>

      {/* Single horizontal dossier fold crease across the middle */}
      <div className="dc-fold-crease" aria-hidden="true" />

      <div className="dc-inner">
        {/* 1. KGRCET & CSEH logos, "Case file: DEVCON-2027" */}
        <header className="dc-header">
          <div className="dc-logos">
            <img
              className="dc-logo-kgrcet"
              src={kgrcetLogo}
              alt="KG Reddy College of Engineering & Technology"
            />
            <span className="dc-logo-rule" aria-hidden="true" />
            <img
              className="dc-logo-cseh"
              src={csehLogo}
              alt="Cybersecurity & Ethical Hacking Club"
            />
          </div>
          <div className="dc-case-meta">
            <span className="dc-case-id">Case file: {data.eventName}-{data.eventYear}</span>
            <span className="dc-case-status">STATUS: OPENED</span>
          </div>
        </header>

        <div className="dc-rule-top" aria-hidden="true" />

        {/* 2. HERO: Technical network diagram + peeling redaction bars + DECLASSIFIED stamp + huge DEVCON */}
        <section className="dc-hero" aria-label="DEVCON 2027 Declassified">
          {/* Fine technical network diagram (one node circled in signal red) */}
          <svg
            className="dc-network-svg"
            viewBox="0 0 265 70"
            width="265mm"
            height="70mm"
            aria-hidden="true"
          >
            {/* Technical grid & target telemetry rings */}
            <g stroke="rgba(20,20,20,0.08)" strokeWidth="0.25">
              <line x1="0" y1="35" x2="265" y2="35" strokeDasharray="2 2" />
              <line x1="132" y1="0" x2="132" y2="70" strokeDasharray="2 2" />
            </g>
            <g fill="none" stroke="rgba(20,20,20,0.22)" strokeWidth="0.3" strokeDasharray="1.6 1.6">
              <circle cx="132" cy="42" r="17" />
              <circle cx="132" cy="42" r="28" opacity="0.55" />
            </g>

            {/* Edges */}
            <g stroke="#141414" strokeWidth="0.32" opacity="0.42">
              {NET_EDGES.map(([a, b], idx) => (
                <line
                  key={`e-${idx}`}
                  x1={NET_NODES[a].x}
                  y1={NET_NODES[a].y}
                  x2={NET_NODES[b].x}
                  y2={NET_NODES[b].y}
                />
              ))}
            </g>

            {/* Nodes */}
            {NET_NODES.map((node) => (
              <g key={node.id}>
                <circle
                  cx={node.x}
                  cy={node.y}
                  r={node.r}
                  fill={node.target ? '#C8281E' : '#141414'}
                />
                {node.target && (
                  <>
                    <circle cx={node.x} cy={node.y} r="8.2" fill="none" stroke="#C8281E" strokeWidth="0.7" />
                    <circle cx={node.x} cy={node.y} r="11.4" fill="none" stroke="#C8281E" strokeWidth="0.3" strokeDasharray="1.8 1.2" />
                    <line x1={node.x - 14} y1={node.y} x2={node.x - 9.4} y2={node.y} stroke="#C8281E" strokeWidth="0.5" />
                    <line x1={node.x + 9.4} y1={node.y} x2={node.x + 14} y2={node.y} stroke="#C8281E" strokeWidth="0.5" />
                    <line x1={node.x} y1={node.y - 14} x2={node.x} y2={node.y - 9.4} stroke="#C8281E" strokeWidth="0.5" />
                    <line x1={node.x} y1={node.y + 9.4} x2={node.x} y2={node.y + 14} stroke="#C8281E" strokeWidth="0.5" />
                  </>
                )}
              </g>
            ))}

            {/* Small vector tick labels (kept purely graphic inside diagram) */}
            <text x="145" y="34" fill="#C8281E" fontFamily="Courier Prime, monospace" fontSize="3.4" fontWeight="700">
              NODE-08 // TARGET
            </text>
          </svg>

          {/* Red rubber stamp "DECLASSIFIED" */}
          <div className="dc-stamp" aria-hidden="true">
            DECLASSIFIED
          </div>

          {/* Peeling black redaction bars around DEVCON (never covering any letter!) */}
          <div className="dc-wordmark-stage">
            <svg className="dc-peel-top" viewBox="0 0 210 24" aria-hidden="true">
              {/* Shadow beneath lifted tape */}
              <polygon points="10,20 148,14 198,3 196,22 12,23" fill="rgba(20,20,20,0.16)" />
              {/* Flat adhered left portion of redaction strip */}
              <polygon points="0,12 138,10 138,19 0,21" fill="#141414" />
              {/* Curled/peeled-back right flap */}
              <polygon points="138,10 198,1 200,9 138,19" fill="#3B3A37" />
              <line x1="138" y1="10" x2="138" y2="19" stroke="#6E6C66" strokeWidth="0.6" />
            </svg>

            <h1 className="dc-devcon">{data.eventName}</h1>

            <svg className="dc-peel-bottom" viewBox="0 0 230 24" aria-hidden="true">
              {/* Shadow beneath lifted tape */}
              <polygon points="18,4 94,9 218,8 216,18 96,17 16,22" fill="rgba(20,20,20,0.16)" />
              {/* Curled left flap peeling away */}
              <polygon points="12,18 76,6 76,15 16,23" fill="#3E3C38" />
              {/* Adhered right portion of redaction strip */}
              <polygon points="76,6 226,4 226,13 76,15" fill="#141414" />
              <line x1="76" y1="6" x2="76" y2="15" stroke="#6E6C66" strokeWidth="0.6" />
            </svg>
          </div>
        </section>

        {/* 3. Format subtitle */}
        <p className="dc-format">A 3-Day National Level Hackathon</p>

        {/* 4. Reward: ₹2,00,000 Prize Pool */}
        <p className="dc-prize">
          <span className="dc-reward-tag">Reward:</span>{' '}
          <span className="dc-rupee">₹</span>2,00,000 Prize Pool
        </p>

        {/* 5. Dates, venue, and ₹549 as typed form fields */}
        <section className="dc-form-grid" aria-label="Case file parameters">
          <div className="dc-field">
            <span className="dc-field-label">DATES</span>
            <span className="dc-field-value">11–13 March 2027 (3 Days · 700+ Builders)</span>
          </div>
          <div className="dc-field">
            <span className="dc-field-label">VENUE</span>
            <span className="dc-field-value">KGRCET Campus, Chilkur (V), Moinabad (M), Hyderabad</span>
          </div>
          <div className="dc-field dc-field-last">
            <span className="dc-field-label">ENTRY FEE</span>
            <span className="dc-field-value">
              <span className="dc-field-rupee">₹</span>549 per participant
            </span>
          </div>
        </section>

        {/* 6. Objectives: the five tracks */}
        <section className="dc-objectives" aria-label="Objectives">
          <p className="dc-section-heading">
            <span className="dc-red-dot" aria-hidden="true" />
            Objectives
          </p>
          <ol className="dc-obj-grid">
            {data.tracks.map((track, idx) => (
              <li className="dc-obj-item" key={track}>
                <span className="dc-obj-code">0{idx + 1}.</span>
                <span className="dc-obj-text">{track}</span>
              </li>
            ))}
          </ol>
        </section>

        {/* 7. QR (>= 45 mm) as "Scan to accept the mission", website, contact */}
        <section className="dc-action-row" aria-label="Mission registration and contact">
          <div className="dc-qr-box">
            <svg
              className="dc-qr-svg"
              viewBox={`-1 -1 ${qr.size + 2} ${qr.size + 2}`}
              shapeRendering="crispEdges"
              role="img"
              aria-label={`QR code for ${REGISTRATION_LINK}`}
            >
              <rect x="-1" y="-1" width={qr.size + 2} height={qr.size + 2} fill="#FFFFFF" />
              <path d={qr.d} fill="#141414" />
            </svg>
          </div>
          <div className="dc-action-copy">
            <p className="dc-mission-title">Scan to accept the mission</p>
            <p className="dc-url">{data.registrationUrl}</p>
            <p className="dc-contact">
              <strong>CONTACT:</strong> {displayContact}
            </p>
          </div>
        </section>

        {/* 8. Organisers and collaborators */}
        <footer className="dc-footer">
          {data.organizedBy} · {data.inCollaborationWith}
        </footer>
      </div>
    </article>
  )
}
