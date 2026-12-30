import kgrcetLogo from '../assets/kgrcet-logo.png'
import csehLogo from '../assets/cseh-club-logo.png'
import '../styles/certificate.css'

export type CertificateVariant = 'dark' | 'light'
export type CertificateType = 'participation' | 'merit'

export interface CertificateFields {
  certType: CertificateType
  name: string
  team: string
  college: string
  rank: string
  serial: string
}

export interface DevconCertificateProps {
  variant: CertificateVariant
  fields?: CertificateFields
}

const DEFAULT_FIELDS: CertificateFields = {
  certType: 'participation',
  name: '',
  team: '',
  college: '',
  rank: '',
  serial: '',
}

const SCALLOP_PATH =
  'M60.00 1.00 L64.62 7.20 L70.25 1.90 L73.72 8.81 L80.18 4.56 L82.40 11.97 L89.50 8.90 L90.40 16.58 L97.92 14.80 L97.48 22.52 L105.20 22.08 L103.42 29.60 L111.10 30.50 L108.03 37.60 L115.44 39.82 L111.19 46.28 L118.10 49.75 L112.80 55.38 L119.00 60.00 L112.80 64.62 L118.10 70.25 L111.19 73.72 L115.44 80.18 L108.03 82.40 L111.10 89.50 L103.42 90.40 L105.20 97.92 L97.48 97.48 L97.92 105.20 L90.40 103.42 L89.50 111.10 L82.40 108.03 L80.18 115.44 L73.72 111.19 L70.25 118.10 L64.62 112.80 L60.00 119.00 L55.38 112.80 L49.75 118.10 L46.28 111.19 L39.82 115.44 L37.60 108.03 L30.50 111.10 L29.60 103.42 L22.08 105.20 L22.52 97.48 L14.80 97.92 L16.58 90.40 L8.90 89.50 L11.97 82.40 L4.56 80.18 L8.81 73.72 L1.90 70.25 L7.20 64.62 L1.00 60.00 L7.20 55.38 L1.90 49.75 L8.81 46.28 L4.56 39.82 L11.97 37.60 L8.90 30.50 L16.58 29.60 L14.80 22.08 L22.52 22.52 L22.08 14.80 L29.60 16.58 L30.50 8.90 L37.60 11.97 L39.82 4.56 L46.28 8.81 L49.75 1.90 L55.38 7.20Z'

const CORNER_PATH = 'M2 30 V8 A6 6 0 0 1 8 2 H30 M6 30 V10 A4 4 0 0 1 10 6 H30'

/**
 * DEVCON 2027 Official Certificate (A4 Landscape: 297 × 210 mm).
 * Reconstructed in React from the former certificates/certificate.html (dark)
 * and certificates/certificate-light.html (light).
 */
