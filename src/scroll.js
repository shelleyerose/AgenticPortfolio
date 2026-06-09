// Maps hero scroll position to a 0..1 progress value and forwards it to the
// p5 sketch so the animation fades/slows as the user scrolls past the hero.
export function initScrollObserver(sketchInstance) {
  if (!sketchInstance || typeof sketchInstance.setScrollProgress !== 'function') return
  const hero = document.getElementById('hero')
  if (!hero) return

  let ticking = false

  const update = () => {
    const rect = hero.getBoundingClientRect()
    const progress = Math.max(0, Math.min(1, -rect.top / hero.offsetHeight))
    sketchInstance.setScrollProgress(progress)
    ticking = false
  }

  const onScroll = () => {
    if (!ticking) {
      window.requestAnimationFrame(update)
      ticking = true
    }
  }

  window.addEventListener('scroll', onScroll, { passive: true })
  update()
}
