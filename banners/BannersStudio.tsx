import { useEffect, useMemo, useRef, useState } from 'react'
import type { CSSProperties } from 'react'
import { Printer, Moon, Sun } from 'lucide-react'
import { bannerTemplates, printDimensions } from './index'
import './styles/banners.css'

export interface BannersStudioProps {
  theme: 'dark' | 'light'
  onToggleTheme: () => void
}

const MM_TO_PX = 96 / 25.4

export default function BannersStudio({ theme, onToggleTheme }: BannersStudioProps) {
  const params = useMemo(() => new URLSearchParams(window.location.search), [])

  const initialDesign = useMemo(() => {
    const requested = params.get('design')
    return bannerTemplates.find((entry) => entry.id === requested) ?? bannerTemplates[0]
  }, [params])

  const initialSizeId = useMemo(() => {
    const requested = params.get('size')
    return printDimensions.some((entry) => entry.id === requested)
      ? requested!
      : initialDesign.defaultSizeId
  }, [params, initialDesign])

  const [designId, setDesignId] = useState(initialDesign.id)
  const [sizeId, setSizeId] = useState(initialSizeId)
  const [contact, setContact] = useState(params.get('contact') ?? '')
  const [withBleed, setWithBleed] = useState(params.get('bleed') === '1')
  const [zoom, setZoom] = useState(0.55)
  const stageRef = useRef<HTMLDivElement>(null)

  const activeTemplate = useMemo(
    () => bannerTemplates.find((entry) => entry.id === designId) ?? bannerTemplates[0],
    [designId]
  )

  const activeSize = useMemo(
    () => printDimensions.find((entry) => entry.id === sizeId) ?? printDimensions[0],
    [sizeId]
  )

  const bleedMm = withBleed ? 3 : 0
  const pageWidthMm = activeSize.widthMm + bleedMm * 2
  const pageHeightMm = activeSize.heightMm + bleedMm * 2
  const baseWidthMm = activeTemplate.baseWidthMm ?? 210
  const baseHeightMm = activeTemplate.baseHeightMm ?? 297
  const posterScale = Math.min(activeSize.widthMm / baseWidthMm, activeSize.heightMm / baseHeightMm)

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

  // Keep @page print size synced with the selected print dimension (+ optional bleed)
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

  // Auto-fit preview to stage width so A3/A4 posters render whole on screen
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
  }, [pageWidthMm, pageHeightMm])

  const handleDesignChange = (nextId: string) => {
    setDesignId(nextId)
    const next = bannerTemplates.find((entry) => entry.id === nextId)
    if (next && !params.get('size')) {
      setSizeId(next.defaultSizeId)
    }
  }

  const sheetStyle = {
    '--trim-w': `${activeSize.widthMm}mm`,
    '--trim-h': `${activeSize.heightMm}mm`,
    '--poster-scale': String(posterScale),
    ...(activeTemplate.bleedBg ? { '--poster-bg': activeTemplate.bleedBg } : {}),
  } as CSSProperties

  const scaledHeightPx = pageHeightMm * MM_TO_PX * zoom
  const scaledWidthPx = pageWidthMm * MM_TO_PX * zoom
  const PosterComponent = activeTemplate.Component

  return (
    <div className="banners-studio">
      <div className="banners-toolbar" role="toolbar" aria-label="Poster studio controls">
        <label className="banners-control">
          <span>Design</span>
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

        <div className="banners-actions">
          {activeTemplate.themeMode === 'adaptive' && (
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

          <button
            type="button"
            className="banners-btn-print"
            onClick={() => window.print()}
          >
            <Printer size={15} />
            <span>Print / Save PDF</span>
          </button>
        </div>
      </div>

      <div className="banners-meta-bar">
        <span>
          {activeTemplate.direction} — {activeTemplate.description}
        </span>
        <span>
          {activeSize.widthMm} × {activeSize.heightMm} mm
          {withBleed ? ' + 3mm bleed' : ''} · {Math.round(zoom * 100)}% preview · {activeSize.note}
        </span>
      </div>

      <div className="banners-stage" ref={stageRef}>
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
            <div className={`banners-sheet${withBleed ? ' has-bleed' : ''}`} style={sheetStyle}>
              {withBleed && <div className="bleed-guides" aria-hidden="true" />}
              <div className="banners-trim-box">
                <PosterComponent contact={contact} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
