import { useEffect, useMemo, useRef, useState } from 'react'
import type { CSSProperties } from 'react'
import { Download, Printer, Moon, Sun } from 'lucide-react'
import { toPng } from 'html-to-image'
import { bannerTemplates, certificateTemplates, printDimensions } from './index'
import type { CertificateFields, CertificateType } from './templates/DevconCertificate'
import './styles/banners.css'

export interface BannersStudioProps {
  theme: 'dark' | 'light'
  onToggleTheme: () => void
}

type StudioCategory = 'posters' | 'certificates' | 'banners'

const STUDIO_CATEGORIES: { id: StudioCategory; label: string }[] = [
  { id: 'posters', label: 'Posters' },
  { id: 'certificates', label: 'Certificates' },
  { id: 'banners', label: 'Banners' },
]

const MM_TO_PX = 96 / 25.4

export default function BannersStudio({ theme, onToggleTheme }: BannersStudioProps) {
  const params = useMemo(() => new URLSearchParams(window.location.search), [])

  const initialCategory = useMemo<StudioCategory>(() => {
    const requested = params.get('type')?.toLowerCase()
    if (requested === 'certificates' || requested === 'banners' || requested === 'posters') {
      return requested
    }
    return 'posters'
  }, [params])

  const initialDesign = useMemo(() => {
    const requested = params.get('design')
    return bannerTemplates.find((entry) => entry.id === requested) ?? bannerTemplates[0]
  }, [params])

  const initialCertId = useMemo(() => {
    const requested = params.get('design')
    return certificateTemplates.find((entry) => entry.id === requested)?.id ?? certificateTemplates[0].id
  }, [params])

  const initialSizeId = useMemo(() => {
    const requested = params.get('size')
    return printDimensions.some((entry) => entry.id === requested)
      ? requested!
      : initialDesign.defaultSizeId
  }, [params, initialDesign])

  const [category, setCategory] = useState<StudioCategory>(initialCategory)
  const [designId, setDesignId] = useState(initialDesign.id)
  const [certDesignId, setCertDesignId] = useState(initialCertId)
  const [sizeId, setSizeId] = useState(initialSizeId)
  const [contact, setContact] = useState(params.get('contact') ?? '')
  const [withBleed, setWithBleed] = useState(params.get('bleed') === '1')
  const [certFields, setCertFields] = useState<CertificateFields>({
    certType: params.get('certType') === 'merit' ? 'merit' : 'participation',
    name: params.get('name') ?? '',
    team: params.get('team') ?? '',
    college: params.get('college') ?? '',
    rank: params.get('rank') ?? '',
    serial: params.get('serial') ?? '',
  })
  const [zoom, setZoom] = useState(0.55)
  const [isExportingPng, setIsExportingPng] = useState(false)
  const stageRef = useRef<HTMLDivElement>(null)
  const sheetRef = useRef<HTMLDivElement>(null)

  const activeTemplate = useMemo(
    () => bannerTemplates.find((entry) => entry.id === designId) ?? bannerTemplates[0],
    [designId]
  )

  const activeCertTemplate = useMemo(
    () => certificateTemplates.find((entry) => entry.id === certDesignId) ?? certificateTemplates[0],
    [certDesignId]
  )

  const activeSize = useMemo(
    () => printDimensions.find((entry) => entry.id === sizeId) ?? printDimensions[0],
    [sizeId]
  )

  const isCertificates = category === 'certificates'
  const isPosters = category === 'posters'

  const bleedMm = isPosters && withBleed ? 3 : 0
  const pageWidthMm = isCertificates
    ? activeCertTemplate.widthMm
    : activeSize.widthMm + bleedMm * 2
  const pageHeightMm = isCertificates
    ? activeCertTemplate.heightMm
    : activeSize.heightMm + bleedMm * 2
  const baseWidthMm = activeTemplate.baseWidthMm ?? 210
  const baseHeightMm = activeTemplate.baseHeightMm ?? 297
  const posterScale = isPosters
    ? Math.min(activeSize.widthMm / baseWidthMm, activeSize.heightMm / baseHeightMm)
    : 1

  // Mark document route for print styles
  useEffect(() => {
    const prev = document.documentElement.dataset.route
    document.documentElement.dataset.route = 'banners'
    return () => {
      if (prev) {
        document.documentElement.dataset.route = prev
      } else {
        delete document.documentElement.dataset.route
      }
    }
  }, [])

  // Keep @page print size synced with the active poster/certificate dimensions
  useEffect(() => {
    const styleId = 'banners-dynamic-page-rule'
    let styleEl = document.getElementById(styleId) as HTMLStyleElement | null
    if (!styleEl) {
      styleEl = document.createElement('style')
      styleEl.id = styleId
      document.head.appendChild(styleEl)
    }
    styleEl.textContent = `@media print {
      @page { size: ${pageWidthMm}mm ${pageHeightMm}mm; margin: 0; }
      html[data-route='banners'] .banners-zoom-outer { width: auto !important; height: auto !important; }
    }`
    return () => {
      styleEl?.remove()
    }
  }, [pageWidthMm, pageHeightMm])

  // Auto-fit preview to stage width so A3/A4 posters & landscape certificates render whole on screen
  useEffect(() => {
    const computeFit = () => {
      const stage = stageRef.current
      if (!stage) return
      const availW = Math.max(280, stage.clientWidth - 64)
      const stageTop = stage.getBoundingClientRect().top
      const availH = Math.max(320, window.innerHeight - stageTop - 56)
      const sheetW = pageWidthMm * MM_TO_PX
      const sheetH = pageHeightMm * MM_TO_PX
      const fit = Math.min(availW / sheetW, availH / sheetH, 1)
      setZoom(Number(fit.toFixed(3)))
    }
    computeFit()
    window.addEventListener('resize', computeFit)
    return () => window.removeEventListener('resize', computeFit)
  }, [pageWidthMm, pageHeightMm, category])

  const handleDesignChange = (nextId: string) => {
    setDesignId(nextId)
    const next = bannerTemplates.find((entry) => entry.id === nextId)
    if (next && !params.get('size')) {
      setSizeId(next.defaultSizeId)
    }
  }

  const updateCertField = <K extends keyof CertificateFields>(
    key: K,
    value: CertificateFields[K]
  ) => {
    setCertFields((prev) => ({ ...prev, [key]: value }))
  }

  const sheetStyle = {
    '--trim-w': `${isCertificates ? activeCertTemplate.widthMm : activeSize.widthMm}mm`,
    '--trim-h': `${isCertificates ? activeCertTemplate.heightMm : activeSize.heightMm}mm`,
    '--poster-scale': String(posterScale),
    ...(isCertificates
      ? { '--poster-bg': activeCertTemplate.bleedBg }
      : activeTemplate.bleedBg
        ? { '--poster-bg': activeTemplate.bleedBg }
        : {}),
  } as CSSProperties

  const scaledHeightPx = pageHeightMm * MM_TO_PX * zoom
  const scaledWidthPx = pageWidthMm * MM_TO_PX * zoom
  const PosterComponent = activeTemplate.Component
  const CertComponent = activeCertTemplate.Component

  const handleDownloadPng = async () => {
    const node = sheetRef.current
    if (!node || isExportingPng) return

    setIsExportingPng(true)
    try {
      await document.fonts.ready

      const exportWidth = Math.round(pageWidthMm * MM_TO_PX)
      const exportHeight = Math.round(pageHeightMm * MM_TO_PX)
      const bg = getComputedStyle(node).backgroundColor || undefined

      const options = {
        cacheBust: true,
        pixelRatio: 3,
        width: exportWidth,
        height: exportHeight,
        backgroundColor: bg,
        style: {
          boxShadow: 'none',
          margin: '0',
        },
      }

      let dataUrl: string
      try {
        dataUrl = await toPng(node, options)
      } catch {
        // Fallback without external font embedding if a remote font request is blocked
        dataUrl = await toPng(node, { ...options, skipFonts: true })
      }

      const filename = isCertificates
        ? `${activeCertTemplate.id}-${certFields.certType}.png`
        : `${activeTemplate.id}-${activeSize.id}.png`

      const link = document.createElement('a')
      link.download = filename
      link.href = dataUrl
      link.click()
    } finally {
      setIsExportingPng(false)
    }
  }

  return (
    <div className="banners-studio">
      <div className="banners-toolbar" role="toolbar" aria-label="Studio controls">
        <label className="banners-control">
          <span>Category</span>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value as StudioCategory)}
          >
            {STUDIO_CATEGORIES.map((entry) => (
              <option key={entry.id} value={entry.id}>
                {entry.label}
              </option>
            ))}
          </select>
        </label>

        {isPosters && (
          <>
            <label className="banners-control">
              <span>Versions</span>
              <select value={designId} onChange={(e) => handleDesignChange(e.target.value)}>
                {bannerTemplates.map((entry) => (
                  <option key={entry.id} value={entry.id}>
                    {entry.label}
                  </option>
                ))}
              </select>
            </label>

            <label className="banners-control">
              <span>Print Size</span>
              <select value={sizeId} onChange={(e) => setSizeId(e.target.value)}>
                {printDimensions.map((entry) => (
                  <option key={entry.id} value={entry.id}>
                    {entry.label}
                  </option>
                ))}
              </select>
            </label>

            <label className="banners-control">
              <span>Contact (optional)</span>
              <input
                type="text"
                value={contact}
                onChange={(e) => setContact(e.target.value)}
                placeholder="Name · Phone"
              />
            </label>

            <label className="banners-check">
              <input
                type="checkbox"
                checked={withBleed}
                onChange={(e) => setWithBleed(e.target.checked)}
              />
              <span>3mm Bleed</span>
            </label>
          </>
        )}

        {isCertificates && (
          <>
            <label className="banners-control">
              <span>Versions</span>
              <select value={certDesignId} onChange={(e) => setCertDesignId(e.target.value)}>
                {certificateTemplates.map((entry) => (
                  <option key={entry.id} value={entry.id}>
                    {entry.label}
                  </option>
                ))}
              </select>
            </label>

            <label className="banners-control">
              <span>Type</span>
              <select
                value={certFields.certType}
                onChange={(e) =>
                  updateCertField('certType', e.target.value as CertificateType)
                }
              >
                <option value="participation">Participation</option>
                <option value="merit">Merit</option>
              </select>
            </label>

            <label className="banners-control">
              <span>Name</span>
              <input
                type="text"
                value={certFields.name}
                onChange={(e) => updateCertField('name', e.target.value)}
                placeholder="Participant name"
              />
            </label>

            <label className="banners-control">
              <span>Team</span>
              <input
                type="text"
                value={certFields.team}
                onChange={(e) => updateCertField('team', e.target.value)}
                placeholder="Team name"
              />
            </label>

            <label className="banners-control">
              <span>College</span>
              <input
                type="text"
                value={certFields.college}
                onChange={(e) => updateCertField('college', e.target.value)}
                placeholder="College name"
              />
            </label>

            {certFields.certType === 'merit' && (
              <label className="banners-control">
                <span>Position</span>
                <input
                  type="text"
                  value={certFields.rank}
                  onChange={(e) => updateCertField('rank', e.target.value)}
                  placeholder="Winner"
                />
              </label>
            )}

            <label className="banners-control">
              <span>Certificate No.</span>
              <input
                type="text"
                value={certFields.serial}
                onChange={(e) => updateCertField('serial', e.target.value)}
                placeholder={`KGRH27-${certFields.certType === 'merit' ? 'M' : 'P'}-0001`}
              />
            </label>
          </>
        )}

        <div className="banners-actions">
          {isPosters && activeTemplate.themeMode === 'adaptive' && (
            <button
              type="button"
              className="banners-btn-secondary"
              onClick={onToggleTheme}
              title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
            >
              {theme === 'dark' ? <Sun size={14} /> : <Moon size={14} />}
              <span>{theme === 'dark' ? 'Light' : 'Dark'}</span>
            </button>
          )}

          {(isPosters || isCertificates) && (
            <>
              <button
                type="button"
                className="banners-btn-secondary"
                onClick={handleDownloadPng}
                disabled={isExportingPng}
                title="Download high-resolution PNG"
              >
                <Download size={14} />
                <span>{isExportingPng ? 'Exporting PNG...' : 'Download PNG'}</span>
              </button>

              <button
                type="button"
                className="banners-btn-print"
                onClick={() => window.print()}
              >
                <Printer size={15} />
                <span>Print / Save PDF</span>
              </button>
            </>
          )}
        </div>
      </div>

      <div className="banners-meta-bar">
        {isPosters ? (
          <>
            <span>
              {activeTemplate.direction} — {activeTemplate.description}
            </span>
            <span>
              {activeSize.widthMm} × {activeSize.heightMm} mm
              {withBleed ? ' + 3mm bleed' : ''} · {Math.round(zoom * 100)}% preview · {activeSize.note}
            </span>
          </>
        ) : isCertificates ? (
          <>
            <span>
              {activeCertTemplate.direction} — {activeCertTemplate.description}
            </span>
            <span>
              {activeCertTemplate.widthMm} × {activeCertTemplate.heightMm} mm ·{' '}
              {Math.round(zoom * 100)}% preview · Click text on certificate to edit inline
            </span>
          </>
        ) : (
          <>
            <span>Banners — No templates added yet</span>
            <span>
              {bannerTemplates.length} posters &amp; {certificateTemplates.length} certificates available
            </span>
          </>
        )}
      </div>

      <div className="banners-stage" ref={stageRef}>
        {isPosters || isCertificates ? (
          <div
            className="banners-zoom-outer"
            style={{ width: `${scaledWidthPx}px`, height: `${scaledHeightPx}px`, flexShrink: 0 }}
          >
            <div
              className="banners-zoom-frame"
              style={{
                width: `${pageWidthMm}mm`,
                height: `${pageHeightMm}mm`,
                transform: `scale(${zoom})`,
                transformOrigin: 'top left',
              }}
            >
              <div
                ref={sheetRef}
                className={`banners-sheet${isPosters && withBleed ? ' has-bleed' : ''}`}
                style={sheetStyle}
              >
                {isPosters && withBleed && <div className="bleed-guides" aria-hidden="true" />}
                <div className="banners-trim-box">
                  {isPosters ? (
                    <PosterComponent contact={contact} />
                  ) : (
                    <CertComponent fields={certFields} />
                  )}
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="banners-empty-state" role="status">
            <p className="banners-empty-kicker">Banners</p>
            <p className="banners-empty-title">No banners versions added yet</p>
            <p className="banners-empty-copy">
              Select <strong>Posters</strong> or <strong>Certificates</strong> in the Category dropdown to browse and print existing templates.
            </p>
          </div>
        )}
      </div>
    </div>
  )
}
