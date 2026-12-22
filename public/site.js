const spiral = document.querySelector('.spiral')
if (spiral) setupSpiral(spiral)

function setupSpiral(section) {
  const panel = section.querySelector('.pinned')
  const steps = [...section.querySelectorAll('.wheel button')]
  const readings = section.querySelectorAll('article')
  const back = section.querySelector('.prev')
  const next = section.querySelector('.next')
  const last = steps.length - 1
  let active = -1
  let distance = 0

  function show(index) {
    if (active === index) return
    active = index
    steps.forEach((button, i) => {
      button.setAttribute('aria-pressed', i === index)
      readings[i].classList.toggle('active', i === index)
    })
    panel.style.setProperty('--angle', index * 60 + 'deg')
    back.disabled = index === 0
    next.disabled = index === last
  }

  // Scroll position is the single source of truth for both wheel and button navigation.
  function onScroll() {
    if (!distance) return
    const progress = -section.getBoundingClientRect().top / distance
    show(Math.min(last, Math.max(0, Math.round(progress))))
  }

  function go(index) {
    const top = window.scrollY + section.getBoundingClientRect().top
    window.scrollTo({ top: top + index * distance, behavior: 'instant' })
  }

  function layout() {
    section.classList.add('interactive')
    const fits = innerWidth >= 900 && panel.scrollHeight <= innerHeight
    section.classList.toggle('interactive', fits)
    distance = fits ? innerHeight * .52 : 0
    section.style.height = fits ? innerHeight + last * distance + 'px' : ''
    onScroll()
  }

  steps.forEach((button, i) => button.addEventListener('click', () => go(i)))
  back.addEventListener('click', () => go(active - 1))
  next.addEventListener('click', () => go(active + 1))
  window.addEventListener('scroll', onScroll, { passive: true })
  window.addEventListener('resize', layout)
  layout()
  document.fonts.ready.then(layout)
}

const thanks = document.querySelector('#kontakt dialog')
document.querySelector('#kontakt form')?.addEventListener('submit', event => {
  event.preventDefault()
  // Preview only. After integration, wait for a successful response here.
  thanks.showModal()
})
thanks?.querySelector('button').addEventListener('click', () => thanks.close())
thanks?.addEventListener('click', event => {
  if (event.target === thanks && !thanks.matches(':hover')) thanks.close()
})
