import kgrcetLogo from '../assets/kgrcet-logo.png'
import csehLogo from '../assets/cseh-club-logo.png'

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

export const DEFAULT_CERT_FIELDS: CertificateFields = {
  certType: 'participation',
  name: '',
  team: '',
  college: '',
  rank: '',
  serial: '',
}

export function resolveCertFields(fields: CertificateFields = DEFAULT_CERT_FIELDS) {
  const isMerit = fields.certType === 'merit'
  return {
    isMerit,
    displayName: fields.name.trim() || 'Participant Name',
    displayTeam: fields.team.trim() || 'Team Name',
    displayCollege: fields.college.trim() || 'College Name',
    displayRank: fields.rank.trim() || 'Winner',
    displaySerial:
      fields.serial.trim() || `KGRH27-${isMerit ? 'M' : 'P'}-0001`,
  }
}

export interface CertificateLogoStripProps {
  /** 'plaque' puts each logo on an ivory/white card (for dark themes); 'plain' renders directly on light paper. */
  surface?: 'plaque' | 'plain'
  className?: string
}

/**
 * Shared institutional & club logo bar for all DEVCON 2027 certificates:
 * KGRCET, Cybersecurity & Ethical Hacking Club (CSEH), Blockchain Club,
 * and CSI Student Chapter.
 */
export function CertificateLogoStrip({
  surface = 'plaque',
  className = '',
}: CertificateLogoStripProps) {
  return (
    <div
      className={`cert-logo-strip is-${surface}${className ? ` ${className}` : ''}`}
      aria-label="Organizing Institution and Participating Clubs"
    >
      <div className="cert-logo-item">
        <img
          src={kgrcetLogo}
          alt="KG Reddy College of Engineering & Technology"
        />
      </div>

      <div className="cert-logo-item">
        <img
          src={csehLogo}
          alt="Cybersecurity & Ethical Hacking Club"
        />
      </div>

      <div className="cert-logo-item cert-club-badge" aria-label="Blockchain Club">
        <svg viewBox="0 0 36 36" className="cert-club-emblem" aria-hidden="true">
          <polygon
            points="18,2 31,9.5 31,26.5 18,34 5,26.5 5,9.5"
            fill="none"
            stroke="#5a2d84"
            strokeWidth="2.2"
          />
          <polygon
            points="18,7.5 26.5,12.4 26.5,23.6 18,28.5 9.5,23.6 9.5,12.4"
            fill="#5a2d84"
            fillOpacity="0.12"
            stroke="#c28b2c"
            strokeWidth="1.6"
          />
          <circle cx="18" cy="18" r="3" fill="#5a2d84" />
          <line x1="18" y1="7.5" x2="18" y2="15" stroke="#c28b2c" strokeWidth="1.4" />
          <line x1="26.5" y1="23.6" x2="20.6" y2="19.6" stroke="#c28b2c" strokeWidth="1.4" />
          <line x1="9.5" y1="23.6" x2="15.4" y2="19.6" stroke="#c28b2c" strokeWidth="1.4" />
        </svg>
        <div className="cert-club-copy">
          <strong>Blockchain</strong>
          <span>Club · KGRCET</span>
        </div>
      </div>

      <div className="cert-logo-item cert-club-badge" aria-label="CSI Student Chapter">
        <svg viewBox="0 0 36 36" className="cert-club-emblem" aria-hidden="true">
          <circle
            cx="18"
            cy="18"
            r="15.5"
            fill="#1d3566"
            fillOpacity="0.08"
            stroke="#1d3566"
            strokeWidth="2"
          />
          <circle
            cx="18"
            cy="18"
            r="12"
            fill="none"
            stroke="#c28b2c"
            strokeWidth="1.2"
            strokeDasharray="2.5 2"
          />
          <text
            x="18"
            y="21.5"
            textAnchor="middle"
            fontFamily="Inter, system-ui, sans-serif"
            fontWeight="800"
            fontSize="10.5"
            letterSpacing="0.6"
            fill="#1d3566"
          >
            CSI
          </text>
        </svg>
        <div className="cert-club-copy">
          <strong>CSI Chapter</strong>
          <span>Student Branch</span>
        </div>
      </div>
    </div>
  )
}
