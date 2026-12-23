const spiral = document.querySelector('.spiral')
if (spiral) setupSpiral(spiral)

const collage = document.querySelector('.collage img')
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

// Trace overlapping petals in the original 880 × 1324 image. Each hinges
// out from the flower's centre and settles onto its own place in the photo.
function bloom(image) {
  const motion = matchMedia('(prefers-reduced-motion: no-preference)')
  if (!image.naturalWidth || !motion.matches) return
  const petals = document.createElement('div')
  petals.setAttribute('aria-hidden', 'true')

  function petal(x, y, width, height, path, pivot, folded, delay) {
    const layer = document.createElement('canvas')
    layer.width = width
    layer.height = height
    const ctx = layer.getContext('2d')
    ctx.translate(-x, -y)
    ctx.clip(new Path2D(path))
    ctx.drawImage(image, 0, 0)
    // Feather the attached edge into the stationary petals underneath.
    const top = parseFloat(pivot.split(' ')[1]) < 50
    const fade = ctx.createLinearGradient(0, top ? y : y + height, 0, top ? y + height : y)
    fade.addColorStop(0, 'transparent')
    fade.addColorStop(.38, 'black')
    ctx.globalCompositeOperation = 'destination-in'
    ctx.fillStyle = fade
    ctx.fillRect(x, y, width, height)
    layer.style.cssText = `left:${100*x/880}%;top:${100*y/1324}%;width:${100*width/880}%;
      transform-origin:${pivot};--folded:${folded};animation-delay:${delay}s`
    petals.append(layer)
  }

  // Large rose above the shell, from the rear petals to the cupped front.
  petal(347, 80, 119, 68,
    'M352 130 Q350 106 375 105 Q387 81 410 98 Q440 86 448 110 Q467 106 459 134 Q432 116 419 127 Q384 107 365 145Z',
    '50% 20%', 'translateY(38%) rotateX(38deg) rotate(-8deg)', .98)
  petal(319, 112, 78, 89,
    'M322 143 Q327 131 335 135 Q332 122 355 117 Q348 136 367 160 L394 194 Q352 180 322 143Z',
    '20% 65%', 'translate(46%, -4%) rotateY(-46deg) rotate(13deg)', 1.23)
  petal(409, 106, 87, 100,
    'M414 177 Q420 161 440 165 Q447 153 465 158 Q452 148 457 134 Q470 123 451 112 Q486 103 483 134 Q505 151 457 201 L442 203Z',
    '85% 70%', 'translate(-43%, -7%) rotateY(44deg) rotate(-14deg)', 1.14)
  petal(354, 155, 99, 62,
    'M358 158 Q371 166 381 164 L389 171 Q402 163 420 180 Q437 181 441 197 L451 206 Q431 224 393 199 Q363 182 358 158Z',
    '68% 84%', 'translate(-7%, -64%) rotateX(-26deg) rotate(-9deg)', 1.44)
  petal(311, 145, 106, 102,
    'M317 151 C339 161 344 171 364 180 Q379 185 393 205 Q411 211 411 238 Q386 218 352 238 Q329 230 323 205 L316 176 Q322 166 317 151Z',
    '50% 80%', 'translate(20%, -24%) rotateX(-38deg) rotate(-12deg)', 1.07)

  // Smaller rose beside the butterfly.
  petal(225, 184, 70, 87,
    'M232 257 Q223 237 238 218 Q236 203 259 191 Q276 185 292 201 Q269 212 275 235 Q265 260 238 267Z',
    '30% 80%', 'translate(23%, -24%) rotateY(-39deg) rotate(18deg)', .46)
  petal(249, 167, 79, 110,
    'M254 271 Q275 249 290 227 Q313 199 300 178 Q319 181 317 209 Q324 243 254 271Z',
    '75% 73%', 'translate(-26%, -9%) rotateY(39deg) rotate(9deg)', .68)

  // Round bloom by the temple.
  petal(419, 467, 112, 80,
    'M433 537 Q430 512 451 499 Q467 477 487 478 Q499 472 526 479 Q500 479 491 494 Q480 516 460 518 Q467 529 447 534Z',
    '55% 18%', 'translate(11%, 30%) rotateX(32deg) rotate(-9deg)', 1.78)
  petal(486, 475, 76, 144,
    'M492 489 Q511 474 536 489 Q564 508 551 532 Q565 568 536 611 L510 617 Q542 594 537 549 Q538 514 492 489Z',
    '70% 70%', 'translate(-33%, -4%) rotateY(38deg) rotate(-14deg)', 2.02)
  petal(452, 531, 99, 95,
    'M464 558 Q478 535 501 539 Q515 535 517 546 Q544 532 543 563 Q537 604 510 618 L481 613 Q480 577 464 558Z',
    '56% 82%', 'translate(2%, -33%) rotateX(-34deg) rotate(11deg)', 2.27)
  petal(395, 507, 67, 110,
    'M409 541 Q407 513 426 514 Q443 521 445 543 Q465 578 455 611 Q421 604 409 568Z',
    '50% 82%', 'translate(47%, -12%) rotateY(-38deg) rotate(16deg)', 1.9)

  image.parentElement.append(petals)
  const clear = () => {
    motion.removeEventListener('change', clear)
    petals.remove()
  }
  motion.addEventListener('change', clear)
  Promise.allSettled(petals.getAnimations({ subtree: true }).map(a => a.finished)).then(clear)
}

if (collage) {
  function openCollage() {
    collage.parentElement.classList.remove('loading')
    bloom(collage)
  }
  if (collage.complete) openCollage()
  else {
    collage.parentElement.classList.add('loading')
    collage.addEventListener('load', openCollage, { once: true })
  }
}

function setupSpiral(section) {
  const steps = [...section.querySelectorAll('.wheel button')]
  const readings = section.querySelectorAll('article')
  const back = section.querySelector('.prev')
  const next = section.querySelector('.next')
  const forward = next.getAttribute('aria-label')
  let active = 0
  let rotation = 0

  function show(index) {
    const delta = index - active
    rotation += Math.abs(delta) > steps.length / 2 ? delta - Math.sign(delta) * steps.length : delta
    active = index
    steps.forEach((button, i) => {
      button.setAttribute('aria-pressed', i === index)
      readings[i].hidden = i !== index
    })
    section.style.setProperty('--angle', rotation * 360 / steps.length + 'deg')
    back.disabled = index === 0
    const last = index === steps.length - 1
    next.classList.toggle('restart', last)
    next.setAttribute('aria-label', last ? next.dataset.restart : forward)
  }

  steps.forEach((button, i) => button.addEventListener('click', () => show(i)))
  back.addEventListener('click', () => show(active - 1))
  next.addEventListener('click', () => show((active + 1) % steps.length))
  section.classList.add('interactive')
  show(0)
}

document.querySelector('#kontakt form')?.addEventListener('submit', event => {
  event.preventDefault()
  // Preview only. After integration, wait for a successful response here.
  const form = event.currentTarget
  const thanks = form.nextElementSibling
  form.inert = true
  thanks.hidden = false
  thanks.focus({ preventScroll: true })
})
