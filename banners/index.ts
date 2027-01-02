import type { ComponentType } from 'react'
import { DevconPoster } from './templates/DevconPoster'
import { CosmicOrbitPoster } from './templates/CosmicOrbitPoster'
import { EventHorizonPoster } from './templates/EventHorizonPoster'
import { CosmicPrimePoster } from './templates/CosmicPrimePoster'
import { CipherVaultPoster } from './templates/CipherVaultPoster'
import { CelestialWhitePoster } from './templates/CelestialWhitePoster'
import { StarAtlasPoster } from './templates/StarAtlasPoster'
import { EclipsePoster } from './templates/EclipsePoster'
import { SingularityPoster } from './templates/SingularityPoster'
import { HorizonPoster } from './templates/HorizonPoster'
import { SignatureSaturnPoster } from './templates/SignatureSaturnPoster'
import { PaperPortalPoster } from './templates/PaperPortalPoster'
import { RootAccessPoster } from './templates/RootAccessPoster'
import { DeclassifiedPoster } from './templates/DeclassifiedPoster'
import { NewYear2027Poster } from './templates/NewYear2027Poster'
import {
  SocialBuilderPassPoster,
  SocialPrizeDropPoster,
  SocialShipItCoverPoster,
  SocialTracksArenaPoster,
} from './templates/SocialPosters'
import { DevconCertificateDark, DevconCertificateLight } from './templates/DevconCertificate'
import {
  CertIvoryImperial,
  CertObsidianCosmos,
  CertRoyalEmerald,
  CertTechBlueprint,
} from './templates/CertificateVariations'
import type { CertificateFields } from './templates/DevconCertificate'

export interface PrintDimension {
  id: string
  label: string
  widthMm: number
  heightMm: number
  note: string
}

export type PosterThemeMode = 'adaptive' | 'dark' | 'light'

export interface BannerTemplateEntry {
  id: string
  label: string
  direction: string
  description: string
  defaultSizeId: string
  themeMode: PosterThemeMode
  bleedBg: string
  baseWidthMm?: number
  baseHeightMm?: number
  Component: ComponentType<{ contact?: string }>
}

export interface CertificateTemplateEntry {
  id: string
  label: string
  direction: string
  description: string
  widthMm: number
  heightMm: number
  bleedBg: string
  Component: ComponentType<{ fields?: CertificateFields }>
}

/**
 * Standard print sizes supported by the Banners Studio.
 * Base editorial grid is A4 Portrait (210mm x 297mm) and scales proportionally
 * while keeping crisp vector typography during PDF export.
 */
export const printDimensions: PrintDimension[] = [
  {
    id: 'a4-portrait',
    label: 'A4 Portrait (210 × 297 mm)',
    widthMm: 210,
    heightMm: 297,
    note: 'Standard college notice board & handout print',
  },
  {
    id: 'a3-portrait',
    label: 'A3 Portrait (297 × 420 mm)',
    widthMm: 297,
    heightMm: 420,
    note: 'Large campus & hallway poster (exact ISO ratio)',
  },
  {
    id: 'a5-portrait',
    label: 'A5 Flyer (148 × 210 mm)',
    widthMm: 148,
    heightMm: 210,
    note: 'Compact desk & event flyer (exact ISO ratio)',
  },
  {
    id: 'us-letter',
    label: 'US Letter (215.9 × 279.4 mm)',
    widthMm: 215.9,
    heightMm: 279.4,
    note: 'Centered proportional fit on Letter stock',
  },
  {
    id: 'ig-portrait',
    label: 'Social Portrait 4:5 (216 × 270 mm)',
    widthMm: 216,
    heightMm: 270,
    note: 'Instagram / LinkedIn 4:5 vertical feed export',
  },
  {
    id: 'ig-square',
    label: 'Social Square 1:1 (240 × 240 mm)',
    widthMm: 240,
    heightMm: 240,
    note: 'Instagram / WhatsApp / X 1:1 square post export',
  },
]

/**
 * Three independently selectable DEVCON 2027 poster designs.
 * Add future standees, flyers, or banners here without affecting existing ones.
 */
