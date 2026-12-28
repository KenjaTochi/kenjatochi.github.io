import { useRef } from 'react'
import { assetPath } from '../utils/assetPath.js'

const MAX_TILT = 10

const contactRows = [
  {
    label: 'Email',
    value: 'ecox46@gatech.edu',
    href: 'mailto:ecox46@gatech.edu',
    icon: 'bx bx-envelope',
    glyph: '\uea8e',
  },
  {
    label: 'Web',
    value: 'kenjatochi.github.io',
    href: 'https://kenjatochi.github.io/',
    icon: 'bx bx-globe',
    glyph: '\ueac4',
  },
  {
    label: 'LinkedIn',
    value: 'in/ethan-hr-cox',
    href: 'https://www.linkedin.com/in/ethan-hr-cox/',
    icon: 'bx bxl-linkedin',
    glyph: '\ue93a',
  },
  {
    label: 'Phone',
    value: '',
    icon: 'bx bx-phone',
    glyph: '\ueb7c',
  },
]

const prefersReducedMotion = () =>
  typeof window.matchMedia === 'function' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches

// Matches the on-page card at its max-w-90 width, rendered at 3x for a crisp PNG.
const CARD_WIDTH = 360
const CARD_HEIGHT = 222
const CARD_SCALE = 3
const CARD_PADDING = 24
const CARD_FILENAME = 'Ethan-HR-Cox-Business-Card.png'

const loadImage = (src) =>
  new Promise((resolve) => {
    const image = new Image()
    image.onload = () => resolve(image)
    image.onerror = () => resolve(null)
    image.src = src
  })

