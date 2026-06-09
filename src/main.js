import { initSketch } from './sketch.js'
import { initScrollObserver } from './scroll.js'

// Mobile nav toggle
const navToggle = document.querySelector('.nav-toggle')
const navLinks = document.getElementById('nav-links')

navToggle?.addEventListener('click', () => {
  const expanded = navToggle.getAttribute('aria-expanded') === 'true'
  navToggle.setAttribute('aria-expanded', String(!expanded))
  navLinks?.classList.toggle('nav-links--open')
})

// Close the mobile menu after following an in-page link
navLinks?.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    navToggle?.setAttribute('aria-expanded', 'false')
    navLinks.classList.remove('nav-links--open')
  })
})

// P5.js hero sketch + scroll wiring
const sketchInstance = initSketch('hero-canvas')
initScrollObserver(sketchInstance)
