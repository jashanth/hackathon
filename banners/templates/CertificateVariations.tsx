import type { ReactNode } from 'react'
import {
  CertificateLogoStrip,
  DEFAULT_CERT_FIELDS,
  resolveCertFields,
} from './certificateShared'
import type { CertificateFields } from './certificateShared'
import '../styles/certificate-variations.css'

export interface CertVariationProps {
  fields?: CertificateFields
}

const SIGNATORIES = [
  { role: 'Student Coordinator', org: 'CSEH Club' },
  { role: 'Faculty Coordinator', org: 'CSEH Club' },
  { role: 'Head of Department', org: 'CSE · KGRCET' },
  { role: 'Principal', org: 'KGRCET' },
]

function CertBodyCopy({
  displayCollege,
  displayTeam,
  displayRank,
  isMerit,
}: {
  displayCollege: string
  displayTeam: string
  displayRank: string
  isMerit: boolean
}) {
  return (
    <>
      of{' '}
      <b contentEditable suppressContentEditableWarning spellCheck={false}>
        {displayCollege}
      </b>
      , as a member of team{' '}
      <b contentEditable suppressContentEditableWarning spellCheck={false}>
        {displayTeam}
      </b>
      ,{' '}
      {isMerit ? (
        <>
          for securing <b>{displayRank}</b> in{' '}
        </>
      ) : (
        <>for successfully participating in </>
      )}
      <b>DEVCON 2027</b>, a 3-day national level hackathon held on{' '}
      <b>11–13 March 2027</b> at KG Reddy College of Engineering &amp; Technology,
      Hyderabad, organised by the <b>Cybersecurity &amp; Ethical Hacking Club</b> in
      collaboration with <b>Blockchain Club</b> &amp; <b>CSI Student Chapter</b>
      {isMerit ? ', in recognition of outstanding technical innovation.' : '.'}
    </>
  )
}

function SignatoryCells({
  className,
  insertCenter,
}: {
  className: string
  insertCenter?: ReactNode
}) {
  return (
    <>
      {SIGNATORIES.slice(0, 2).map((s) => (
        <div className={className} key={s.role}>
          <span aria-hidden="true" />
          <b contentEditable suppressContentEditableWarning spellCheck={false}>
            {s.role}
          </b>
          <small>{s.org}</small>
        </div>
      ))}
      {insertCenter}
      {SIGNATORIES.slice(2).map((s) => (
        <div className={className} key={s.role}>
          <span aria-hidden="true" />
          <b contentEditable suppressContentEditableWarning spellCheck={false}>
            {s.role}
          </b>
          <small>{s.org}</small>
        </div>
      ))}
    </>
  )
}

function GoldSealSvg({
  idPrefix,
  isMerit,
  darkCenter,
  className,
}: {
  idPrefix: string
  isMerit: boolean
  darkCenter: boolean
  className: string
}) {
  const stroke = darkCenter ? '#eccf8e' : '#9b7428'
  const centerFill = darkCenter ? '#090916' : '#0b2e26'
  const textFill = '#eccf8e'
  const wordFill = '#fcf0cc'

  return (
    <svg className={className} viewBox="0 0 120 120" aria-label="DEVCON 2027 official seal">
      <defs>
        <radialGradient id={`${idPrefix}-foil`} cx="0.35" cy="0.3" r="0.8">
          <stop offset="0" stopColor="#fcf0cc" />
          <stop offset="0.55" stopColor="#eccf8e" />
          <stop offset="1" stopColor="#9c7328" />
        </radialGradient>
        <path
          id={`${idPrefix}-arc`}
          d="M60 60 m-37 0 a37 37 0 1 1 74 0 a37 37 0 1 1 -74 0"
        />
      </defs>
      <circle cx="60" cy="60" r="56" fill="none" stroke={`url(#${idPrefix}-foil)`} strokeWidth="2.5" strokeDasharray="3 2" />
      <circle cx="60" cy="60" r="50" fill={centerFill} stroke={stroke} strokeWidth="1.4" />
      <circle cx="60" cy="60" r="44" fill="none" stroke={stroke} strokeWidth="0.6" />
      <circle cx="60" cy="60" r="29" fill="none" stroke={stroke} strokeWidth="0.5" />
      <text fontFamily="JetBrains Mono, monospace" fontSize="6.4" letterSpacing="1.8" fill={textFill}>
        <textPath href={`#${idPrefix}-arc`} startOffset="0" textLength="230">
          KGRCET · DEVCON 2027 · CSEH · BLOCKCHAIN · CSI ·
        </textPath>
      </text>
      <text
        x="60"
        y="58"
        textAnchor="middle"
        fontFamily="Cormorant Garamond, serif"
        fontStyle="italic"
        fontSize="17"
        fill={wordFill}
      >
        {isMerit ? 'Merit' : 'Honour'}
      </text>
      <text
        x="60"
        y="72"
        textAnchor="middle"
        fontFamily="JetBrains Mono, monospace"
        fontSize="5.4"
        letterSpacing="1.5"
        fill={textFill}
      >
        VERIFIED
      </text>
    </svg>
  )
}

