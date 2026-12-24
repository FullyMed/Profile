/* Loaded with async just above the contact form, so everything before the form exists already.
   What sits in the form and below is wired up at the end, once the page has been read. */
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const finePointer = matchMedia('(hover: hover) and (pointer: fine)');

/* Header: frosted once the page moves */
const bar = document.getElementById('bar');
const stage = document.getElementById('stage');
const onScroll = () => {
  bar.classList.toggle('is-scrolled', scrollY > 24);
  // Only matters for the still picture that stands in when there is no 3D
  stage.classList.toggle('is-dim', scrollY > innerHeight * 0.5);
};
addEventListener('scroll', onScroll, { passive: true });
onScroll();

/* Headline: letters run through Latin and Chinese characters, then settle.
   Screen readers get the real name through aria-label while it runs. */
const headline = document.getElementById('headline');
const NARROW = 'iljftrI';
const LETTERS = 'aefmnoxAEFLNX';
const HAN = '日月明光忠傅木人火水';
const pick = (set) => set[(Math.random() * set.length) | 0];
let scrambling = false;

function scramble() {
  if (scrambling || reduced.matches) return;
  scrambling = true;
  const parts = [...headline.querySelectorAll('[data-scramble]')];
  const saved = parts.map((el) => el.textContent);
  headline.setAttribute('aria-label', headline.textContent.replace(/\s+/g, ' ').trim());
  const cells = [];
  parts.forEach((el, p) => {
    el.textContent = '';
    [...saved[p]].forEach((ch, i) => {
      const cell = document.createElement('span');
      cell.className = 'cell';
      cell.setAttribute('aria-hidden', 'true');
      const real = document.createElement('b');
      real.textContent = ch;
      const fake = document.createElement('i');
      cell.append(real, fake);
      el.append(cell);
      cells.push({ cell, real, fake, end: 320 + p * 200 + i * 60, next: 0, done: false });
    });
  });
  // How much of a full square each slot offers, so a stand-in never spills onto its neighbours
  for (const c of cells) c.room = c.cell.offsetWidth / parseFloat(getComputedStyle(c.cell).fontSize);
  const start = performance.now();
  const step = (now) => {
    const t = now - start;
    let left = 0;
    for (const c of cells) {
      if (c.done) continue;
      if (t >= c.end) {
        c.done = true;
        c.fake.remove();
        c.real.style.visibility = 'visible';
      } else {
        left++;
        if (t >= c.next) {
          const han = c.room > 0.5 && Math.random() < 0.6;
          c.fake.textContent = pick(han ? HAN : c.room > 0.5 ? LETTERS : NARROW);
          c.fake.style.fontSize = han ? `${Math.min(1, c.room)}em` : '';
          c.next = t + 55;
        }
      }
    }
    if (left) {
      requestAnimationFrame(step);
      return;
    }
    parts.forEach((el, p) => { el.textContent = saved[p]; });
    headline.removeAttribute('aria-label');
    scrambling = false;
  };
  requestAnimationFrame(step);
}
document.fonts.ready.then(scramble);
headline.addEventListener('pointerenter', () => { if (finePointer.matches) scramble(); });

/* Magnetic buttons: a spring pulls the button, and its label a little further */
if (finePointer.matches && !reduced.matches) {
  const REACH = 70;
  const items = [...document.querySelectorAll('[data-magnetic]')].map((el) => ({
    el, label: el.firstElementChild, x: 0, y: 0, vx: 0, vy: 0, tx: 0, ty: 0,
  }));
  let running = false;
  let last = 0;
  const tick = (now) => {
    const dt = Math.min((now - last) / 1000, 1 / 30);
    last = now;
    let moving = false;
    for (const m of items) {
      m.vx += ((m.tx - m.x) * 190 - m.vx * 19) * dt;
      m.vy += ((m.ty - m.y) * 190 - m.vy * 19) * dt;
      m.x += m.vx * dt;
      m.y += m.vy * dt;
      if (Math.abs(m.tx - m.x) + Math.abs(m.ty - m.y) + Math.abs(m.vx) + Math.abs(m.vy) > 0.05) moving = true;
      else { m.x = m.tx; m.y = m.ty; m.vx = m.vy = 0; }
      m.el.style.transform = `translate(${m.x.toFixed(2)}px, ${m.y.toFixed(2)}px)`;
      m.label.style.transform = `translate(${(m.x * 0.35).toFixed(2)}px, ${(m.y * 0.35).toFixed(2)}px)`;
    }
    running = moving;
    if (moving) requestAnimationFrame(tick);
  };
  const wake = () => {
    if (running) return;
    running = true;
    last = performance.now();
    requestAnimationFrame(tick);
  };
  addEventListener('pointermove', (e) => {
    for (const m of items) {
      const r = m.el.getBoundingClientRect();
      // Measure from where the button rests, not from where the spring has it now.
      const dx = e.clientX - (r.left + r.width / 2 - m.x);
      const dy = e.clientY - (r.top + r.height / 2 - m.y);
      const gap = Math.hypot(Math.max(Math.abs(dx) - r.width / 2, 0), Math.max(Math.abs(dy) - r.height / 2, 0));
      const pull = Math.max(0, 1 - gap / REACH);
      m.tx = dx * 0.24 * pull;
      m.ty = dy * 0.34 * pull;
    }
    wake();
  }, { passive: true });
  document.documentElement.addEventListener('pointerleave', () => {
    for (const m of items) m.tx = m.ty = 0;
    wake();
  });
}

