import kgrcetLogo from '../assets/kgrcet-logo.png'
import csehLogo from '../assets/cseh-club-logo.png'
import '../styles/new-year-2027.css'

export interface NewYear2027PosterProps {
  contact?: string
}

const TECH_MODULES = [
  {
    code: 'SYS.01 // BUILD',
    title: 'Ship Bold Code',
    desc: 'Turn curiosity into real software, tools, and prototypes that make a dent.',
  },
  {
    code: 'SYS.02 // SECURE',
    title: 'Think Deeper',
    desc: 'Question every system, sharpen your craft, and engineer with integrity.',
  },
  {
    code: 'SYS.03 // SCALE',
    title: 'Level Up Together',
    desc: 'Collaborate across teams, learn fast, and make 2027 your breakout year.',
  },
]

type MorseToken = '.' | '-' | ' '

function renderMorseBars(code: string) {
  return (
    <span className="ny27-morse-bars" aria-hidden="true">
      {Array.from(code).map((ch, idx) => {
        const token = ch as MorseToken
        if (token === '.') {
          return <span key={idx} className="ny27-morse-dot" />
        }
        if (token === '-') {
          return <span key={idx} className="ny27-morse-dash" />
        }
        return <span key={idx} className="ny27-morse-gap" />
      })}
    </span>
  )
}

/**
 * White-background New Year 2027 tech wishes poster with architectural PCB
 * linework, blueprint ruler ticks, and authentic binary & Morse code corners.
 * Unrelated to any hackathon.
 */