const createBusinessCardBlob = async () => {
  const canvas = document.createElement('canvas')
  canvas.width = CARD_WIDTH * CARD_SCALE
  canvas.height = CARD_HEIGHT * CARD_SCALE
  const ctx = canvas.getContext('2d')
  if (!ctx) return null
  ctx.scale(CARD_SCALE, CARD_SCALE)

  const primary =
    getComputedStyle(document.documentElement)
      .getPropertyValue('--theme-primary')
      .trim() || '#00696c'

  if (document.fonts?.load) {
    await Promise.all([
      document.fonts.load('700 18.4px "Poppins"'),
      document.fonts.load('600 12.48px "Poppins"'),
      document.fonts.load('600 9.92px "Poppins"'),
      document.fonts.load('13.6px "boxicons"'),
    ]).catch(() => {})
  }
  const face = await loadImage(assetPath('images/portfolio.webp'))

  ctx.beginPath()
  ctx.roundRect(0, 0, CARD_WIDTH, CARD_HEIGHT, 16)
  ctx.clip()

  // CSS linear-gradient(135deg, var(--theme-primary), #00464a).
  const angle = (135 * Math.PI) / 180
  const dirX = Math.sin(angle)
  const dirY = -Math.cos(angle)
  const gradientLength =
    Math.abs(CARD_WIDTH * dirX) + Math.abs(CARD_HEIGHT * dirY)
  const centerX = CARD_WIDTH / 2
  const centerY = CARD_HEIGHT / 2
  const background = ctx.createLinearGradient(
    centerX - (dirX * gradientLength) / 2,
    centerY - (dirY * gradientLength) / 2,
    centerX + (dirX * gradientLength) / 2,
    centerY + (dirY * gradientLength) / 2,
  )
  background.addColorStop(0, primary)
  background.addColorStop(1, '#00464a')
  ctx.fillStyle = background
  ctx.fillRect(0, 0, CARD_WIDTH, CARD_HEIGHT)

  // Radial highlight in the top-right corner.
  const glow = ctx.createRadialGradient(
    CARD_WIDTH,
    0,
    0,
    CARD_WIDTH,
    0,
    Math.hypot(CARD_WIDTH, CARD_HEIGHT) * 0.42,
  )
  glow.addColorStop(0, 'rgba(255, 255, 255, 0.16)')
  glow.addColorStop(1, 'rgba(255, 255, 255, 0)')
  ctx.fillStyle = glow
  ctx.fillRect(0, 0, CARD_WIDTH, CARD_HEIGHT)

  // Decorative circles: -right-12 -top-14 h-40 w-40 and -bottom-16 -left-12 h-36 w-36.
  ctx.fillStyle = 'rgba(255, 255, 255, 0.10)'
  ctx.beginPath()
  ctx.arc(CARD_WIDTH - 32, 24, 80, 0, Math.PI * 2)
  ctx.fill()

  ctx.strokeStyle = 'rgba(255, 255, 255, 0.15)'
  ctx.lineWidth = 1
  ctx.beginPath()
  ctx.arc(24, CARD_HEIGHT - 8, 72, 0, Math.PI * 2)
  ctx.stroke()

  ctx.fillStyle = '#ffffff'
  ctx.font = '700 18.4px "Poppins", sans-serif'
  ctx.textAlign = 'left'
  ctx.textBaseline = 'middle'
  ctx.fillText('Ethan H.R. Cox', CARD_PADDING, CARD_PADDING + 11.5)

  ctx.fillStyle = 'rgba(255, 255, 255, 0.85)'
  ctx.font = '600 12.48px "Poppins", sans-serif'
  ctx.fillText('Computer Scientist', CARD_PADDING, CARD_PADDING + 34.36)

  // Avatar button: h-11 w-11 with a 2px border, aligned to the top right.
  const avatarCenterX = CARD_WIDTH - CARD_PADDING - 22
  const avatarCenterY = CARD_PADDING + 22
  const avatarRadius = 20
  ctx.save()
  ctx.beginPath()
  ctx.arc(avatarCenterX, avatarCenterY, avatarRadius, 0, Math.PI * 2)
  ctx.clip()
  if (face) {
    const cropSize = Math.min(face.naturalWidth, face.naturalHeight)
    const cropX = (face.naturalWidth - cropSize) / 2
    const cropY = (face.naturalHeight - cropSize) / 2
    ctx.drawImage(
      face,
      cropX,
      cropY,
      cropSize,
      cropSize,
      avatarCenterX - avatarRadius,
      avatarCenterY - avatarRadius,
      avatarRadius * 2,
      avatarRadius * 2,
    )
  } else {
    ctx.fillStyle = 'rgba(255, 255, 255, 0.15)'
    ctx.fillRect(
      avatarCenterX - avatarRadius,
      avatarCenterY - avatarRadius,
      avatarRadius * 2,
      avatarRadius * 2,
    )
    ctx.fillStyle = '#ffffff'
    ctx.font = '700 15px "Poppins", sans-serif'
    ctx.textAlign = 'center'
    ctx.fillText('EC', avatarCenterX, avatarCenterY)
    ctx.textAlign = 'left'
  }
  ctx.restore()
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.4)'
  ctx.lineWidth = 2
  ctx.beginPath()
  ctx.arc(avatarCenterX, avatarCenterY, 21, 0, Math.PI * 2)
  ctx.stroke()

  // Divider: mt-4, 1px border, pt-3.5.
  const dividerY = CARD_PADDING + 44 + 16 + 0.5
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.2)'
  ctx.lineWidth = 1
  ctx.beginPath()
  ctx.moveTo(CARD_PADDING, dividerY)
  ctx.lineTo(CARD_WIDTH - CARD_PADDING, dividerY)
  ctx.stroke()

  const rowHeight = 18.72
  const rowStartY = dividerY + 0.5 + 14
  contactRows.forEach(({ label, value, glyph }, index) => {
    const rowCenterY = rowStartY + index * (rowHeight + 8) + rowHeight / 2

    ctx.fillStyle = 'rgba(255, 255, 255, 0.8)'
    ctx.font = '13.6px "boxicons"'
    ctx.textAlign = 'center'
    ctx.fillText(glyph, CARD_PADDING + 6.8, rowCenterY)

    ctx.font = '600 9.92px "Poppins", sans-serif'
    ctx.textAlign = 'left'
    if ('letterSpacing' in ctx) ctx.letterSpacing = '1.19px'
    ctx.fillText(label.toUpperCase(), CARD_PADDING + 13.6 + 6, rowCenterY)
    if ('letterSpacing' in ctx) ctx.letterSpacing = '0px'

    if (value) {
      ctx.fillStyle = '#ffffff'
      ctx.font = '600 12.48px "Poppins", sans-serif'
      ctx.textAlign = 'right'
      ctx.fillText(value, CARD_WIDTH - CARD_PADDING, rowCenterY)
      return
    }

    ctx.save()
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.5)'
    ctx.lineWidth = 1
    ctx.setLineDash([4, 4])
    ctx.beginPath()
    ctx.moveTo(CARD_WIDTH - CARD_PADDING - 112, rowCenterY + 6.8)
    ctx.lineTo(CARD_WIDTH - CARD_PADDING, rowCenterY + 6.8)
    ctx.stroke()
    ctx.restore()
  })

  return new Promise((resolve) => canvas.toBlob(resolve, 'image/png'))
}