/* Menus: language, and the section links on small screens */
const menus = [['lang-dropdown-btn', 'lang-dropdown-menu'], ['mobile-menu-button', 'mobile-menu']].map(([b, m]) => {
  const button = document.getElementById(b);
  const menu = document.getElementById(m);
  const set = (open) => {
    menu.dataset.open = open;
    button.setAttribute('aria-expanded', open);
  };
  button.addEventListener('click', () => {
    const open = menu.dataset.open !== 'true';
    menus.forEach((other) => other.set(false));
    set(open);
  });
  menu.addEventListener('click', (e) => { if (e.target.closest('a')) set(false); });
  // Tabbing past the last link closes the menu
  menu.addEventListener('focusout', (e) => {
    if (e.relatedTarget && e.relatedTarget !== button && !menu.contains(e.relatedTarget)) set(false);
  });
  return { button, menu, set };
});
document.addEventListener('click', (e) => {
  for (const { button, menu, set } of menus) if (!button.contains(e.target) && !menu.contains(e.target)) set(false);
});
document.addEventListener('keydown', (e) => {
  if (e.key !== 'Escape') return;
  for (const { button, menu, set } of menus) {
    if (menu.dataset.open !== 'true') continue;
    if (menu.contains(document.activeElement)) button.focus();
    set(false);
  }
});
// Switching language keeps your place on the page
document.querySelectorAll('.lang-option').forEach((a) => {
  const base = a.getAttribute('href');
  a.addEventListener('click', () => a.setAttribute('href', base + location.hash));
});

/* Project picker: a set of tabs. The choice changes the panel, the page colours and the glass shape. */
const picks = [...document.querySelectorAll('.pick')];
const list = document.getElementById('picks');
list.setAttribute('role', 'tablist');
list.setAttribute('aria-orientation', 'vertical');
for (const tab of picks) {
  const panel = document.getElementById(tab.dataset.pick);
  tab.id = `tab-${tab.dataset.pick}`;
  tab.setAttribute('role', 'tab');
  tab.setAttribute('aria-controls', panel.id);
  panel.setAttribute('role', 'tabpanel');
  panel.setAttribute('aria-labelledby', tab.id);
}
// The phone's address bar takes the page colour, once that has finished fading
const barColour = document.querySelector('meta[name="theme-color"]');
const paintBar = () => { barColour.content = getComputedStyle(document.documentElement).getPropertyValue('--bg'); };
document.documentElement.addEventListener('transitionend', (e) => { if (e.propertyName === '--bg') paintBar(); });
function choose(id, focus = false) {
  for (const tab of picks) {
    const on = tab.dataset.pick === id;
    tab.setAttribute('aria-selected', on);
    tab.tabIndex = on ? 0 : -1;
    document.getElementById(tab.dataset.pick).hidden = !on;
    if (on && focus) tab.focus();
  }
  document.documentElement.dataset.project = id;
  if (reduced.matches) paintBar();
  stage.dataset.pick = id;
  stage.dispatchEvent(new CustomEvent('pick', { detail: id }));
}
list.addEventListener('click', (e) => {
  const tab = e.target.closest('.pick');
  if (tab) choose(tab.dataset.pick);
});
list.addEventListener('keydown', (e) => {
  const open = picks.filter((tab) => !tab.hidden);
  const i = open.indexOf(document.activeElement);
  const to = { ArrowDown: i + 1, ArrowRight: i + 1, ArrowUp: i - 1, ArrowLeft: i - 1, Home: 0, End: open.length - 1 }[e.key];
  if (i < 0 || to === undefined) return;
  e.preventDefault();
  choose(open[(to + open.length) % open.length].dataset.pick, true);
});
const filters = document.getElementById('filters');
filters.addEventListener('click', (e) => {
  const button = e.target.closest('button');
  if (!button) return;
  for (const b of filters.children) b.setAttribute('aria-pressed', b === button);
  const kind = button.dataset.filter;
  for (const tab of picks) tab.hidden = kind !== 'all' && tab.dataset.category !== kind;
  const now = picks.find((tab) => tab.dataset.pick === stage.dataset.pick);
  if (now.hidden) choose(picks.find((tab) => !tab.hidden).dataset.pick);
});
// Links such as #p-talent open that project
const fromHash = () => {
  const tab = picks.find((t) => `#${t.dataset.pick}` === location.hash);
  if (!tab) return false;
  filters.querySelector('[data-filter="all"]').click();
  choose(tab.dataset.pick);
  document.getElementById('projects').scrollIntoView();
  return true;
};
if (!fromHash()) choose(picks[0].dataset.pick);
addEventListener('hashchange', fromHash);