export function NewYear2027Poster({ contact = '' }: NewYear2027PosterProps) {
  const displayContact = contact.trim()

  return (
    <article
      className="ny27-poster"
      aria-label="Happy New Year 2027 Poster — KGRCET & CSEH Club"
    >
      {/* Technical Blueprint & Circuit-Trace Vector Layer */}
      <svg
        className="ny27-tech-svg"
        viewBox="0 0 297 420"
        fill="none"
        aria-hidden="true"
      >
        <defs>
          <pattern
            id="ny27-dot-grid"
            width="8"
            height="8"
            patternUnits="userSpaceOnUse"
          >
            <circle cx="1" cy="1" r="0.32" fill="#0c1220" fillOpacity="0.11" />
          </pattern>
        </defs>

        {/* Subtle precision dot grid */}
        <rect x="9" y="9" width="279" height="402" fill="url(#ny27-dot-grid)" />

        {/* Side ruler calibration ticks */}
        <g stroke="#0c1220" strokeOpacity="0.24" strokeWidth="0.28">
          {Array.from({ length: 19 }).map((_, idx) => {
            const y = 70 + idx * 15
            const len = idx % 3 === 0 ? 4 : 2
            return (
              <g key={y}>
                <line x1="9" y1={y} x2={9 + len} y2={y} />
                <line x1={288 - len} y1={y} x2="288" y2={y} />
              </g>
            )
          })}
        </g>

        {/* Concentric engineering reticle behind 2027 */}
        <g transform="translate(148.5, 178)">
          <circle r="64" stroke="#0c1220" strokeOpacity="0.09" strokeWidth="0.32" />
          <circle
            r="84"
            stroke="#1d4ed8"
            strokeOpacity="0.16"
            strokeWidth="0.32"
            strokeDasharray="2 3.5"
          />
          <circle r="106" stroke="#0c1220" strokeOpacity="0.07" strokeWidth="0.28" />
          {/* Cardinal axis crosshairs */}
          <line x1="-116" y1="0" x2="-68" y2="0" stroke="#0c1220" strokeOpacity="0.14" strokeWidth="0.3" />
          <line x1="68" y1="0" x2="116" y2="0" stroke="#0c1220" strokeOpacity="0.14" strokeWidth="0.3" />
          <line x1="0" y1="-92" x2="0" y2="-66" stroke="#1d4ed8" strokeOpacity="0.24" strokeWidth="0.32" />
          <line x1="0" y1="66" x2="0" y2="92" stroke="#1d4ed8" strokeOpacity="0.24" strokeWidth="0.32" />
          {/* Degree tick marks */}
          <circle cx="-64" cy="0" r="1.1" fill="#1d4ed8" fillOpacity="0.4" />
          <circle cx="64" cy="0" r="1.1" fill="#1d4ed8" fillOpacity="0.4" />
          <circle cx="0" cy="-84" r="1.1" fill="#0c1220" fillOpacity="0.3" />
          <circle cx="0" cy="84" r="1.1" fill="#0c1220" fillOpacity="0.3" />
        </g>

        {/* PCB Bus & Circuit Traces radiating from margins */}
        <g stroke="#1d4ed8" strokeOpacity="0.28" strokeWidth="0.38">
          {/* Top-left bus */}
          <path d="M9 112 H30 L42 100 H72" />
          <path d="M9 119 H26 L36 109 H58" />
          <circle cx="72" cy="100" r="1.4" fill="#ffffff" stroke="#1d4ed8" strokeOpacity="0.55" />
          <circle cx="58" cy="109" r="1.1" fill="#1d4ed8" fillOpacity="0.45" stroke="none" />

          {/* Top-right bus */}
          <path d="M288 122 H264 L252 134 H222" />
          <path d="M288 129 H268 L258 139 H236" />
          <circle cx="222" cy="134" r="1.4" fill="#ffffff" stroke="#1d4ed8" strokeOpacity="0.55" />
          <circle cx="236" cy="139" r="1.1" fill="#1d4ed8" fillOpacity="0.45" stroke="none" />

          {/* Mid-left IC node */}
          <path d="M9 214 H28 L38 224 H64" />
          <rect x="64" y="222.2" width="3.6" height="3.6" fill="#ffffff" stroke="#1d4ed8" strokeOpacity="0.5" />

          {/* Mid-right IC node */}
          <path d="M288 214 H269 L259 204 H233" />
          <rect x="229.4" y="202.2" width="3.6" height="3.6" fill="#ffffff" stroke="#1d4ed8" strokeOpacity="0.5" />

          {/* Bottom-left bus */}
          <path d="M9 354 H34 L46 342 H80" />
          <path d="M9 361 H29 L40 350 H62" />
          <circle cx="80" cy="342" r="1.4" fill="#ffffff" stroke="#1d4ed8" strokeOpacity="0.55" />
          <circle cx="62" cy="350" r="1.1" fill="#1d4ed8" fillOpacity="0.45" stroke="none" />

          {/* Bottom-right bus */}
          <path d="M288 348 H260 L248 336 H214" />
          <path d="M288 355 H265 L254 344 H230" />
          <circle cx="214" cy="336" r="1.4" fill="#ffffff" stroke="#1d4ed8" strokeOpacity="0.55" />
          <circle cx="230" cy="344" r="1.1" fill="#1d4ed8" fillOpacity="0.45" stroke="none" />
        </g>

        {/* Subtle microchip pinout silhouette above year */}
        <g stroke="#0c1220" strokeOpacity="0.22" strokeWidth="0.3">
          <rect x="142.5" y="96" width="12" height="12" rx="1" />
          <rect x="145.5" y="99" width="6" height="6" stroke="#1d4ed8" strokeOpacity="0.45" />
          <line x1="145.5" y1="93" x2="145.5" y2="96" />
          <line x1="148.5" y1="93" x2="148.5" y2="96" />
          <line x1="151.5" y1="93" x2="151.5" y2="96" />
          <line x1="145.5" y1="108" x2="145.5" y2="111" />
          <line x1="148.5" y1="108" x2="148.5" y2="111" />
          <line x1="151.5" y1="108" x2="151.5" y2="111" />
        </g>
      </svg>

      {/* Architectural Frame & Corner Ticks */}
      <div className="ny27-frame" aria-hidden="true">
        <span className="ny27-tick tl" />
        <span className="ny27-tick tr" />
        <span className="ny27-tick bl" />
        <span className="ny27-tick br" />
      </div>

      {/* 4 Corner Telemetry Blocks: Binary & Morse Code */}
      {/* Top-Left: Binary for "2027" */}
      <div className="ny27-corner-code tl" aria-hidden="true">
        <span className="ny27-code-tag">BIN // 2027</span>
        <span className="ny27-code-bits">00110010 00110000 00110010 00110111</span>
      </div>

      {/* Top-Right: Morse for "2027" */}
      <div className="ny27-corner-code tr" aria-hidden="true">
        <span className="ny27-code-tag">MORSE // 2027</span>
        <span className="ny27-code-bits">..--- ----- ..--- --...</span>
        {renderMorseBars('..--- ----- ..--- --...')}
      </div>

      {/* Bottom-Left: Binary for "CSEH" */}
      <div className="ny27-corner-code bl" aria-hidden="true">
        <span className="ny27-code-bits">01000011 01010011 01000101 01001000</span>
        <span className="ny27-code-tag">BIN // CSEH</span>
      </div>

      {/* Bottom-Right: Morse for "KGRCET" */}
      <div className="ny27-corner-code br" aria-hidden="true">
        {renderMorseBars('-.- --. .-. -.-. . -')}
        <span className="ny27-code-bits">-.- --. .-. -.-. . -</span>
        <span className="ny27-code-tag">MORSE // KGRCET</span>
      </div>

      <div className="ny27-inner">
        {/* 1. Top Masthead with College Logo & CSEH Club Logo */}
        <header className="ny27-masthead">
          <img
            className="ny27-logo-kgrcet"
            src={kgrcetLogo}
            alt="KG Reddy College of Engineering & Technology"
          />
          <div className="ny27-masthead-center">
            <span className="ny27-masthead-id">SYS.2027 // NEW YEAR DISPATCH</span>
            <span className="ny27-masthead-sub">KGRCET · CSEH CLUB</span>
          </div>
          <img
            className="ny27-logo-cseh"
            src={csehLogo}
            alt="Cybersecurity & Ethical Hacking Club"
          />
        </header>

        {/* 2. Engineered Typographic Hero */}
        <section className="ny27-hero" aria-label="Happy New Year 2027">
          <div className="ny27-kicker-badge">Happy New Year</div>

          <div className="ny27-year-frame">
            <h1 className="ny27-year">
              20<span className="ny27-year-accent">27</span>
            </h1>
          </div>

          <div className="ny27-spec-line" aria-hidden="true">
            <span className="ny27-spec-rule" />
            <span>Build · Secure · Breakthrough</span>
            <span className="ny27-spec-rule" />
          </div>
        </section>

        {/* 3. Student Tagline & Enthusiastic Greeting */}
        <section className="ny27-message" aria-label="New Year Message">
          <h2 className="ny27-tagline">
            WE ARE HERE TO TELL YOU THE TRUTH THAT NO ONE ELSE WILL
          </h2>
          <p className="ny27-wish">
            Wishing every builder, coder, and curious mind on campus a year packed
            with bold experiments, late-night breakthroughs, and projects worth shipping.
          </p>
        </section>

        {/* 4. Structured Technical Mindset Grid */}
        <section className="ny27-modules" aria-label="2027 Tech Mindset">
          {TECH_MODULES.map((mod) => (
            <div className="ny27-module" key={mod.code}>
              <div className="ny27-module-head">
                <span>{mod.code}</span>
                <span className="ny27-module-node" aria-hidden="true" />
              </div>
              <h3 className="ny27-module-title">{mod.title}</h3>
              <p className="ny27-module-desc">{mod.desc}</p>
            </div>
          ))}
        </section>

        {/* 5. Checksum Strip & Institutional Sign-Off */}
        <div className="ny27-bottom">
          <div className="ny27-checksum-bar" aria-hidden="true">
            <span>
              HEX <strong>0x4B475243</strong> · NODE <strong>2027.01</strong>
            </span>
            <span>
              SIGNAL: <strong>HAPPY NEW YEAR</strong>
            </span>
          </div>

          <footer className="ny27-footer">
            <div className="ny27-footer-left">
              <p className="ny27-footer-org">
                Cybersecurity &amp; Ethical Hacking Club (CSEH)
              </p>
              <p className="ny27-footer-college">
                KG Reddy College of Engineering &amp; Technology · Hyderabad
              </p>
            </div>
            <div className="ny27-footer-right">
              {displayContact || 'Cheers to 2027'}
            </div>
          </footer>
        </div>
      </div>
    </article>
  )
}
