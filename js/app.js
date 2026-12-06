{
const D = window.SABA;
const view = document.getElementById('view');
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const kicker = D.brand.since ? 'Serving Guangzhou since ' + D.brand.since : 'Serving Guangzhou for 25+ years';
const amap = (q) => 'https://uri.amap.com/search?keyword=' + encodeURIComponent(q);

const placeCard = (p, cityName) => `
  <article class="place" data-s="${esc((p.name + ' ' + p.zh + ' ' + p.area + ' ' + p.tag + ' ' + p.about).toLowerCase())}">
    <div class="row"><h3>${esc(p.name)}</h3><span class="tag">${esc(p.tag)}</span></div>
    <div><span class="zh">${esc(p.zh)}</span> · <span class="area">${esc(p.area)}</span></div>
    <p style="margin:0">${esc(p.about)}</p>
    ${p.tip ? `<p class="tip"><b>Tip:</b> ${esc(p.tip)}</p>` : ''}
    <a class="map" href="${amap(p.zh + ' ' + cityName)}" target="_blank" rel="noopener">Open in map →</a>
  </article>`;

const wechatLabel = () => D.brand.wechat ? 'WeChat (ID: ' + D.brand.wechat + ')' : 'WeChat (ID to be added)';

const legalPage = (title, sections) => {
  const L = window.SABA_LEGAL;
  const fill = t => esc(t).replace(/\{contact\}/g, esc(wechatLabel()));
  return `
    <section class="band"><div class="wrap legal">
      <h1>${esc(title)}</h1>
      <p class="upd">Last updated ${esc(L.updated)} · ${esc(D.brand.company)}</p>
      <nav class="toc" aria-label="On this page">${sections.map((x, i) => `<a href="#${title === 'Terms of Use' ? 'terms' : 'privacy'}" data-go="s${i}">${esc(x.h)}</a>`).join('')}</nav>
      ${sections.map((x, i) => `<section id="s${i}"><h2>${esc(x.h)}</h2>${x.p.map(t => `<p>${fill(t)}</p>`).join('')}</section>`).join('')}
      <p class="other">${title === 'Terms of Use' ? 'See also our <a href="#privacy">Privacy Policy</a>.' : 'See also our <a href="#terms">Terms of Use</a>.'}</p>
    </div></section>`;
};

const pages = {
  home() {
    const c = D.cities;
    return `
    <section class="hero">
      <div class="in">
        <div>
          <span class="kick">${esc(kicker)}</span>
          <h1>Welcome to Saba</h1>
          <p>${esc(D.brand.tagline)}</p>
          <p class="story">${esc(D.brand.story)}</p>
          <div class="btns"><a class="btn" href="#menu">See our menu</a><a class="btn ghost" href="#locations">Find us</a></div>
        </div>
        <img class="big" src="assets/logo.svg" alt="Saba logo" width="260" height="260">
      </div>
      <img class="ruins" src="assets/ruins.svg" alt="Line drawing of the ancient ruins of Saba in Yemen" width="1000" height="384">
    </section>
    <section class="band"><div class="wrap">
      <h2>Explore our cities</h2>
      <p class="lead">The markets we know, the places worth seeing, and tips from people who have lived and worked here for years.</p>
      <div class="cities">
        ${Object.entries(c).map(([k, v]) => `
          <a class="city" href="#${k}">
            <h3>${esc(v.name)} <span class="zh">${esc(v.nameZh)}</span></h3>
            <p>${esc(v.intro)}</p>
            <div class="links"><span class="chip">${v.markets.length} markets</span><span class="chip">${v.tourism.length} places to visit</span></div>
          </a>`).join('')}
      </div>
    </div></section>`;
  },

  menu() {
    return `
    <section class="band"><div class="wrap">
      <div class="shead"><div><h2>Our menu</h2><p class="lead">Served at both Saba restaurants.</p></div>
        <div class="mnav"><button class="round" data-m="-1" aria-label="Previous page">‹</button><button class="round" data-m="1" aria-label="Next page">›</button></div></div>
      <div class="menu" id="menu">
        ${D.menu.map((m, i) => `
          <figure class="mpage">
            <img src="${esc(m.file)}" alt="${esc(m.title)}" loading="lazy" data-i="${i}">
            <figcaption>${esc(m.title)}</figcaption>
          </figure>`).join('')}
      </div>
    </div></section>`;
  },

  locations() {
    const row = (label, val, zh) => `<dt>${label}</dt><dd${zh ? ' class="zh"' : ''}>${val ? esc(val) : '<span class="todo">To be added</span>'}</dd>`;
    return `
    <section class="band"><div class="wrap">
      <h2>Our restaurants</h2>
      <p class="lead">Come and eat with us in Guangzhou or Yiwu.</p>
      <div class="branches" style="margin-top:22px">
        ${D.branches.map(b => `
          <article class="branch">
            <div class="bh"><small>${esc(b.label)}</small><h3>${esc(b.name)}</h3></div>
            <dl>
              ${row('Address', b.address)}
              ${row('For taxi', b.addressZh, true)}
              ${row('Phone', b.phone)}
              ${row('Hours', b.hours)}
            </dl>
            <div class="acts">
              <a class="btn red" href="${amap(b.addressZh || b.mapQuery)}" target="_blank" rel="noopener">Open in map</a>
              <a class="btn line" href="#${b.city}">${esc(D.cities[b.city].name)} guide</a>
            </div>
          </article>`).join('')}
      </div>
    </div></section>`;
  },

  city(key, tab) {
    const c = D.cities[key];
    const list = tab === 'tourism' ? c.tourism : c.markets;
    return `
    <section class="band cityhero"><div class="wrap">
      <h1>${esc(c.name)}<span class="zh">${esc(c.nameZh)}</span></h1>
      <p class="lead">${esc(c.intro)}</p>
    </div></section>
    <section class="band"><div class="wrap">
      <div class="tools">
        <div class="tabs" role="tablist">
          <a href="#${key}-markets" class="${tab !== 'tourism' ? 'on' : ''}" role="tab">Markets</a>
          <a href="#${key}-tourism" class="${tab === 'tourism' ? 'on' : ''}" role="tab">Tourism</a>
        </div>
        <input class="search" id="q" type="search" placeholder="Search ${tab === 'tourism' ? 'places' : 'markets'}…" aria-label="Search">
      </div>
      <div class="grid" id="list">${list.map(p => placeCard(p, c.nameZh)).join('')}</div>
      <p class="empty" id="none" hidden>Nothing matches that search.</p>
      <p class="note">Starter list — Saba team to review and add the places we know best.</p>
    </div></section>`;
  },

  privacy() { return legalPage('Privacy Policy', window.SABA_LEGAL.privacy); },
  terms() { return legalPage('Terms of Use', window.SABA_LEGAL.terms); },

  hotels() {
    return `
    <section class="band"><div class="wrap">
      <div class="soon">
        <h2>Hotels — coming soon</h2>
        <p class="lead" style="margin:0">We are building Saba into an app for visitors to Guangzhou and Yiwu. Partner hotels will appear here with rooms, prices and directions.</p>
        <div class="steps">
          <div class="step"><b>For travellers</b>Trusted stays near the markets and our restaurants.</div>
          <div class="step"><b>For hotels</b>Reach buyers and tourists who already use Saba to plan their trip.</div>
          <div class="step"><b>Get in touch</b>Message us on ${esc(wechatLabel())}.</div>
        </div>
      </div>
    </div></section>`;
  }
};

function render() {
  const h = (location.hash || '#home').slice(1);
  let html, active = h;
  const m = h.match(/^(guangzhou|yiwu)(?:-(markets|tourism))?$/);
  if (m) { html = pages.city(m[1], m[2] || 'markets'); active = m[1]; }
  else if (pages[h] && h !== 'city') html = pages[h]();
  else { html = pages.home(); active = 'home'; }
  view.innerHTML = html;
  document.querySelectorAll('.nav a').forEach(a => a.classList.toggle('on', a.dataset.r === active));
  window.scrollTo(0, 0);
  bind();
}

function bind() {
  // menu images: show a placeholder until the real designs are added
  view.querySelectorAll('.mpage img').forEach(img => {
    img.addEventListener('error', () => {
      const ph = document.createElement('div');
      ph.className = 'ph';
      ph.textContent = 'Menu design goes here — add ' + img.getAttribute('src');
      img.replaceWith(ph);
    }, { once: true });
  });
  const strip = view.querySelector('#menu');
  if (strip) {
    view.querySelectorAll('[data-m]').forEach(b => b.addEventListener('click', () =>
      strip.scrollBy({ left: Number(b.dataset.m) * (strip.firstElementChild?.offsetWidth + 16 || 300), behavior: 'smooth' })));
    strip.tabIndex = 0;
    strip.addEventListener('keydown', e => {
      if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { e.preventDefault(); strip.scrollBy({ left: (e.key === 'ArrowRight' ? 1 : -1) * 300, behavior: 'smooth' }); }
    });
  }
  view.querySelectorAll('[data-go]').forEach(a => a.addEventListener('click', e => {
    e.preventDefault(); document.getElementById(a.dataset.go)?.scrollIntoView({ behavior: 'smooth' });
  }));
  const q = view.querySelector('#q');
  if (q) q.addEventListener('input', () => {
    const t = q.value.trim().toLowerCase();
    let n = 0;
    view.querySelectorAll('#list .place').forEach(c => { const ok = !t || c.dataset.s.includes(t); c.hidden = !ok; if (ok) n++; });
    view.querySelector('#none').hidden = n > 0;
  });
}

document.getElementById('ftag').textContent = D.brand.tagline;
{ const w = document.getElementById('fwechat'); w.textContent = 'Contact us on ' + wechatLabel();
  if (D.brand.wechatQR) { const im = new Image(); im.src = D.brand.wechatQR; im.alt = 'Saba WeChat QR code'; im.className = 'qr'; w.after(im); } }
document.getElementById('copy').textContent = '© ' + new Date().getFullYear() + ' ' + D.brand.company + ' · Guangzhou · Yiwu';
window.addEventListener('hashchange', render);
render();

// Offline / installable app support (works when hosted on https)
try { if ('serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register('sw.js').catch(() => {}); } catch (e) {}
}