export function DevconCertificate({
  variant,
  fields = DEFAULT_FIELDS,
}: DevconCertificateProps) {
  const isMerit = fields.certType === 'merit'
  const isLight = variant === 'light'

  const displayName = fields.name.trim() || 'Participant Name'
  const displayTeam = fields.team.trim() || 'Team Name'
  const displayCollege = fields.college.trim() || 'College Name'
  const displayRank = fields.rank.trim() || 'Winner'
  const displaySerial =
    fields.serial.trim() || `KGRH27-${isMerit ? 'M' : 'P'}-0001`

  const ringGradId = `cert-${variant}-ring`
  const foilGradId = `cert-${variant}-foil`
  const sealArcId = `cert-${variant}-seal-arc`

  const accentStroke = isLight ? '#805a10' : '#eccf8e'
  const starFill = isLight ? '#5a2d84' : '#f7f2e4'
  const planetFill = isLight ? '#5a2d84' : '#1a1a4a'
  const sealCenterFill = isLight ? '#fffcf5' : '#0a1032'
  const sealTextFill = isLight ? '#5e400a' : '#eccf8e'
  const sealWordFill = isLight ? '#5a2d84' : '#fcf0cc'

  return (
    <article
      className={`devcon-cert is-${variant}${isMerit ? ' is-merit' : ''}`}
      aria-label={`DEVCON 2027 ${isMerit ? 'Merit' : 'Participation'} Certificate (${variant})`}
    >
      <svg
        className="cert-art"
        viewBox="0 0 297 210"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={ringGradId} x1="0" x2="1">
            <stop offset="0" stopColor={accentStroke} stopOpacity="0" />
            <stop offset=".5" stopColor={accentStroke} stopOpacity={isLight ? '.42' : '.55'} />
            <stop offset="1" stopColor={accentStroke} stopOpacity="0" />
          </linearGradient>
        </defs>
        {/* Ringed world watermark */}
        <g opacity={isLight ? '.65' : '.5'}>
          <circle cx="262" cy="182" r="34" fill={planetFill} opacity={isLight ? '.09' : '.55'} />
          <ellipse
            cx="262"
            cy="182"
            rx="62"
            ry="13"
            fill="none"
            stroke={`url(#${ringGradId})`}
            strokeWidth=".6"
            transform="rotate(-16 262 182)"
          />
          <ellipse
            cx="262"
            cy="182"
            rx="72"
            ry="16"
            fill="none"
            stroke={`url(#${ringGradId})`}
            strokeWidth=".3"
            transform="rotate(-16 262 182)"
          />
        </g>
        {/* Circuit traces */}
        <g fill="none" stroke={accentStroke} strokeWidth=".22" opacity=".28">
          <path d="M14 70 H30 L38 62 H58" />
          <circle cx="58" cy="62" r=".9" fill={accentStroke} />
          <path d="M14 140 H26 L34 148 H50" />
          <circle cx="50" cy="148" r=".9" fill={accentStroke} />
          <path d="M283 60 H268 L260 52 H244" />
          <circle cx="244" cy="52" r=".9" fill={accentStroke} />
          <path d="M283 120 H272 L264 128 H250" />
          <circle cx="250" cy="128" r=".9" fill={accentStroke} />
        </g>
        {/* Sparse stars */}
        <g fill={starFill} opacity={isLight ? '.32' : '.55'}>
          <circle cx="40" cy="30" r=".35" />
          <circle cx="86" cy="18" r=".25" />
          <circle cx="210" cy="24" r=".3" />
          <circle cx="250" cy="36" r=".4" />
          <circle cx="24" cy="100" r=".3" />
          <circle cx="276" cy="92" r=".25" />
          <circle cx="64" cy="186" r=".3" />
          <circle cx="150" cy="196" r=".25" />
        </g>
      </svg>

      <div className="cert-frame" aria-hidden="true" />
      <svg className="cert-corner tl" viewBox="0 0 32 32" aria-hidden="true">
        <path d={CORNER_PATH} />
        <circle cx="2" cy="30" r="1.2" fill={accentStroke} />
      </svg>
      <svg className="cert-corner tr" viewBox="0 0 32 32" aria-hidden="true">
        <path d={CORNER_PATH} />
        <circle cx="2" cy="30" r="1.2" fill={accentStroke} />
      </svg>
      <svg className="cert-corner bl" viewBox="0 0 32 32" aria-hidden="true">
        <path d={CORNER_PATH} />
        <circle cx="2" cy="30" r="1.2" fill={accentStroke} />
      </svg>
      <svg className="cert-corner br" viewBox="0 0 32 32" aria-hidden="true">
        <path d={CORNER_PATH} />
        <circle cx="2" cy="30" r="1.2" fill={accentStroke} />
      </svg>

      <div className="cert-content">
        <header className="cert-masthead">
          <div className="cert-plate left">
            <img src={kgrcetLogo} alt="KG Reddy College of Engineering & Technology" />
          </div>
          <div className="cert-event">
            <span className="cert-eyebrow">KGRCET&apos;S</span>
            <span className="cert-name">DEVCON 2027</span>
            <span className="cert-meta">NATIONAL LEVEL HACKATHON</span>
          </div>
          <div className="cert-plate right">
            <img src={csehLogo} alt="Cybersecurity & Ethical Hacking Club" />
          </div>
        </header>

        <h1 className="cert-title">
          Certificate
          <em>{isMerit ? 'of Merit' : 'of Participation'}</em>
        </h1>

        <div className="cert-rule" aria-hidden="true">
          <svg viewBox="0 0 10 10">
            <path d="M5 0 L6.2 3.8 L10 5 L6.2 6.2 L5 10 L3.8 6.2 L0 5 L3.8 3.8 Z" />
          </svg>
        </div>

        {isMerit && (
          <span className="cert-rank" contentEditable suppressContentEditableWarning spellCheck={false}>
            {displayRank}
          </span>
        )}

        <p className="cert-lede">This is proudly presented to</p>
        <p className="cert-recipient" contentEditable suppressContentEditableWarning spellCheck={false}>
          {displayName}
        </p>

        <p className="cert-body">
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
              for being declared the <b>{displayRank}</b> of{' '}
            </>
          ) : (
            <>for successfully participating in </>
          )}
          <b>DEVCON 2027</b>, a national level hackathon on{' '}
          <b>Autonomous AI, Cybersecurity &amp; Breakthrough Systems</b>, held on{' '}
          <b>12–13 March 2027</b> at KG Reddy College of Engineering &amp; Technology,
          Hyderabad, organised by the Cybersecurity &amp; Ethical Hacking Club
          {isMerit
            ? ', in recognition of outstanding innovation and technical excellence.'
            : '.'}
        </p>

        <footer className="cert-footer">
          <div className="cert-sign">
            <span aria-hidden="true" />
            <b contentEditable suppressContentEditableWarning spellCheck={false}>
              Student Coordinator
            </b>
            <small>CSEH Club</small>
          </div>
          <div className="cert-sign">
            <span aria-hidden="true" />
            <b contentEditable suppressContentEditableWarning spellCheck={false}>
              Faculty Coordinator
            </b>
            <small>CSEH Club</small>
          </div>
          <svg className="cert-seal" viewBox="0 0 120 120" aria-label="DEVCON 2027 seal">
            <defs>
              <radialGradient id={foilGradId} cx=".35" cy=".3" r=".8">
                {isLight ? (
                  <>
                    <stop offset="0" stopColor="#e3ca8a" />
                    <stop offset=".55" stopColor="#a97f2c" />
                    <stop offset="1" stopColor="#5e400a" />
                  </>
                ) : (
                  <>
                    <stop offset="0" stopColor="#fcf0cc" />
                    <stop offset=".55" stopColor="#eccf8e" />
                    <stop offset="1" stopColor="#8a6526" />
                  </>
                )}
              </radialGradient>
              <path
                id={sealArcId}
                d="M60 60 m-38 0 a38 38 0 1 1 76 0 a38 38 0 1 1 -76 0"
              />
            </defs>
            <path fill={`url(#${foilGradId})`} d={SCALLOP_PATH} />
            <circle cx="60" cy="60" r="49" fill={sealCenterFill} />
            <circle cx="60" cy="60" r="45" fill="none" stroke={accentStroke} strokeWidth=".8" />
            <circle cx="60" cy="60" r="31" fill="none" stroke={accentStroke} strokeWidth=".5" />
            <text
              fontFamily="Geist Mono, monospace"
              fontSize="6.6"
              letterSpacing="1.9"
              fill={sealTextFill}
            >
              <textPath href={`#${sealArcId}`} startOffset="0" textLength="236">
                KGRCET · DEVCON 2027 · Each Day Timings 09:00 AM - 07:00 PM · CSEH ·
              </textPath>
            </text>
            <text
              x="60"
              y="58"
              textAnchor="middle"
              fontFamily="Cormorant, serif"
              fontStyle="italic"
              fontSize="17"
              fill={sealWordFill}
            >
              {isMerit ? 'Merit' : 'Honour'}
            </text>
            <text
              x="60"
              y="72"
              textAnchor="middle"
              fontFamily="Geist Mono, monospace"
              fontSize="5.6"
              letterSpacing="1.6"
              fill={sealTextFill}
            >
              VERIFIED
            </text>
          </svg>
          <div className="cert-sign">
            <span aria-hidden="true" />
            <b contentEditable suppressContentEditableWarning spellCheck={false}>
              Head of the Department
            </b>
            <small>KGRCET</small>
          </div>
          <div className="cert-sign">
            <span aria-hidden="true" />
            <b contentEditable suppressContentEditableWarning spellCheck={false}>
              Principal
            </b>
            <small>KGRCET</small>
          </div>
        </footer>

        <section className="cert-sponsors" aria-label="Sponsors">
          <span>Powered by</span>
          <div className="cert-slot">Sponsor</div>
          <div className="cert-slot">Sponsor</div>
          <div className="cert-slot">Sponsor</div>
          <div className="cert-slot">Sponsor</div>
        </section>
      </div>

      <span className="cert-serial">CERTIFICATE NO. {displaySerial}</span>
    </article>
  )
}

export function DevconCertificateDark({ fields }: { fields?: CertificateFields }) {
  return <DevconCertificate variant="dark" fields={fields} />
}

export function DevconCertificateLight({ fields }: { fields?: CertificateFields }) {
  return <DevconCertificate variant="light" fields={fields} />
}