/**
 * Variation 1: Obsidian Cosmos — Dark celestial luxury matching the main site.
 */
export function CertObsidianCosmos({ fields = DEFAULT_CERT_FIELDS }: CertVariationProps) {
  const { isMerit, displayName, displayTeam, displayCollege, displayRank, displaySerial } =
    resolveCertFields(fields)

  return (
    <article
      className="cert-var cert-v-obsidian"
      aria-label={`DEVCON 2027 Obsidian Cosmos ${isMerit ? 'Merit' : 'Participation'} Certificate`}
    >
      <svg className="cert-var-svg" viewBox="0 0 297 210" fill="none" aria-hidden="true">
        <ellipse
          cx="148.5"
          cy="115"
          rx="126"
          ry="42"
          stroke="#eccf8e"
          strokeOpacity="0.16"
          strokeWidth="0.35"
          transform="rotate(-8 148.5 115)"
        />
        <ellipse
          cx="148.5"
          cy="115"
          rx="142"
          ry="50"
          stroke="#9b6bff"
          strokeOpacity="0.18"
          strokeWidth="0.28"
          strokeDasharray="2 3"
          transform="rotate(6 148.5 115)"
        />
      </svg>

      <div className="cert-obs-frame" aria-hidden="true" />

      <div className="cert-obs-inner">
        <CertificateLogoStrip surface="plaque" />

        <div className="cert-obs-kicker">KGRCET · DEVCON 2027 · NATIONAL HACKATHON</div>

        <h1 className="cert-obs-title">Certificate</h1>
        <p className="cert-obs-subtitle">
          {isMerit ? 'of Merit & Excellence' : 'of Participation'}
        </p>

        {isMerit && (
          <span className="cert-obs-rank" contentEditable suppressContentEditableWarning spellCheck={false}>
            {displayRank}
          </span>
        )}

        <p className="cert-obs-lede">THIS IS PROUDLY PRESENTED TO</p>
        <p className="cert-obs-name" contentEditable suppressContentEditableWarning spellCheck={false}>
          {displayName}
        </p>

        <p className="cert-obs-body">
          <CertBodyCopy
            displayCollege={displayCollege}
            displayTeam={displayTeam}
            displayRank={displayRank}
            isMerit={isMerit}
          />
        </p>

        <footer className="cert-obs-footer">
          <SignatoryCells
            className="cert-obs-sign"
            insertCenter={
              <GoldSealSvg
                idPrefix="obs"
                isMerit={isMerit}
                darkCenter
                className="cert-obs-seal"
              />
            }
          />
        </footer>
      </div>

      <span className="cert-obs-serial">CERT NO. {displaySerial}</span>
    </article>
  )
}

/**
 * Variation 2: Sovereign Emerald — Deep emerald perimeter framing an ivory charter.
 */
export function CertRoyalEmerald({ fields = DEFAULT_CERT_FIELDS }: CertVariationProps) {
  const { isMerit, displayName, displayTeam, displayCollege, displayRank, displaySerial } =
    resolveCertFields(fields)

  return (
    <article
      className="cert-var cert-v-emerald"
      aria-label={`DEVCON 2027 Sovereign Emerald ${isMerit ? 'Merit' : 'Participation'} Certificate`}
    >
      <div className="cert-em-parchment">
        <CertificateLogoStrip surface="plain" />

        <div className="cert-em-banner">DEVCON 2027 · NATIONAL HACKATHON</div>

        <h1 className="cert-em-title">CERTIFICATE</h1>
        <p className="cert-em-sub">
          {isMerit ? 'of Merit' : 'of Participation'}
        </p>

        {isMerit && (
          <span className="cert-em-rank" contentEditable suppressContentEditableWarning spellCheck={false}>
            {displayRank}
          </span>
        )}

        <p className="cert-em-lede">This is awarded to</p>
        <p className="cert-em-name" contentEditable suppressContentEditableWarning spellCheck={false}>
          {displayName}
        </p>

        <p className="cert-em-body">
          <CertBodyCopy
            displayCollege={displayCollege}
            displayTeam={displayTeam}
            displayRank={displayRank}
            isMerit={isMerit}
          />
        </p>

        <footer className="cert-em-footer">
          <SignatoryCells
            className="cert-em-sign"
            insertCenter={
              <GoldSealSvg
                idPrefix="em"
                isMerit={isMerit}
                darkCenter={false}
                className="cert-em-seal"
              />
            }
          />
        </footer>

        <span className="cert-em-serial">NO. {displaySerial}</span>
      </div>
    </article>
  )
}

/**
 * Variation 3: Ivory Imperial — Asymmetric royal plum ceremonial ribbon + editorial ivory.
 */