export const bannerTemplates: BannerTemplateEntry[] = [
  {
    id: 'devcon-original',
    label: 'Original — Editorial Poster',
    direction: 'Adaptive (Dark / Light)',
    description: 'Original DEVCON 2027 editorial layout with updated official copy',
    defaultSizeId: 'a4-portrait',
    themeMode: 'adaptive',
    bleedBg: '',
    Component: DevconPoster,
  },
  {
    id: 'cosmic-orbit',
    label: 'Cosmic Orbit — Ringed Planet',
    direction: 'Direction A · Dark Luxury',
    description: 'Deep navy & purple atmospheric campaign poster featuring a monumental ringed planet',
    defaultSizeId: 'a4-portrait',
    themeMode: 'dark',
    bleedBg: '#050613',
    Component: CosmicOrbitPoster,
  },
  {
    id: 'event-horizon',
    label: 'Royal Orbit — White & Purple Luxury',
    direction: 'Direction B · Light Luxury',
    description: 'White & royal purple luxury editorial poster with symmetrical champagne-gold orbital linework',
    defaultSizeId: 'a4-portrait',
    themeMode: 'light',
    bleedBg: '#fcfbf8',
    Component: EventHorizonPoster,
  },
  {
    id: 'cosmic-prime',
    label: 'Cosmic Prime',
    direction: 'Dark Luxury · Minimalist A3',
    description: 'Clean Cosmic Orbit sibling with an enlarged glowing ringed planet, ₹2,00,000 prize pool, and vector QR',
    defaultSizeId: 'a3-portrait',
    themeMode: 'dark',
    bleedBg: '#050613',
    baseWidthMm: 297,
    baseHeightMm: 420,
    Component: CosmicPrimePoster,
  },
  {
    id: 'cipher-vault',
    label: 'Cipher Vault',
    direction: 'Engraved Security Seal · Emerald & Gold',
    description: 'Deep emerald (#0B2E26), engraved guilloche vault seal (#C9A45C), ivory (#F3EDDD), Cinzel & Cormorant Garamond',
    defaultSizeId: 'a3-portrait',
    themeMode: 'dark',
    bleedBg: '#0B2E26',
    baseWidthMm: 297,
    baseHeightMm: 420,
    Component: CipherVaultPoster,
  },
  {
    id: 'celestial-white',
    label: 'Celestial White',
    direction: 'Light Luxury · Ringed Planet',
    description: 'Warm white (#FCFBF8), royal purple (#2E1A5E), soft lilac (#B9A8E3), and champagne gold (#C2A15A)',
    defaultSizeId: 'a3-portrait',
    themeMode: 'light',
    bleedBg: '#FCFBF8',
    baseWidthMm: 297,
    baseHeightMm: 420,
    Component: CelestialWhitePoster,
  },
  {
    id: 'star-atlas',
    label: 'Star Atlas',
    direction: 'Vintage Astronomy Chart · A3',
    description: 'Warm ivory (#F7F2E7), ink blue (#14284B), copper (#A8622D) with Cormorant Garamond & Inter',
    defaultSizeId: 'a3-portrait',
    themeMode: 'light',
    bleedBg: '#F7F2E7',
    baseWidthMm: 297,
    baseHeightMm: 420,
    Component: StarAtlasPoster,
  },
  {
    id: 'eclipse',
    label: 'Eclipse',
    direction: 'Luxury Watch Campaign · Deep Space',
    description: 'Black-navy (#05060F), diamond-ring gold eclipse (#F6DFA0), solid ivory (#F4EFE3), Cinzel & Cormorant Garamond',
    defaultSizeId: 'a3-portrait',
    themeMode: 'dark',
    bleedBg: '#05060F',
    baseWidthMm: 297,
    baseHeightMm: 420,
    Component: EclipsePoster,
  },
  {
    id: 'singularity',
    label: 'Singularity',
    direction: 'Website Hero · Printed Edition',
    description: 'Site Cosmos WebGL black hole, Cormorant gold foil, Instrument Sans & Geist Mono on 12-column A3 grid',
    defaultSizeId: 'a3-portrait',
    themeMode: 'dark',
    bleedBg: '#07060a',
    baseWidthMm: 297,
    baseHeightMm: 420,
    Component: SingularityPoster,
  },
  {
    id: 'the-horizon',
    label: 'The Horizon',
    direction: 'Film Poster · Sunrise & Dark Water',
    description: 'Site Cosmos Scene 2 portrait render (walker at sunrise), Cormorant, Instrument Sans & Geist Mono on A3',
    defaultSizeId: 'a3-portrait',
    themeMode: 'dark',
    bleedBg: '#060714',
    baseWidthMm: 297,
    baseHeightMm: 420,
    Component: HorizonPoster,
  },
  {
    id: 'signature-saturn',
    label: 'Signature Saturn',
    direction: 'Daylight Luxury Perfume · Plum & Gold',
    description: 'Warm white (#FDFCF9), pearl-lilac Saturn with sweeping diagonal rings, Cormorant, Bodoni Moda & Jost',
    defaultSizeId: 'a3-portrait',
    themeMode: 'light',
    bleedBg: '#FDFCF9',
    baseWidthMm: 297,
    baseHeightMm: 420,
    Component: SignatureSaturnPoster,
  },
  {
    id: 'paper-portal',
    label: 'Paper Portal',
    direction: 'Museum Exhibition · Layered Cut Paper',
    description: '7 nested paper arches with soft shadows, peach-to-lilac doorway, lone walker, Playfair Display & Manrope',
    defaultSizeId: 'a3-portrait',
    themeMode: 'light',
    bleedBg: '#FAF7F0',
    baseWidthMm: 297,
    baseHeightMm: 420,
    Component: PaperPortalPoster,
  },
  {
    id: 'root-access',
    label: 'Root Access',
    direction: 'Security Launch · Terminal Green & Hex Keyhole',
    description: 'Obsidian (#05080A), hex-code glowing keyhole, terminal green (#3DFF8B), Space Grotesk & JetBrains Mono',
    defaultSizeId: 'a3-portrait',
    themeMode: 'dark',
    bleedBg: '#05080A',
    baseWidthMm: 297,
    baseHeightMm: 420,
    Component: RootAccessPoster,
  },
  {
    id: 'declassified',
    label: 'Declassified',
    direction: 'Intelligence Dossier · Peeling Redaction & Stamp',
    description: 'Paper (#F6F3EC), signal red (#C8281E) stamp, peeling redaction bars, network diagram, Archivo Black & Courier Prime',
    defaultSizeId: 'a3-portrait',
    themeMode: 'light',
    bleedBg: '#F6F3EC',
    baseWidthMm: 297,
    baseHeightMm: 420,
    Component: DeclassifiedPoster,
  },
  {
    id: 'new-year-2027',
    label: 'Happy New Year 2027 — Minimal Tech Wishes',
    direction: 'Clean White · Technical Linework',
    description: 'Minimal white New Year 2027 wishes poster with KGRCET & CSEH Club logos, subtle PCB traces, and student tagline',
    defaultSizeId: 'a4-portrait',
    themeMode: 'light',
    bleedBg: '#FFFFFF',
    baseWidthMm: 297,
    baseHeightMm: 420,
    Component: NewYear2027Poster,
  },
  {
    id: 'social-prize-drop',
    label: 'Social — ₹2L Prize Drop (4:5)',
    direction: 'Social Feed · Brutalist Black & Coral',
    description: 'Attention-grabbing 4:5 social media poster spotlighting the ₹2,00,000 prize pool, ₹549 entry, and QR',
    defaultSizeId: 'ig-portrait',
    themeMode: 'dark',
    bleedBg: '#0a0a0d',
    baseWidthMm: 216,
    baseHeightMm: 270,
    Component: SocialPrizeDropPoster,
  },
  {
    id: 'social-builder-pass',
    label: 'Social — Builder Access Pass (4:5)',
    direction: 'Social Feed · Electric Cobalt Ticket',
    description: 'Shareable boarding-pass ticket design ("700+ Builders. Are You In?") with dates, venue, and scannable QR',
    defaultSizeId: 'ig-portrait',
    themeMode: 'dark',
    bleedBg: '#0b35e8',
    baseWidthMm: 216,
    baseHeightMm: 270,
    Component: SocialBuilderPassPoster,
  },
  {
    id: 'social-tracks-arena',
    label: 'Social — Pick Your Arena (4:5)',
    direction: 'Social Feed · Charcoal & Acid Lime',
    description: 'High-contrast 5-track spotlight poster inviting students to pick their hackathon arena and register',
    defaultSizeId: 'ig-portrait',
    themeMode: 'dark',
    bleedBg: '#101216',
    baseWidthMm: 216,
    baseHeightMm: 270,
    Component: SocialTracksArenaPoster,
  },
  {
    id: 'social-ship-it',
    label: 'Social — Stop Scrolling, Ship It (4:5)',
    direction: 'Social Feed · Cream & Crimson Cover',
    description: 'Bright editorial magazine cover style social poster built to pop in dark-mode feeds',
    defaultSizeId: 'ig-portrait',
    themeMode: 'light',
    bleedBg: '#faf6ee',
    baseWidthMm: 216,
    baseHeightMm: 270,
    Component: SocialShipItCoverPoster,
  },
]

