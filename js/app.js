/* ==========================================================================
   APP — builds the scenes from content.js and handles every interaction
   ========================================================================== */
(function () {
  'use strict';

  const C = window.NY_CONTENT;
  if (!C) {
    console.error('content.js did not load — window.NY_CONTENT is missing.');
    return;
  }

  const $ = (sel, root) => (root || document).querySelector(sel);
  const $$ = (sel, root) => Array.from((root || document).querySelectorAll(sel));
  const isReduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const pad = (n) => String(n).padStart(2, '0');
  const sky = window.NYSky || { celebrate: function () {}, stop: function () {} };

  const SCENES = [
    { key: 'cover', label: 'A letter for you' },
    { key: 'stars', label: 'Make a little light' },
    { key: 'memories', label: 'Little moments' },
    { key: 'video', label: 'In motion' },
    { key: 'finale', label: 'The last page' },
  ];
  const sceneEls = SCENES.map((s) => document.getElementById('scene-' + s.key));

  /* ---------- Text helpers ------------------------------------------------ */

  function esc(value) {
    return String(value == null ? '' : value).replace(/[&<>"']/g, function (ch) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch];
    });
  }
  function fmt(value) {
    return esc(value).replace(/\[([^\]]+)\]/g, '<span class="ph">[$1]</span>');
  }
  function strip(value) {
    return String(value == null ? '' : value).replace(/[\[\]]/g, '').replace(/\s+/g, ' ').trim();
  }
  function getPath(obj, path) {
    return path.split('.').reduce(function (acc, part) {
      return acc == null ? acc : acc[part];
    }, obj);
  }
  function setHTML(el, value) {
    if (el) el.innerHTML = fmt(value || '');
  }

  let liveTimer = null;
  function announce(message) {
    const live = $('#live');
    if (!live) return;
    window.clearTimeout(liveTimer);
    live.textContent = '';
    liveTimer = window.setTimeout(function () { live.textContent = message; }, 40);
  }

  function hydrateStatic() {
    $$('[data-bind]').forEach(function (el) {
      const value = getPath(C, el.dataset.bind);
      if (value !== undefined) el.innerHTML = fmt(value);
    });
    const seal = $('#sealMonogram');
    if (seal) seal.textContent = C.meta.sealMonogram || '';
    const year = $('#revealYear');
    if (year) year.textContent = C.meta.year || '';
    const hint = $('[data-bind="cover.hint"]');
    if (hint && !hint.dataset.original) hint.dataset.original = C.cover.hint || '';
  }

  /* ---------- Navigation -------------------------------------------------- */

  const backBtn = $('#backBtn');
  const progressNav = $('#progress');
  const progressSR = document.createElement('span');
  progressSR.className = 'sr-only';
  progressNav.appendChild(progressSR);

  SCENES.forEach(function (scene) {
    const step = document.createElement('span');
    step.className = 'progress__step';
    step.title = scene.label;
    progressNav.appendChild(step);
  });
  const progressSteps = $$('.progress__step', progressNav);

  let current = 0;
  let busy = false;

  function jumpToTop() {
    const root = document.documentElement;
    const previous = root.style.scrollBehavior;
    root.style.scrollBehavior = 'auto';
    window.scrollTo(0, 0);
    root.style.scrollBehavior = previous;
  }

  function focusScene(scene) {
    const target = scene.querySelector('h1, h2');
    if (!target) return;
    if (!target.hasAttribute('tabindex')) target.setAttribute('tabindex', '-1');
    try { target.focus({ preventScroll: true }); } catch (err) { target.focus(); }
  }

  function updateChrome() {
    const scene = SCENES[current];
    const stepNow = $('#stepCurrent');
    const stepAll = $('#stepTotal');
    if (stepNow) stepNow.textContent = pad(current + 1);
    if (stepAll) stepAll.textContent = pad(SCENES.length);

    if (backBtn) {
      backBtn.hidden = current === 0;
      backBtn.disabled = busy;
    }
    progressSteps.forEach(function (step, i) {
      step.classList.toggle('is-done', i < current);
      step.classList.toggle('is-current', i === current);
    });
    progressSR.textContent = 'Chapter ' + (current + 1) + ' of ' + SCENES.length + ': ' + scene.label;

    const baseTitle = C.meta.pageTitle || 'A Little New Year Letter';
    document.title = current === 0 ? baseTitle : scene.label + ' · ' + baseTitle;
    document.body.dataset.chapter = scene.key;
  }

  function onLeaveScene(key) {
    if (key === 'memories') closeMemory(true);
    if (key === 'video') resetVideoIfPlaying();
    if (key === 'finale') resetFinale();
  }

  function goTo(index) {
    if (busy || index < 0 || index >= SCENES.length || index === current) return;
    const oldIndex = current;
    const oldScene = sceneEls[oldIndex];
    const newScene = sceneEls[index];
    if (!oldScene || !newScene) return;

    onLeaveScene(SCENES[oldIndex].key);

    busy = true;
    updateChrome();
    oldScene.classList.remove('is-active');
    oldScene.classList.add('is-leaving');

    const swap = function () {
      oldScene.hidden = true;
      oldScene.classList.remove('is-leaving');
      newScene.hidden = false;
      newScene.classList.add('is-active');
      current = index;
      busy = false;
      jumpToTop();
      updateChrome();
      focusScene(newScene);
    };

    if (isReduced()) swap();
    else window.setTimeout(swap, 330);
  }

  if (backBtn) {
    backBtn.addEventListener('click', function () {
      if (current > 0) goTo(current - 1);
    });
  }

  /* ---------- 01 · Cover -------------------------------------------------- */

  const openLetterBtn = $('#openLetterBtn');
  const envelopeWrap = $('#envelopeWrap');
  const coverScene = sceneEls[0];
  const coverHint = $('#coverHint');
  let coverOpening = false;

  if (openLetterBtn) {
    openLetterBtn.addEventListener('click', function () {
      if (coverOpening || busy) return;
      coverOpening = true;
      openLetterBtn.disabled = true;
      envelopeWrap.classList.add('is-open');
      coverScene.classList.add('is-opening');
      const hintText = $('[data-bind="cover.hint"]');
      if (hintText) hintText.textContent = C.cover.openingHint || 'Opening…';
      announce('Opening your letter.');

      window.setTimeout(function () {
        coverOpening = false;
        openLetterBtn.disabled = false;
        envelopeWrap.classList.remove('is-open');
        coverScene.classList.remove('is-opening');
        if (hintText) setHTML(hintText, C.cover.hint || '');
        goTo(1);
      }, isReduced() ? 100 : 1250);
    });
  }

  /* ---------- 02 · Stars -------------------------------------------------- */

  const STAR_PATH = 'M32 2.5C33.8 20 44 30.2 61.5 32 44 33.8 33.8 44 32 61.5 30.2 44 20 33.8 2.5 32 20 30.2 30.2 20 32 2.5Z';
  const starItems = ((C.stars && C.stars.items) || []).slice(0, 3);
  const starField = $('#starField');
  const starLine = $('#starLine');
  const starRitual = $('#starRitual');
  const litStars = new Set();

  function buildStars() {
    if (!starField) return;
    $$('.star', starField).forEach(function (el) { el.remove(); });
    starItems.forEach(function (item, i) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'star star--' + (i + 1);
      btn.dataset.index = String(i);
      btn.setAttribute('aria-pressed', 'false');
      btn.setAttribute('aria-label', 'Star ' + (i + 1) + ' of ' + starItems.length + ' — light it to reveal a wish');
      btn.innerHTML =
        '<span class="star__aura" aria-hidden="true"></span>' +
        '<svg viewBox="0 0 64 64" aria-hidden="true"><path d="' + STAR_PATH + '"/></svg>' +
        '<span class="star__spark" aria-hidden="true"></span>';
      const spark = btn.querySelector('.star__spark');
      spark.style.setProperty('--dx', (22 + i * 8) + 'px');
      spark.style.setProperty('--dy', (-30 - i * 6) + 'px');
      btn.addEventListener('click', function () { lightStar(i, btn); });
      starField.appendChild(btn);
    });
  }

  function replayAnimation(el, className) {
    if (!el) return;
    el.classList.remove(className);
    void el.offsetWidth;
    el.classList.add(className);
  }

  function lightStar(index, btn) {
    if (litStars.has(index)) return;
    const item = starItems[index] || {};
    litStars.add(index);

    btn.classList.add('is-lit');
    btn.setAttribute('aria-pressed', 'true');
    btn.setAttribute('aria-label', 'Star ' + (index + 1) + ' lit');
    replayAnimation(btn, 'just-lit');
    window.setTimeout(function () { btn.classList.remove('just-lit'); }, 900);

    const counter = $('#starCount');
    if (counter) counter.textContent = String(litStars.size);
    if (starLine) {
      starLine.innerHTML = fmt(item.text || '');
      starLine.classList.remove('is-new');
      void starLine.offsetWidth;
      starLine.classList.add('is-new');
    }
    announce('Star ' + (index + 1) + ' lit. ' + strip(item.text));

    if (litStars.size === starItems.length) {
      if (starRitual) starRitual.classList.add('is-complete');
      const complete = $('#starComplete');
      if (complete) {
        complete.hidden = false;
        complete.style.animation = 'none';
        void complete.offsetWidth;
        complete.style.animation = '';
      }
      const cta = $('#starsContinue');
      if (cta) {
        cta.hidden = false;
        cta.style.animation = 'none';
        void cta.offsetWidth;
        cta.style.animation = '';
      }
      window.setTimeout(function () {
        announce('All ' + starItems.length + ' stars are lit. ' + strip(C.stars.completeLine));
      }, 900);
    }
  }

  const starsContinue = $('#starsContinue');
  if (starsContinue) starsContinue.addEventListener('click', function () { goTo(2); });

  /* ---------- 03 · Memories (polaroid wall + lightbox) -------------------- */

  const memoryItems = (C.memories && C.memories.items) || [];
  const memoryGrid = $('#memoryGrid');
  const memoriesContinue = $('#memoriesContinue');
  const lightbox = $('#memoryModal');
  const lightboxClose = $('#lightboxClose');
  const lightboxImg = $('#lightboxImg');
  const lightboxDate = $('#lightboxDate');
  const lightboxTitle = $('#lightboxTitle');
  const lightboxCaption = $('#lightboxCaption');
  const memoryPreload = [];
  let lightboxOpen = false;
  let lightboxSeq = 0;
  let lightboxReturnFocus = null;

  function buildMemories() {
    if (!memoryGrid) return;
    memoryGrid.innerHTML = '';
    memoryItems.forEach(function (item, i) {
      const card = document.createElement('button');
      card.type = 'button';
      card.className = 'mem-card' + (item.wide ? ' mem-card--wide' : '');
      card.setAttribute('aria-label', 'Look closer: ' + strip(item.title || 'memory ' + (i + 1)));
      card.innerHTML =
        '<span class="mem-card__tape" aria-hidden="true"></span>' +
        '<span class="mem-card__photo">' +
          '<img src="' + esc(item.image || '') + '" alt="' + esc(item.alt || '') + '" loading="lazy" decoding="async">' +
        '</span>' +
        '<span class="mem-card__caption">' +
          '<span class="mem-card__note">' + fmt(item.note || '') + '</span>' +
          '<span class="mem-card__heart" aria-hidden="true">♡</span>' +
        '</span>';
      const img = card.querySelector('img');
      const photo = card.querySelector('.mem-card__photo');
      if (img && photo) {
        img.addEventListener('error', function () { photo.classList.add('is-missing'); });
      }
      card.addEventListener('click', function () { openMemory(i, card); });
      memoryGrid.appendChild(card);
      if (i === 0) {
        // Phone-only filler so the first row of the two-column wall isn't half empty
        // (hidden at 721px+, where the wider grids fill naturally).
        const filler = document.createElement('div');
        filler.className = 'memory-wall__note';
        filler.setAttribute('aria-hidden', 'true');
        filler.innerHTML = '<span class="memory-wall__note-heart">♡</span><span>a few of my favourite days with you</span>';
        memoryGrid.appendChild(filler);
      }
      if (item.image) {
        const preload = new Image();
        preload.src = item.image;
        memoryPreload.push(preload);
      }
    });
    if (memoriesContinue) memoriesContinue.hidden = memoryItems.length === 0;
  }

  function openMemory(index, trigger) {
    const item = memoryItems[index];
    if (!item || !lightbox) return;
    lightboxReturnFocus = trigger || null;
    lightboxOpen = true;
    const card = $('.lightbox__card', lightbox);
    if (card) card.classList.toggle('is-wide', !!item.wide);
    if (lightboxImg) {
      lightboxImg.src = item.image || '';
      lightboxImg.alt = item.alt || '';
    }
    setHTML(lightboxDate, item.date || '');
    setHTML(lightboxTitle, item.title || '');
    setHTML(lightboxCaption, item.caption || '');
    lightbox.hidden = false;
    document.body.classList.add('is-lightbox-open');
    window.requestAnimationFrame(function () { lightbox.classList.add('is-open'); });
    if (lightboxClose) {
      try { lightboxClose.focus({ preventScroll: true }); } catch (err) { lightboxClose.focus(); }
    }
    announce(strip(item.title) + '. ' + strip(item.caption));
  }

  function closeMemory(immediate) {
    if (!lightbox || !lightboxOpen) return;
    lightboxOpen = false;
    lightbox.classList.remove('is-open');
    document.body.classList.remove('is-lightbox-open');
    const token = ++lightboxSeq;
    const finish = function () {
      if (token !== lightboxSeq || lightboxOpen) return;
      lightbox.hidden = true;
      if (lightboxImg) lightboxImg.removeAttribute('src');
      if (lightboxReturnFocus && !immediate) {
        try { lightboxReturnFocus.focus({ preventScroll: true }); } catch (err) {}
      }
      lightboxReturnFocus = null;
    };
    if (immediate || isReduced()) finish();
    else window.setTimeout(finish, 280);
  }

  if (memoryGrid) buildMemories();
  if (lightbox) {
    lightbox.addEventListener('click', function (event) {
      if (event.target === lightbox || event.target.hasAttribute('data-lightbox-close')) closeMemory(false);
    });
  }
  if (lightboxClose) lightboxClose.addEventListener('click', function () { closeMemory(false); });
  document.addEventListener('keydown', function (event) {
    if (!lightboxOpen) return;
    if (event.key === 'Escape') { closeMemory(false); return; }
    if (event.key === 'Tab' && lightboxClose) {
      event.preventDefault();
      lightboxClose.focus();
    }
  });
  if (memoriesContinue) memoriesContinue.addEventListener('click', function () { goTo(3); });

  /* ---------- 04 · Video -------------------------------------------------- */

  const V = C.video || {};
  const videoHasSrc = typeof V.src === 'string' && V.src.trim().length > 0;
  const PLACEHOLDER_MS = 2800;
  const videoEl = $('#memoryVideo');
  const filmFrame = $('#filmFrame');
  const videoPoster = $('#videoPoster');
  const videoPlay = $('#videoPlay');
  const videoReplay = $('#videoReplay');
  const videoDevNote = $('#videoDevNote');
  const videoNoteWrap = $('#videoNoteWrap');
  const videoContinue = $('#videoContinue');
  const videoLabel = $('#videoLabel');
  let videoPlaying = false;
  let videoFinished = false;
  let videoLoadFailed = false;
  let placeholderTimer = null;

  function initVideo() {
    if (videoPoster && V.poster) {
      videoPoster.src = V.poster;
      videoPoster.alt = videoHasSrc ? 'Poster frame for our clip' : 'Placeholder poster for our video';
      videoPoster.addEventListener('error', function () { videoPoster.style.opacity = '0'; });
    }
    if (filmFrame) {
      filmFrame.classList.toggle('is-placeholder', !videoHasSrc);
    }
    if (videoLabel) {
      videoLabel.innerHTML = fmt(videoHasSrc ? (V.label || '') : (V.placeholderBadge || V.label || ''));
    }
    setHTML($('#videoNote'), V.note || '');

    if (videoHasSrc && videoEl) {
      videoEl.src = V.src;
      if (V.poster) videoEl.setAttribute('poster', V.poster);
      videoEl.hidden = true;
      videoEl.addEventListener('ended', function () { finishVideo(false); });
      videoEl.addEventListener('error', function () {
        if (!videoEl.getAttribute('src')) return;
        videoLoadFailed = true;
        if (videoPlaying) finishVideo(true);
        else showVideoLoadError();
      });
    } else if (videoDevNote) {
      videoDevNote.hidden = false;
      videoDevNote.innerHTML = V.placeholderDevNote || '';
    }
  }

  function showVideoLoadError() {
    videoLoadFailed = true;
    if (videoDevNote) {
      videoDevNote.hidden = false;
      videoDevNote.innerHTML = V.errorNote || 'This clip could not load.';
    }
    if (videoEl) videoEl.hidden = true;
  }

  function resetVideoForPlay() {
    if (!filmFrame) return;
    filmFrame.classList.remove('is-playing', 'is-finished');
    void filmFrame.offsetWidth;
    filmFrame.classList.add('is-playing');
    if (videoPlay) videoPlay.disabled = true;
    if (videoReplay) videoReplay.hidden = true;
    if (videoNoteWrap) videoNoteWrap.hidden = true;
    if (videoContinue) videoContinue.hidden = true;
    if (videoDevNote) videoDevNote.hidden = true;
  }

  function playClip() {
    if (videoPlaying) return;
    videoPlaying = true;
    videoFinished = false;
    if (videoLoadFailed) {
      videoLoadFailed = false;
      if (videoEl && videoHasSrc) { try { videoEl.load(); } catch (err) {} }
    }
    resetVideoForPlay();

    if (videoHasSrc && videoEl) {
      videoEl.hidden = false;
      try { videoEl.currentTime = 0; } catch (err) {}
      const promise = videoEl.play();
      if (promise && typeof promise.catch === 'function') {
        promise.catch(function () {
          if (videoEl.error) { videoLoadFailed = true; finishVideo(true); }
          else { finishVideo(false); }
        });
      }
    } else {
      announce('Playing our clip.');
      placeholderTimer = window.setTimeout(function () {
        placeholderTimer = null;
        finishVideo(false);
      }, PLACEHOLDER_MS);
    }
  }

  function finishVideo(failed) {
    if (!videoPlaying && videoFinished) return;
    window.clearTimeout(placeholderTimer);
    placeholderTimer = null;
    videoPlaying = false;
    videoFinished = true;

    if (filmFrame) {
      filmFrame.classList.remove('is-playing');
      filmFrame.classList.add('is-finished');
    }
    if (videoEl && videoHasSrc) videoEl.pause();
    if (videoPlay) videoPlay.disabled = false;
    if (videoReplay) videoReplay.hidden = false;

    if (failed) {
      showVideoLoadError();
    } else if (videoDevNote) {
      if (videoHasSrc) {
        videoDevNote.hidden = true;
      } else {
        videoDevNote.hidden = false;
        videoDevNote.innerHTML = V.placeholderDevNote || '';
      }
    }
    if (videoNoteWrap) videoNoteWrap.hidden = false;
    if (videoContinue) {
      videoContinue.hidden = false;
      videoContinue.style.animation = 'none';
      void videoContinue.offsetWidth;
      videoContinue.style.animation = '';
    }
    if (videoNoteWrap) {
      videoNoteWrap.style.animation = 'none';
      void videoNoteWrap.offsetWidth;
      videoNoteWrap.style.animation = '';
    }
    announce((failed ? 'The clip could not load. ' : 'The clip has finished. ') + strip(V.note));
  }

  function resetVideoIfPlaying() {
    if (!videoPlaying) return;
    window.clearTimeout(placeholderTimer);
    placeholderTimer = null;
    videoPlaying = false;
    videoFinished = false;
    if (filmFrame) filmFrame.classList.remove('is-playing', 'is-finished');
    if (videoEl && videoHasSrc) {
      try { videoEl.pause(); videoEl.currentTime = 0; } catch (err) {}
      videoEl.hidden = true;
    }
    if (videoPlay) videoPlay.disabled = false;
    if (videoReplay) videoReplay.hidden = true;
    if (videoNoteWrap) videoNoteWrap.hidden = true;
    if (videoContinue) videoContinue.hidden = true;
    if (videoDevNote) {
      videoDevNote.hidden = !videoLoadFailed && videoHasSrc;
      if (videoLoadFailed) videoDevNote.innerHTML = V.errorNote || '';
    }
  }

  if (videoPlay) videoPlay.addEventListener('click', playClip);
  if (videoReplay) videoReplay.addEventListener('click', playClip);
  if (videoContinue) videoContinue.addEventListener('click', function () { goTo(4); });

  /* ---------- 05 · Letter & finale ---------------------------------------- */

  const reveal = $('#finaleReveal');
  const letterWrap = $('#letterWrap');
  const wishBtn = $('#wishBtn');
  const replayBtn = $('#replayBtn');
  let celebrated = false;

  function buildLetter() {
    const L = C.letter || {};
    setHTML($('#letterSalutation'), L.salutation || '');
    setHTML($('#letterClosing'), L.closing || '');
    setHTML($('#letterSignature'), L.signature || '');
    setHTML($('#letterPs'), L.ps || '');
    setHTML($('#revealWish'), (C.finale && C.finale.subtitle) || '');
    setHTML($('#revealSignature'), (C.finale && C.finale.signature) || '');
    const body = $('#letterBody');
    if (!body) return;
    body.innerHTML = '';
    (L.paragraphs || []).forEach(function (text) {
      const p = document.createElement('p');
      p.innerHTML = fmt(text || '');
      body.appendChild(p);
    });
  }

  function makeWish() {
    if (celebrated) return;
    celebrated = true;
    if (letterWrap) letterWrap.hidden = true;
    if (reveal) reveal.hidden = false;
    document.body.classList.add('is-celebrating');
    window.requestAnimationFrame(function () {
      if (reveal) reveal.classList.add('is-visible');
      sky.celebrate();
      const title = $('#revealTitle');
      if (title) {
        try { title.focus({ preventScroll: true }); } catch (err) { title.focus(); }
      }
    });
    announce('Happy New Year, ' + strip(C.finale.name) + '. ' + strip(C.finale.subtitle));
  }

  function resetFinale() {
    if (!celebrated) return;
    celebrated = false;
    sky.stop();
    document.body.classList.remove('is-celebrating');
    if (reveal) {
      reveal.classList.remove('is-visible');
      reveal.hidden = true;
    }
    if (letterWrap) letterWrap.hidden = false;
  }

  if (wishBtn) wishBtn.addEventListener('click', makeWish);
  if (replayBtn) {
    replayBtn.addEventListener('click', function () {
      document.body.classList.remove('is-celebrating');
      window.location.reload();
    });
  }

  /* ---------- Boot -------------------------------------------------------- */

  hydrateStatic();
  sceneEls.forEach(function (scene, i) {
    if (!scene) return;
    scene.hidden = i !== 0;
    scene.classList.toggle('is-active', i === 0);
  });

  buildStars();
  initVideo();
  buildLetter();
  updateChrome();

  // Handle edge cases in content.js gracefully.
  if (!starItems.length && starField) starField.hidden = true;
})();
