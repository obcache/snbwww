
(() => {
  const header = document.querySelector('.site-header');
  const menuBtn = document.querySelector('.menu-button');
  const nav = document.querySelector('.main-nav');
  const onScroll = () => header?.classList.toggle('is-scrolled', window.scrollY > 30);
  onScroll(); window.addEventListener('scroll', onScroll, {passive:true});
  menuBtn?.addEventListener('click', () => {
    const open = nav.classList.toggle('is-open');
    menuBtn.setAttribute('aria-expanded', String(open));
  });
  nav?.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
    nav.classList.remove('is-open'); menuBtn?.setAttribute('aria-expanded','false');
  }));

  const projectNav = document.querySelector('.nav-projects');
  const projectLink = projectNav?.querySelector('.nav-projects-link');
  const setProjectMenuState = (open) => {
    projectNav?.classList.toggle('is-open', open);
    projectLink?.setAttribute('aria-expanded', String(open));
  };
  projectNav?.addEventListener('mouseenter', () => setProjectMenuState(true));
  projectNav?.addEventListener('mouseleave', () => setProjectMenuState(false));
  projectNav?.addEventListener('focusin', () => setProjectMenuState(true));
  projectNav?.addEventListener('focusout', e => {
    if (!projectNav.contains(e.relatedTarget)) setProjectMenuState(false);
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && projectNav?.classList.contains('is-open')) {
      setProjectMenuState(false);
      projectLink?.focus();
    }
  });

  const reveals = document.querySelectorAll('.reveal');
  const observer = new IntersectionObserver(entries => entries.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('is-visible'); observer.unobserve(e.target); }
  }), { threshold:.12 });
  reveals.forEach(el => observer.observe(el));

  const slides = [...document.querySelectorAll('.hero-slide')];
  const dots = [...document.querySelectorAll('.slide-dot')];
  let current = 0, timer;
  const activate = (index) => {
    if (!slides.length) return;
    current = (index + slides.length) % slides.length;
    slides.forEach((s,i) => { const active = i===current; s.classList.toggle('is-active', active); s.setAttribute('aria-hidden', String(!active)); });
    dots.forEach((d,i) => { d.classList.toggle('is-active', i===current); d.setAttribute('aria-current', i===current ? 'true':'false'); });
  };
  const advance = () => activate(current+1);
  const start = () => { if (slides.length > 1 && !matchMedia('(prefers-reduced-motion: reduce)').matches) timer = setInterval(advance, 9500); };
  const reset = () => { clearInterval(timer); start(); };
  dots.forEach((d,i) => d.addEventListener('click', () => { activate(i); reset(); }));
  document.addEventListener('keydown', e => {
    if (!slides.length) return;
    if (e.key === 'ArrowRight') { advance(); reset(); }
    if (e.key === 'ArrowLeft') { activate(current-1); reset(); }
  });
  activate(0); start();

  const audio = document.querySelector('#background-audio');
  const toggle = document.querySelector('.audio-toggle');
  const range = document.querySelector('#volume-range');
  const prompt = document.querySelector('.sound-prompt');
  const enableSound = document.querySelector('.sound-enable');
  const laterSound = document.querySelector('.sound-later');
  const neverSound = document.querySelector('.sound-never');
  const iconOn = document.querySelector('.icon-sound');
  const iconOff = document.querySelector('.icon-muted');
  const preferenceKey = 'snbAudioPreference';
  const volumeKey = 'snbAudioVolume';
  const sessionDismissKey = 'snbAudioPromptDismissed';
  const readStore = (store, key) => { try { return store.getItem(key); } catch { return null; } };
  const writeStore = (store, key, value) => { try { store.setItem(key, value); } catch {} };
  const storedVolume = readStore(localStorage, volumeKey);
  let preferredVolume = storedVolume === null ? .42 : Math.max(0, Math.min(1, Number(storedVolume)));
  if (!Number.isFinite(preferredVolume)) preferredVolume = .42;
  let promptTimer;

  const hidePrompt = () => {
    if (!prompt) return;
    prompt.classList.remove('is-visible');
    document.body.classList.remove('sound-prompt-open');
    clearTimeout(promptTimer);
    window.setTimeout(() => { if (!prompt.classList.contains('is-visible')) prompt.hidden = true; }, 280);
  };
  const showPrompt = () => {
    if (!prompt || readStore(sessionStorage, sessionDismissKey) === '1' || readStore(localStorage, preferenceKey) === 'never') return;
    prompt.hidden = false;
    document.body.classList.add('sound-prompt-open');
    requestAnimationFrame(() => prompt.classList.add('is-visible'));
    clearTimeout(promptTimer);
    promptTimer = window.setTimeout(() => {
      writeStore(sessionStorage, sessionDismissKey, '1');
      hidePrompt();
    }, 16000);
  };
  const renderAudio = () => {
    if (!audio || !toggle) return;
    const silent = audio.muted || audio.paused || audio.volume === 0;
    iconOn?.toggleAttribute('hidden', silent);
    iconOff?.toggleAttribute('hidden', !silent);
    toggle.setAttribute('aria-label', silent ? 'Play background music' : 'Mute background music');
    toggle.setAttribute('aria-pressed', String(!silent));
  };
  const tryPlay = async ({remember=true, showIfBlocked=true} = {}) => {
    if (!audio) return false;
    audio.volume = preferredVolume || .42;
    audio.muted = false;
    try {
      await audio.play();
      if (remember) writeStore(localStorage, preferenceKey, 'enabled');
      hidePrompt();
      renderAudio();
      return true;
    } catch {
      if (showIfBlocked) showPrompt();
      renderAudio();
      return false;
    }
  };

  if (audio) {
    audio.volume = preferredVolume;
    if (range) range.value = String(preferredVolume);
    const preference = readStore(localStorage, preferenceKey);
    if (preference === 'muted' || preference === 'never') {
      audio.muted = true;
      audio.pause();
      renderAudio();
    } else {
      tryPlay({remember: preference === 'enabled', showIfBlocked: true});
    }

    enableSound?.addEventListener('click', async () => {
      writeStore(sessionStorage, sessionDismissKey, '0');
      await tryPlay({remember:true, showIfBlocked:true});
    });
    laterSound?.addEventListener('click', () => {
      writeStore(sessionStorage, sessionDismissKey, '1');
      audio.pause();
      audio.muted = true;
      hidePrompt();
      renderAudio();
    });
    neverSound?.addEventListener('click', () => {
      writeStore(localStorage, preferenceKey, 'never');
      audio.pause();
      audio.muted = true;
      hidePrompt();
      renderAudio();
    });
    toggle?.addEventListener('click', async () => {
      if (audio.paused || audio.muted || audio.volume === 0) {
        if (preferredVolume === 0) {
          preferredVolume = .42;
          audio.volume = preferredVolume;
          if (range) range.value = String(preferredVolume);
        }
        await tryPlay({remember:true, showIfBlocked:true});
      } else {
        audio.muted = true;
        writeStore(localStorage, preferenceKey, 'muted');
        hidePrompt();
        renderAudio();
      }
    });
    range?.addEventListener('input', () => {
      preferredVolume = Number(range.value);
      audio.volume = preferredVolume;
      audio.muted = preferredVolume === 0;
      writeStore(localStorage, volumeKey, String(preferredVolume));
      if (preferredVolume > 0) {
        writeStore(localStorage, preferenceKey, 'enabled');
        if (audio.paused) tryPlay({remember:true, showIfBlocked:true});
      } else {
        writeStore(localStorage, preferenceKey, 'muted');
      }
      renderAudio();
    });
    audio.addEventListener('play', renderAudio);
    audio.addEventListener('pause', renderAudio);
    audio.addEventListener('volumechange', renderAudio);
  }

  const form = document.querySelector('[data-mailto-form]');
  form?.addEventListener('submit', e => {
    e.preventDefault();
    const data = new FormData(form);
    const subject = encodeURIComponent(`[${data.get('topic')}] ${data.get('name')} — sorryneedboost.com`);
    const body = encodeURIComponent(`Name: ${data.get('name')}\nEmail: ${data.get('email')}\n\n${data.get('message')}`);
    window.location.href = `mailto:hello@sorryneedboost.com?subject=${subject}&body=${body}`;
  });
})();
