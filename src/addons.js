import manifest from './images.manifest.json';

const DISMISS_KEY = 'vsh_pwa_dismissed';
const DISMISS_MS = 7 * 24 * 60 * 60 * 1000;

export function initAddons({ CATS }) {
  applyImagesManifest(CATS);
  initPwaInstallBanner();
}

function applyImagesManifest(CATS) {
  // 1. Product photos -> populate item.imgs[0..2]
  if (manifest.products) {
    Object.entries(manifest.products).forEach(([catKey, itemsMap]) => {
      const cat = CATS[catKey];
      if (!cat) return;
      Object.entries(itemsMap).forEach(([numStr, views]) => {
        const idx = parseInt(numStr, 10) - 1;
        if (cat.items[idx] && Array.isArray(views)) {
          cat.items[idx].imgs = views;
        }
      });
    });
  }

  // 2. Category covers on module cards
  if (manifest.covers) {
    document.querySelectorAll('#modstage .card').forEach(card => {
      const href = card.getAttribute('href') || '';
      const m = href.match(/^#\/c\/([a-z]+)$/);
      if (m && manifest.covers[m[1]]) {
        const img = document.createElement('img');
        img.src = manifest.covers[m[1]];
        img.alt = card.querySelector('b')?.textContent || '';
        img.loading = 'lazy';
        const ph = card.querySelector('.ph');
        if (ph) ph.style.display = 'none';
        card.prepend(img);
      }
    });
  }

  // 3. Customer story photos on module cards
  if (manifest.people?.stories) {
    document.querySelectorAll('#modstage .card').forEach(card => {
      const href = card.getAttribute('href') || '';
      const m = href.match(/^#\/story\/(\d+)$/);
      if (m) {
        const src = manifest.people.stories[String(+m[1] + 1)];
        const av = card.querySelector('.av');
        if (src && av) {
          av.innerHTML = `<img src="${src}" alt="" loading="lazy">`;
        }
      }
    });
  }

  // 4. Route-based cover banners & people avatars inside #page
  const applyPagePhotos = () => {
    const pg = document.getElementById('pg');
    if (!pg) return;
    const cm = location.hash.match(/^#\/c\/([a-z]+)$/);
    if (cm && manifest.covers?.[cm[1]]) {
      const ban = pg.querySelector('.ban.big');
      if (ban && !ban.querySelector('.ban-img')) {
        const img = document.createElement('img');
        img.className = 'ban-img';
        img.src = manifest.covers[cm[1]];
        img.alt = '';
        img.loading = 'lazy';
        const svg = ban.querySelector('svg');
        if (svg) svg.style.display = 'none';
        ban.prepend(img);
      }
    }
    const pm = location.hash.match(/^#\/(leader|story)\/(\d+)$/);
    if (pm) {
      const ava = pg.querySelector('.ava');
      const src =
        pm[1] === 'leader'
          ? manifest.people?.owner
          : manifest.people?.stories?.[String(+pm[2] + 1)];
      if (ava && src) {
        ava.innerHTML = `<img src="${src}" alt="" loading="lazy">`;
      }
    }
  };

  addEventListener('hashchange', applyPagePhotos);
  applyPagePhotos();
}

function initPwaInstallBanner() {
  const isStandalone =
    window.matchMedia('(display-mode: standalone)').matches ||
    window.navigator.standalone === true;
  if (isStandalone) return;

  try {
    const dismissedAt = Number(localStorage.getItem(DISMISS_KEY) || 0);
    if (dismissedAt && Date.now() - dismissedAt < DISMISS_MS) return;
  } catch {}

  const isIos =
    /iPad|iPhone|iPod/.test(navigator.userAgent) && !window.MSStream;
  const isSafari =
    /^((?!chrome|android).)*safari/i.test(navigator.userAgent);

  let deferredPrompt = null;
  let introReady = false;
  let shown = false;

  setTimeout(() => {
    introReady = true;
    maybeShow();
  }, 2700);

  const banner = document.createElement('div');
  banner.className = 'pwa-banner glass';
  banner.setAttribute('role', 'region');
  banner.setAttribute('aria-label', 'Install app');
  document.body.append(banner);

  const dismiss = () => {
    banner.classList.remove('open');
    try {
      localStorage.setItem(DISMISS_KEY, String(Date.now()));
    } catch {}
  };

  function renderPrompt() {
    banner.innerHTML =
      '<span>Install Victory Sports Hub</span>' +
      '<div class="pwa-acts">' +
      '<button type="button" class="btn solid" id="pwa-install">Install</button>' +
      '<button type="button" class="btn skip" id="pwa-dismiss">Not now</button>' +
      '</div>';
    banner.querySelector('#pwa-install').addEventListener('click', async () => {
      if (!deferredPrompt) return;
      deferredPrompt.prompt();
      await deferredPrompt.userChoice;
      deferredPrompt = null;
      banner.classList.remove('open');
    });
    banner.querySelector('#pwa-dismiss').addEventListener('click', dismiss);
  }

  function renderIosHint() {
    banner.innerHTML =
      '<span>Tap Share, then Add to Home Screen</span>' +
      '<div class="pwa-acts">' +
      '<button type="button" class="btn skip" id="pwa-dismiss">Not now</button>' +
      '</div>';
    banner.querySelector('#pwa-dismiss').addEventListener('click', dismiss);
  }

  function pastHero() {
    const mods = document.getElementById('mods');
    if (!mods) return false;
    return window.scrollY > mods.offsetTop - window.innerHeight * 0.35;
  }

  function maybeShow() {
    if (shown || !introReady || !pastHero()) return;
    if (deferredPrompt) {
      shown = true;
      renderPrompt();
      banner.classList.add('open');
    } else if (isIos && isSafari) {
      shown = true;
      renderIosHint();
      banner.classList.add('open');
    }
  }

  window.addEventListener('beforeinstallprompt', e => {
    e.preventDefault();
    deferredPrompt = e;
    maybeShow();
  });

  window.addEventListener('scroll', maybeShow, { passive: true });
}
