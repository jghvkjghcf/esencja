const spiral = document.querySelector('.spiral')
if (spiral) setupSpiral(spiral)

const collage = document.querySelector('.collage img')
if (collage && !collage.complete) {
  collage.parentElement.classList.add('loading')
  collage.addEventListener('load', () => collage.parentElement.classList.remove('loading'), { once: true })
}

if ('IntersectionObserver' in window && matchMedia('(prefers-reduced-motion: no-preference)').matches) {
  const reveal = new IntersectionObserver(entries => {
    for (const { target, isIntersecting, boundingClientRect } of entries) {
      if (isIntersecting || boundingClientRect.top < 0) target.classList.replace('waiting', 'arrive')
    }
  })

  // Replay only after scrolling well above the content, never while reading back up.
  const reset = new IntersectionObserver(entries => {
    for (const { target, boundingClientRect } of entries) {
      if (boundingClientRect.top >= innerHeight + 80) target.classList.replace('arrive', 'waiting')
    }
  }, { rootMargin: '0px 0px 80px' })

  const sections = document.querySelectorAll(`
    .essence > .label, .essence h2, .essence .split > *,
    .interactive .wheel svg, .wonder > *, .daily > div, .intro > *, .invitation > *,
    .bio .section.split > *, .qualities, .sequence, .signature
  `)
  for (const section of sections) {
    section.classList.add(section.getBoundingClientRect().top >= innerHeight ? 'waiting' : 'arrive')
    reveal.observe(section)
    reset.observe(section)
  }
}

function setupSpiral(section) {
  const steps = [...section.querySelectorAll('.wheel button')]
  const readings = section.querySelectorAll('article')
  const back = section.querySelector('.prev')
  const next = section.querySelector('.next')
  let active = 0

  function show(index) {
    active = index
    steps.forEach((button, i) => {
      button.setAttribute('aria-pressed', i === index)
      readings[i].hidden = i !== index
    })
    section.style.setProperty('--angle', index * 60 + 'deg')
    back.disabled = index === 0
    next.disabled = index === steps.length - 1
  }

  steps.forEach((button, i) => button.addEventListener('click', () => show(i)))
  back.addEventListener('click', () => show(active - 1))
  next.addEventListener('click', () => show(active + 1))
  section.classList.add('interactive')
  show(0)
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