/**
 * Official DEVCON 2027 certificate templates (A4 Landscape: 297 × 210 mm).
 */
export const certificateTemplates: CertificateTemplateEntry[] = [
  {
    id: 'devcon-cert-dark',
    label: 'DEVCON Certificate — Dark',
    direction: 'A4 Landscape · Night Navy & Gold',
    description: 'Official Participation & Merit certificate with scalloped gold seal, ringed planet watermark, and editable fields',
    widthMm: 297,
    heightMm: 210,
    bleedBg: '#060920',
    Component: DevconCertificateDark,
  },
  {
    id: 'devcon-cert-light',
    label: 'DEVCON Certificate — Light',
    direction: 'A4 Landscape · Ivory, Plum & Gold',
    description: 'Light-edition Participation & Merit certificate with all 4 logos, editable fields, and sponsor slots',
    widthMm: 297,
    heightMm: 210,
    bleedBg: '#f6f1e7',
    Component: DevconCertificateLight,
  },
  {
    id: 'devcon-cert-obsidian',
    label: 'DEVCON Certificate — Obsidian Cosmos',
    direction: 'A4 Landscape · Celestial Black & Gold',
    description: 'Obsidian & gold foil certificate matching the DEVCON 2027 cosmos site with orbital arcs and all 4 logos',
    widthMm: 297,
    heightMm: 210,
    bleedBg: '#07060a',
    Component: CertObsidianCosmos,
  },
  {
    id: 'devcon-cert-emerald',
    label: 'DEVCON Certificate — Sovereign Emerald',
    direction: 'A4 Landscape · Deep Emerald & Ivory Charter',
    description: 'Deep emerald border framing an ivory charter with antique gold rules, seal, and all 4 logos',
    widthMm: 297,
    heightMm: 210,
    bleedBg: '#0b2e26',
    Component: CertRoyalEmerald,
  },
  {
    id: 'devcon-cert-imperial',
    label: 'DEVCON Certificate — Ivory Imperial',
    direction: 'A4 Landscape · Asymmetric Royal Plum Ribbon',
    description: 'Editorial left-ribbon certificate in royal plum, cream, and gold with vertical seal and all 4 logos',
    widthMm: 297,
    heightMm: 210,
    bleedBg: '#fcfaf4',
    Component: CertIvoryImperial,
  },
  {
    id: 'devcon-cert-blueprint',
    label: 'DEVCON Certificate — Tech Blueprint',
    direction: 'A4 Landscape · Minimal White & Cobalt',
    description: 'Clean white engineering blueprint certificate with PCB corner traces, monospace telemetry, and all 4 logos',
    widthMm: 297,
    heightMm: 210,
    bleedBg: '#ffffff',
    Component: CertTechBlueprint,
  },
]
