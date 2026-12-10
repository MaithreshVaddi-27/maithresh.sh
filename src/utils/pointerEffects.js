// Pointer-follow effects for fine-pointer devices only: a dot tracking the
// pointer instantly plus a trailing ring, replacing the native cursor only
// after successful init (html.has-custom-cursor), plus --mx/--my custom
// properties on cards for the CSS radial reveal. No-op on coarse pointers and
// under reduced-motion. Returns a cleanup function that restores the native
// cursor.
export function initPointerEffects() {
  if (typeof window === 'undefined') return () => {}
  const finePointer = window.matchMedia('(pointer: fine) and (hover: hover)')
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
  if (!finePointer.matches || reducedMotion.matches) return () => {}

  const dot = document.createElement('div')
  dot.className = 'pointer-cursor-dot'
  dot.setAttribute('aria-hidden', 'true')
  const ring = document.createElement('div')
  ring.className = 'pointer-cursor-ring'
  ring.setAttribute('aria-hidden', 'true')
  document.body.append(dot, ring)
  document.documentElement.classList.add('has-custom-cursor')

  let mouseX = -100
  let mouseY = -100
  let ringX = -100
  let ringY = -100
  let scale = 1
  let targetScale = 1
  let dotScale = 1
  let pressed = false
  let lastInteractive = false
  let visible = false
  let rafId = 0

  const applyDot = () => {
    dot.style.transform = `translate(${mouseX}px, ${mouseY}px) scale(${dotScale})`
  }
  const computeTargetScale = () => (pressed ? 0.75 : lastInteractive ? 1.7 : 1)

  const frame = () => {
    ringX += (mouseX - ringX) * 0.18
    ringY += (mouseY - ringY) * 0.18
    scale += (targetScale - scale) * 0.2
    ring.style.transform = `translate(${ringX}px, ${ringY}px) scale(${scale})`
    const settled =
      Math.abs(mouseX - ringX) < 0.5 &&
      Math.abs(mouseY - ringY) < 0.5 &&
      Math.abs(targetScale - scale) < 0.01
    rafId = settled ? 0 : window.requestAnimationFrame(frame)
  }
  const schedule = () => {
    if (!rafId) rafId = window.requestAnimationFrame(frame)
  }

  const onPointerMove = (e) => {
    mouseX = e.clientX
    mouseY = e.clientY
    if (!visible) {
      visible = true
      ringX = mouseX
      ringY = mouseY
      dot.classList.add('is-visible')
      ring.classList.add('is-visible')
    }
    applyDot()
    const target = e.target instanceof Element ? e.target : null
    const card = target?.closest('.system-row, .ledger-entry')
    if (card) {
      const rect = card.getBoundingClientRect()
      card.style.setProperty('--mx', `${Math.round(e.clientX - rect.left)}px`)
      card.style.setProperty('--my', `${Math.round(e.clientY - rect.top)}px`)
    }
    lastInteractive = Boolean(target?.closest('a, button, [role="tab"]'))
    targetScale = computeTargetScale()
    ring.classList.toggle('is-active', lastInteractive && !pressed)
    schedule()
  }

  const onPointerDown = () => {
    pressed = true
    dotScale = 0.6
    applyDot()
    targetScale = computeTargetScale()
    ring.classList.remove('is-active')
    schedule()
  }

  const onPointerUp = () => {
    pressed = false
    dotScale = 1
    applyDot()
    targetScale = computeTargetScale()
    ring.classList.toggle('is-active', lastInteractive)
    schedule()
  }

  const onPointerLeaveWindow = () => {
    visible = false
    dot.classList.remove('is-visible')
    ring.classList.remove('is-visible')
  }

  const onMouseOut = (e) => {
    if (!e.relatedTarget) onPointerLeaveWindow()
  }

  const cleanup = () => {
    if (rafId) window.cancelAnimationFrame(rafId)
    rafId = 0
    document.removeEventListener('pointermove', onPointerMove)
    document.removeEventListener('pointerdown', onPointerDown)
    document.removeEventListener('pointerup', onPointerUp)
    document.removeEventListener('mouseout', onMouseOut)
    reducedMotion.removeEventListener('change', onMotionChange)
    document.documentElement.classList.remove('has-custom-cursor')
    dot.remove()
    ring.remove()
  }

  const onMotionChange = () => {
    if (reducedMotion.matches) cleanup()
  }

  document.addEventListener('pointermove', onPointerMove, { passive: true })
  document.addEventListener('pointerdown', onPointerDown, { passive: true })
  document.addEventListener('pointerup', onPointerUp, { passive: true })
  document.addEventListener('mouseout', onMouseOut)
  reducedMotion.addEventListener('change', onMotionChange)
  return cleanup
}
