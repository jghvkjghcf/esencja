// Run with Node. The browser only needs the generated HTML, CSS and site.js.
import { readFileSync, mkdirSync, writeFileSync } from 'node:fs'

const origin = new URL(process.env.SITE_URL || 'https://esencja.j-szafranski16.workers.dev').origin
const paragraphs = lines => lines.map(s => `<p>${s}</p>`).join('\n')
const label = text => `<p class="label">${text}</p>`
const arrow = `<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" aria-hidden="true"><path d="M2 12h19m-7-7 7 7-7 7"/></svg>`

for (const lang of ['pl', 'en']) {
  const t = JSON.parse(readFileSync(`src/${lang}.json`, 'utf8'), (_, value) =>
    typeof value === 'string' ? value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('"', '&quot;') : value)
  const tr = (pl, en) => lang === 'pl' ? pl : en
  for (const page of ['home', 'bio', 'contact']) {
    const bio = page === 'bio'
    const isContact = page === 'contact'
    const pl = isContact ? 'kontakt/' : bio ? 'o-mnie/' : ''
    const en = isContact ? 'en/contact/' : bio ? 'en/about/' : 'en/'
    const dir = tr(pl, en)
    const root = '../'.repeat(dir.split('/').length - 1)
    const contactUrl = root + tr('kontakt/', 'en/contact/') + 'index.html'
    const home = page !== 'home' ? root + tr('', 'en/') + 'index.html' : ''
    const about = root + tr('o-mnie/', 'en/about/') + 'index.html'
    const contact = tr('Kontakt', 'Contact')
    const photo = (name, alt = '', eager = false) =>
      `<img src="${root}images/${name}.webp" alt="${alt}" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'}>`
    const title = isContact ? contact : bio ? t.bio[0][0] : t.title
    const language = (code, path) => code === lang
      ? `<span aria-current="true">${code.toUpperCase()}</span>`
      : `<a hreflang="${code}" lang="${code}" href="${root}${path}index.html">${code.toUpperCase()}</a>`

    const description = isContact ? t.contact[0] : bio ? t.bio[0][2] : t.heading.join(' ') + ' ' + t.subtitle
    const url = origin + '/' + dir
    const html = `<!doctype html>
<html lang="${lang}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${title} – Beata Bartecka</title>
  <meta name="description" content="${description}">
  <meta name="theme-color" content="#ffffff">
  <meta name="apple-mobile-web-app-title" content="Beata Bartecka">
  <link rel="canonical" href="${url}">
  <link rel="alternate" hreflang="pl" href="${origin}/${pl}">
  <link rel="alternate" hreflang="en" href="${origin}/${en}">
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="Beata Bartecka">
  <meta property="og:locale" content="${tr('pl_PL','en_GB')}">
  <meta property="og:url" content="${url}">
  <meta property="og:title" content="${title} – Beata Bartecka">
  <meta property="og:description" content="${description}">
  <meta property="og:image" content="${origin}/images/beata-bartecka.png">
  <meta property="og:image:type" content="image/png">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta property="og:image:alt" content="${tr('Monogram BB i kolaż Beaty Barteckiej','BB monogram and collage by Beata Bartecka')}">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:image" content="${origin}/images/beata-bartecka.png">
  <link rel="manifest" href="${root}site.webmanifest">
  <link rel="icon" href="${root}favicon.ico" sizes="32x32">
  <link rel="icon" sizes="32x32" href="${root}icon-32.png">
  <link rel="icon" sizes="512x512" href="${root}icon-512.png">
  <link rel="apple-touch-icon" sizes="180x180" href="${root}apple-touch-icon.png">
  <link rel="stylesheet" href="${root}style.css">
  <script defer src="${root}site.js"></script>
</head>
<body id="top">
<header class="wrap">
  <a class="brand" href="${home || '#top'}"><img width="48" height="60" src="${root}images/logo.png" alt="">BEATA BARTECKA</a>
  <nav aria-label="${tr('Menu główne','Main menu')}">
    <a href="${about}" ${bio ? 'aria-current="page"' : ''}>${t.bio[0][0]}</a>
    <a href="${contactUrl}" ${isContact ? 'aria-current="page"' : ''}>${contact}</a>
    <div class="languages">${language('pl',pl)} ${language('en',en)}</div>
  </nav>
</header>
<main>
${bio ? biography(t, photo, contactUrl, contact, tr) : isContact ? contactSection(t,tr) : landing(t, photo, about, tr, contactUrl)}
</main>
<footer class="wrap">
  <span>© Beata Bartecka</span>
  <a class="footer-title" href="${home || '#top'}">${t.title}</a>
  <a href="#top" class="circle up" aria-label="${tr('Wróć na górę','Back to top')}">${arrow}</a>
</footer>
</body>
</html>`
    // Bind one-letter words to the next word in text nodes only.
    const typeset = html.replace(/>[^<]+</g, text =>
      text.replace(/(?<![\p{L}\p{N}])(\p{L}) (?=\p{L}|\d)/gu, '$1\u00a0'))
    mkdirSync('public/' + dir, { recursive: true })
    writeFileSync('public/' + dir + 'index.html', typeset + '\n')
  }
}