/* Résumé: English or Chinese file */
const resume = document.getElementById('resume-download');
const resumes = {
  en: { href: 'Maximilliano%20Felix_CV.pdf', download: 'Maximilliano Felix_CV.pdf' },
  zh: { href: '%E5%82%85%E5%BF%A0%E6%98%8E_CV.pdf', download: '傅忠明_CV.pdf' },
};
document.getElementById('resume-lang-toggle').addEventListener('click', (e) => {
  const button = e.target.closest('button');
  if (!button) return;
  for (const b of button.parentElement.children) b.setAttribute('aria-pressed', b === button);
  const file = resumes[button.dataset.lang];
  resume.href = file.href;
  resume.setAttribute('download', file.download);
});

/* Netlify turns the empty captcha div into Google's widget. Before Google draws it, ask for the dark one,
   and for the small one where the normal 304px does not fit. */
function dressCaptcha() {
  const box = document.querySelector('.g-recaptcha');
  if (!box) return false;
  box.dataset.theme = 'dark';
  if (box.parentElement.clientWidth < 304) box.dataset.size = 'compact';
  return true;
}
const captchaWatch = new MutationObserver(() => { if (dressCaptcha()) captchaWatch.disconnect(); });
if (!dressCaptcha()) captchaWatch.observe(document.getElementById('main'), { childList: true, subtree: true });

/* The rest needs the whole page */
function whenRead() {
  captchaWatch.disconnect();
  document.getElementById('current-year').textContent = new Date().getFullYear();

  // Marks the section you are in
  const links = document.querySelectorAll('.nav a, #mobile-menu a');
  const seen = new IntersectionObserver((entries) => {
    for (const { isIntersecting, target } of entries) {
      if (!isIntersecting) continue;
      for (const a of links) {
        if (a.getAttribute('href') === `#${target.id}`) a.setAttribute('aria-current', 'true');
        else a.removeAttribute('aria-current');
      }
    }
  }, { rootMargin: '-40% 0px -55% 0px' });
  document.querySelectorAll('main > section[id]').forEach((s) => seen.observe(s));

  // Contact form, sent to Netlify Forms without leaving the page
  const form = document.getElementById('contact-form');
  const answer = document.getElementById('form-response');
  const button = document.getElementById('contact-submit');
  const label = document.getElementById('contact-submit-label');
  const idle = label.textContent;
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    answer.textContent = '';
    answer.classList.remove('is-error');
    // Netlify can answer "OK" to a message without a solved captcha and then drop it, so check here first
    if (form.querySelector('.g-recaptcha')) {
      let token;
      try { token = window.grecaptcha.getResponse(); } catch { /* the captcha did not load */ }
      if (!token) {
        answer.textContent = token === '' ? form.dataset.captcha : form.dataset.error;
        answer.classList.add('is-error');
        return;
      }
    }
    button.disabled = true;
    label.textContent = form.dataset.sending;
    fetch('/', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams(new FormData(form)).toString(),
    })
      .then((r) => {
        if (!r.ok) throw new Error('Submission failed');
        answer.textContent = form.dataset.success;
        form.reset();
      })
      .catch(() => {
        answer.textContent = form.dataset.error;
        answer.classList.add('is-error');
      })
      .finally(() => {
        button.disabled = false;
        label.textContent = idle;
        // reCAPTCHA answers work once, so ask for a new one
        try { window.grecaptcha?.reset?.(); } catch { /* not loaded */ }
      });
  });
}
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', whenRead);
else whenRead();

/* 3D scene: loaded after the text is on screen */
function still() {
  document.documentElement.classList.add('no-3d');
  const tall = matchMedia('(max-width: 1080px)').matches;
  stage.replaceChildren(Object.assign(new Image(), { src: `Images/hero-still-${tall ? 'tall' : 'wide'}.webp`, alt: '' }));
}
const load = () => {
  // Three.js is by far the largest part. Asking for it now saves waiting until scene.js has been read.
  document.head.append(Object.assign(document.createElement('link'), { rel: 'modulepreload', href: 'vendor/three.min.js' }));
  import('./scene.js')
    .then(({ startScene }) => startScene(stage, { reduced, onLost: still }))
    .catch((err) => {
      console.warn('3D scene unavailable, showing the still image.', err);
      still();
    });
};
if ('requestIdleCallback' in window) requestIdleCallback(load, { timeout: 1200 });
else setTimeout(load, 200);