export function CertIvoryImperial({ fields = DEFAULT_CERT_FIELDS }: CertVariationProps) {
  const { isMerit, displayName, displayTeam, displayCollege, displayRank, displaySerial } =
    resolveCertFields(fields)

  return (
    <article
      className="cert-var cert-v-imperial"
      aria-label={`DEVCON 2027 Ivory Imperial ${isMerit ? 'Merit' : 'Participation'} Certificate`}
    >
      <aside className="cert-imp-ribbon" aria-hidden="true">
        <span className="cert-imp-ribbon-tag">KGRCET · DEVCON 2027</span>
        <GoldSealSvg idPrefix="imp" isMerit={isMerit} darkCenter className="cert-imp-seal" />
        <span className="cert-imp-ribbon-tag">HYDERABAD · INDIA</span>
      </aside>

      <div className="cert-imp-main">
        <CertificateLogoStrip surface="plain" />

        <div className="cert-imp-header-line">
          NATIONAL EDITION · 11–13 MARCH 2027 · KGRCET
        </div>

        <h1 className="cert-imp-title">
          Certificate <em>{isMerit ? 'of Merit' : 'of Participation'}</em>
        </h1>

        {isMerit && (
          <span className="cert-imp-rank" contentEditable suppressContentEditableWarning spellCheck={false}>
            {displayRank}
          </span>
        )}

        <p className="cert-imp-lede">PROUDLY PRESENTED TO</p>
        <p className="cert-imp-name" contentEditable suppressContentEditableWarning spellCheck={false}>
          {displayName}
        </p>

        <p className="cert-imp-body">
          <CertBodyCopy
            displayCollege={displayCollege}
            displayTeam={displayTeam}
            displayRank={displayRank}
            isMerit={isMerit}
          />
        </p>

        <footer className="cert-imp-footer">
          <SignatoryCells className="cert-imp-sign" />
        </footer>

        <span className="cert-imp-serial">SERIAL // {displaySerial}</span>
      </div>
    </article>
  )
}

/**
 * Variation 4: Tech Blueprint White — Minimal engineering grid with PCB corners & all logos.
 */
export function CertTechBlueprint({ fields = DEFAULT_CERT_FIELDS }: CertVariationProps) {
  const { isMerit, displayName, displayTeam, displayCollege, displayRank, displaySerial } =
    resolveCertFields(fields)

  return (
    <article
      className="cert-var cert-v-blueprint"
      aria-label={`DEVCON 2027 Tech Blueprint ${isMerit ? 'Merit' : 'Participation'} Certificate`}
    >
      <svg className="cert-var-svg" viewBox="0 0 297 210" fill="none" aria-hidden="true">
        <defs>
          <pattern id="bp-dot" width="7" height="7" patternUnits="userSpaceOnUse">
            <circle cx="1" cy="1" r="0.28" fill="#0c1220" fillOpacity="0.12" />
          </pattern>
        </defs>
        <rect x="8" y="8" width="281" height="194" fill="url(#bp-dot)" />
        <g stroke="#1d4ed8" strokeOpacity="0.28" strokeWidth="0.35">
          <path d="M8 48 H24 L32 40 H54" />
          <circle cx="54" cy="40" r="1.2" fill="#ffffff" stroke="#1d4ed8" strokeOpacity="0.55" />
          <path d="M289 162 H271 L263 170 H241" />
          <circle cx="241" cy="170" r="1.2" fill="#ffffff" stroke="#1d4ed8" strokeOpacity="0.55" />
        </g>
      </svg>

      <div className="cert-bp-frame" aria-hidden="true" />

      <div className="cert-bp-inner">
        <header className="cert-bp-topbar">
          <CertificateLogoStrip surface="plain" />
          <div className="cert-bp-tag">
            <div>DEVCON // 2027</div>
            <div>{displaySerial}</div>
          </div>
        </header>

        <p className="cert-bp-kicker">
          {isMerit ? '01 // MERIT RECOGNITION' : '01 // VERIFIED PARTICIPATION'}
        </p>

        <h1 className="cert-bp-title">
          Certificate <span>{isMerit ? 'of Merit' : 'of Participation'}</span>
        </h1>

        {isMerit && (
          <span className="cert-bp-rank" contentEditable suppressContentEditableWarning spellCheck={false}>
            {displayRank}
          </span>
        )}

        <p className="cert-bp-lede">RECIPIENT</p>
        <p className="cert-bp-name" contentEditable suppressContentEditableWarning spellCheck={false}>
          {displayName}
        </p>

        <p className="cert-bp-body">
          <CertBodyCopy
            displayCollege={displayCollege}
            displayTeam={displayTeam}
            displayRank={displayRank}
            isMerit={isMerit}
          />
        </p>

        <footer className="cert-bp-footer">
          <SignatoryCells
            className="cert-bp-sign"
            insertCenter={null}
          />
          <div className="cert-bp-verify">
            <div>STATUS: VERIFIED</div>
            <div>0x2027 · KGRCET</div>
          </div>
        </footer>
      </div>
    </article>
  )
}