function landing(t, photo, about, tr, contactUrl) {
  const [first, second, accent] = t.heading
  const [question, intro, ...body] = t.essence
  const motto = body.pop()
  const [daily, study, ...lines] = t.daily
  const [practice, sameDay, start, discover] = t.practice
  return `
<section class="hero wrap">
  <div class="collage">
    ${photo('esencja',tr('Twarz z muszlą, motylem i różowymi kwiatami','A face with a shell, a butterfly and pink blossoms'),true)}
    <span class="leaf tip" aria-hidden="true"></span>
    <span class="leaf upper" aria-hidden="true"></span>
    <span class="leaf lower" aria-hidden="true"></span>
    <span class="butterfly" aria-hidden="true"><i class="flyer"></i></span>
    <span class="bee" aria-hidden="true"><i class="flyer"></i></span>
  </div>
  <div>
    ${label(t.title)}
    <h1>${first}<br> ${second}<br> <em>${accent}</em></h1>
    <p>${t.subtitle}</p>
    <a class="invite" href="#esencja"><span class="circle down">${arrow}</span>${t.invite}</a>
  </div>
</section>
<section id="esencja" class="essence section">
  <div class="inset">
    ${label(question)}
    <h2>${intro}</h2>
    <div>${paragraphs(body)}<p class="lead"><em>${motto}</em></p></div>
  </div>
</section>
${spiral(t, tr)}
<section class="wonder">
  ${photo('muszla')}
  <h2>${t.wonder}</h2>
</section>
<section class="daily inset section split">
  <div>
    ${label(daily)}
    <h2><em>${study}</em></h2>
    ${paragraphs(lines)}
  </div>
  <div>
    ${label(practice)}
    <h2>${sameDay}</h2>
    <p>${start}</p>
    <details>
      <summary>${discover}</summary>
      ${t.day.map(([time, goal, copy]) => `<article>${label(time)}<h3>${goal}</h3><p>${copy}</p></article>`).join('\n')}
      <p class="lead"><em>${t.close}</em></p>
    </details>
  </div>
</section>
<template id="experiences">
  ${paragraphs(t.experiences)}
  ${t.stages.slice(0,6).map(([n, topic])=>`<article>${n} · ${topic}</article>`).join('')}
</template>
<template id="gallery"><h2>${tr('Galeria', 'Gallery')}</h2></template>
<section class="intro split inset section">
  ${photo('pomiedzy')}
  <div>
    <h2>${t.about[0]}</h2>
    <p>${t.about[1]}</p>
    <a class="link" href="${about}">${t.about[2]}</a>
  </div>
</section>
<section class="invitation inset section">
  <div><p><em>${t.invitation[1]}</em></p>Beata Bartecka</div>
  <a class="link" href="${contactUrl}">${tr('Kontakt','Contact')} ${arrow}</a>
</section>`
}

function spiral(t, tr) {
  const essence = tr('Esencja', 'Essence')
  return `<section class="spiral" id="spirala">
  <div class="spiral-content inset">
    ${label(t.spiral[0])}
    <h2>${t.spiral[1]}</h2>
    <div class="split">
      <div class="wheel">
        <div class="orbit" aria-hidden="true"><div class="shell"></div></div>
        ${t.stages.map(([n, topic],i)=>`<button style="--step:${i}" aria-label="${i===6 ? essence : n+' '+topic}">${i===6 ? essence : n}</button>`).join('\n')}
      </div>
      <div class="reading">
        <div class="stages" aria-live="polite">
          ${t.stages.map((lines,i)=>{
            const [number, topic, ...rest] = i===6 ? ['',essence,...lines] : lines
            return `<article>${label(number+' '+topic)}<h3>${rest[0]}</h3>${paragraphs(rest.slice(1))}</article>`
          }).join('\n')}
        </div>
        <div class="controls">
          <button class="circle prev" aria-label="${tr('Poprzedni etap','Previous stage')}">${arrow}</button>
          <button class="circle next" data-restart="${tr('Od początku','Start again')}" aria-label="${tr('Następny etap','Next stage')}">${arrow}</button>
        </div>
      </div>
    </div>
  </div>
</section>`
}