const BusinessCard = () => {
  const cardRef = useRef(null)

  const handlePointerMove = (event) => {
    if (event.pointerType === 'touch' || prefersReducedMotion()) return
    const card = cardRef.current
    if (!card) return

    const rect = event.currentTarget.getBoundingClientRect()
    const x = (event.clientX - rect.left) / rect.width
    const y = (event.clientY - rect.top) / rect.height
    const rotateX = (0.5 - y) * MAX_TILT * 2
    const rotateY = (x - 0.5) * MAX_TILT * 2

    card.style.transform = `rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg)`
    card.style.setProperty('--card-glare-x', `${(x * 100).toFixed(1)}%`)
    card.style.setProperty('--card-glare-y', `${(y * 100).toFixed(1)}%`)
    card.style.setProperty('--card-glare-opacity', '1')
  }

  const handlePointerLeave = () => {
    const card = cardRef.current
    if (!card) return
    card.style.transform = ''
    card.style.setProperty('--card-glare-opacity', '0')
  }

  const handleDownload = async () => {
    const blob = await createBusinessCardBlob()
    if (!blob) return

    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = CARD_FILENAME
    document.body.appendChild(link)
    link.click()
    link.remove()
    setTimeout(() => URL.revokeObjectURL(url), 1000)
  }

  return (
    <div
      className="mx-auto w-full max-w-90 perspective-[1000px]"
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      onPointerCancel={handlePointerLeave}
    >
      <article
        ref={cardRef}
        aria-label="Business card for Ethan H.R. Cox"
        className="business-card relative w-full overflow-hidden rounded-2xl px-5 py-5 text-white shadow-[0_18px_35px_rgba(0,0,0,0.18)] transition-transform duration-150 ease-out will-change-transform sm:px-6 sm:py-6 dark:shadow-[0_18px_35px_rgba(0,0,0,0.5)]"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-12 -top-14 h-40 w-40 rounded-full bg-white/10"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-16 -left-12 h-36 w-36 rounded-full border border-white/15"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-20 transition-opacity duration-300"
          style={{
            opacity: 'var(--card-glare-opacity, 0)',
            background:
              'radial-gradient(circle at var(--card-glare-x, 50%) var(--card-glare-y, 50%), rgba(255, 255, 255, 0.38), rgba(255, 255, 255, 0) 55%)',
          }}
        />

        <div className="relative z-10">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-[1.15rem] font-bold leading-tight">
                Ethan H.R. Cox
              </p>
              <p className="mt-0.5 text-[0.78rem] font-semibold text-white/85">
                Computer Scientist
              </p>
            </div>
            <button
              type="button"
              onClick={handleDownload}
              aria-label="Download business card as PNG"
              title="Download Business Card"
              className="group relative flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center overflow-hidden rounded-full border-2 border-white/40 bg-white/10 transition-colors hover:border-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <img
                src={assetPath('images/portfolio.webp')}
                alt=""
                draggable={false}
                className="h-full w-full rounded-full object-cover"
              />
              <span className="absolute inset-0 flex items-center justify-center rounded-full bg-black/55 opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100">
                <i
                  className="bx bx-download text-[1.1rem] leading-none text-white"
                  aria-hidden="true"
                />
              </span>
            </button>
          </div>

          <div className="mt-4 grid gap-2 border-t border-white/20 pt-3.5">
            {contactRows.map(({ label, value, href, icon }) => (
              <div
                key={label}
                className="flex items-center justify-between gap-3"
              >
                <span className="flex shrink-0 items-center gap-1.5 text-[0.62rem] font-semibold uppercase tracking-[0.12em] text-white/80">
                  <i
                    className={`${icon} text-[0.85rem] leading-none`}
                    aria-hidden="true"
                  />
                  {label}
                </span>

                {href ? (
                  <a
                    href={href}
                    target={href.startsWith('http') ? '_blank' : undefined}
                    rel={
                      href.startsWith('http')
                        ? 'noopener noreferrer'
                        : undefined
                    }
                    className="min-w-0 truncate text-right text-[0.78rem] font-semibold text-white underline-offset-2 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                  >
                    {value}
                  </a>
                ) : (
                  <span className="block h-[0.85rem] w-24 shrink-0 border-b border-dashed border-white/50 sm:w-28">
                    <span className="sr-only">Not provided</span>
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>
      </article>
    </div>
  )
}

export default BusinessCard