function contactSection(t,tr) {
  const [heading,...copy] = t.contact
  return `<section id="kontakt" class="inset section split">
  <div>
    ${label(t.invitation[0])}
    <h1>${heading}</h1>
    ${paragraphs(copy)}
    <address>
      <a class="circle" href="mailto:beatat@wr.onet.pl" title="beatat@wr.onet.pl" aria-label="E-mail · beatat@wr.onet.pl">
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <rect x="2" y="4.5" width="20" height="15" rx="2.5"/>
          <path d="m3 6 9 7 9-7"/>
        </svg>
      </a>
      <a class="circle" target="_blank" rel="noopener noreferrer" aria-label="Instagram · @beata_bartecka.art" title="Instagram · @beata_bartecka.art" href="https://www.instagram.com/beata_bartecka.art/">
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <rect x="2.5" y="2.5" width="19" height="19" rx="5.5"/>
          <circle cx="12" cy="12" r="4.5"/>
          <circle cx="17.5" cy="6.5" r="1.2" fill="currentColor" stroke="none"/>
        </svg>
      </a>
      <a class="circle" target="_blank" rel="noopener noreferrer" aria-label="Facebook · Beata Bartecka" title="Facebook · Beata Bartecka" href="https://www.facebook.com/beata.bartecka.itd">
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path fill="currentColor" stroke="none" d="M14 22v-9h3l.5-3.5H14V7c0-1 .4-1.6 1.8-1.6H18V2.2Q16.6 2 15 2c-3 0-5 1.8-5 5v2.5H7V13h3v9Z"/>
        </svg>
      </a>
    </address>
  </div>
  <div class="message">
    <form method="dialog">
      <h3>${tr('Napisz do mnie','Write to me')}</h3>
      <label>${tr('Imię','Name')}<input name="name" autocomplete="name" placeholder="${tr('Twoje imię','Your name')}" required maxlength="100"></label>
      <label>${tr('Adres e-mail','Email address')}<input type="email" name="email" autocomplete="email" placeholder="${tr('Twój adres e-mail','Your email address')}" required maxlength="254"></label>
      <label>${tr('Wiadomość','Message')}<textarea name="message" rows="3" placeholder="${tr('Co chciałabyś / chciałbyś mi przekazać?', 'What would you like to share with me?')}" required maxlength="1500"></textarea></label>
      <button class="link">${tr('Wyślij wiadomość','Send message')} ${arrow}</button>
    </form>
    <section class="thanks" hidden tabindex="-1" aria-labelledby="thanks-title" aria-describedby="thanks-copy">
      <span class="butterfly flyer" aria-hidden="true"></span>
      <h2 id="thanks-title"><em>${t.thanks[0]}</em></h2>
      <p id="thanks-copy">${t.thanks[1]}</p>
    </section>
  </div>
</section>`
}

function biography(t, photo, contactUrl, contact, tr) {
  const [[about, title, ...intro], [path, ...story], [creativity,...art],
         [space, ...qualities], [compose, principles, ...work], [essence,...returning], signature] = t.bio
  return `<article class="bio inset">
  <section class="split opening">
    <div>
      ${label(about)}
      <h1>${title}</h1>
      ${paragraphs(intro)}
    </div>
    ${photo('ogrod',tr('Beata Bartecka w ogrodzie','Beata Bartecka in the garden'),true)}
  </section>
  <section class="split section">
    <aside><h2>${path}</h2>${photo('beata',tr('Beata Bartecka z aparatem','Beata Bartecka with her camera'))}</aside>
    <div>${paragraphs(story)}</div>
  </section>
  <section id="creativity" class="split section creativity">
    <aside><h2><em>${creativity}</em></h2></aside>
    <div>${paragraphs(art)}</div>
  </section>
  <div class="sequence" role="img" aria-label="${tr('Sześć autoportretów w świetle i cieniu','Six self-portraits in light and shadow')}">
    ${Array.from({length:6}, (_,i)=>photo('swiatlo-'+(i+1))).join('')}
  </div>
  <section class="qualities section">
    <h2>${space}</h2>
    ${paragraphs(qualities.slice(0,2))}
    <ul>${qualities.slice(2,-1).map(pair => {
      const [left, join, right] = pair.split(/ (ze?|and) /)
      return `<li><span>${left}</span> <span>${join}</span> <span>${right}</span></li>`
    }).join('\n')}</ul>
    <p><em>${qualities.at(-1)}</em></p>
  </section>
  <section class="split section">
    <aside><h2>${compose}</h2>${photo('portret','Beata Bartecka')}</aside>
    <div>
      <p class="principles">${principles}</p>
      ${paragraphs(work)}
    </div>
  </section>
  <section id="powrot" class="returning">
    <div class="returning-intro">
      <h2><em>${essence}</em></h2>
      ${paragraphs(returning.slice(0,3))}
    </div>
    <div class="split continuation">
      <p>${returning[3]}</p>
      <div>${paragraphs(returning.slice(4))}</div>
    </div>
  </section>
  <div class="signature">
    ${paragraphs(signature.slice(0,2))}${signature[2]}<br>
    <a class="link" href="${contactUrl}">${contact} ${arrow}</a>
  </div>
</article>`
}
