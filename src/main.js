import { REVIEWS_DATA } from './reviews-data.js';
import { initLanguageSwitcher, getLangStrings, translateServiceName } from './i18n.js';

let gsap = null;
let ScrollTrigger = null;

async function loadGSAP() {
  try {
    const [gsapMod, stMod] = await Promise.all([
      import('https://cdn.jsdelivr.net/npm/gsap@3.15.1/index.js'),
      import('https://cdn.jsdelivr.net/npm/gsap@3.15.1/ScrollTrigger.js')
    ]);
    gsap = gsapMod.default || gsapMod.gsap || gsapMod;
    ScrollTrigger = stMod.ScrollTrigger || stMod.default;
    if (gsap && ScrollTrigger && typeof gsap.registerPlugin === 'function') {
      gsap.registerPlugin(ScrollTrigger);
    }
  } catch {
    gsap = null;
    ScrollTrigger = null;
  }
}

/**
 * ============================================================================
 * CONFIGURACIÓN PRINCIPAL - FALDEOS LA LAJUELA
 * Cambia el número de WhatsApp en la constante WHATSAPP_NUMBER (solo dígitos,
 * incluyendo código de país 569...). Se actualizará en toda la página.
 * ============================================================================
 */
const WHATSAPP_NUMBER = '56988077451';
const WHATSAPP_SECONDARY_NUMBER = '56991938181';
const CONTACT_EMAIL = 'miguel.nautika@gmail.com';

const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function formatDateCL(isoDate) {
  if (!isoDate) return '';
  const parts = isoDate.split('-');
  if (parts.length !== 3) return isoDate;
  return `${parts[2]}-${parts[1]}-${parts[0]}`;
}

function addDaysISO(isoDate, days) {
  const [y, m, d] = isoDate.split('-').map(Number);
  if (!y || !m || !d) return '';
  const dt = new Date(y, m - 1, d);
  dt.setDate(dt.getDate() + Number(days));
  const yy = dt.getFullYear();
  const mm = String(dt.getMonth() + 1).padStart(2, '0');
  const dd = String(dt.getDate()).padStart(2, '0');
  return `${yy}-${mm}-${dd}`;
}

function calcNights(llegada, salida) {
  if (!llegada || !salida) return 0;
  const d1 = new Date(`${llegada}T00:00:00`);
  const d2 = new Date(`${salida}T00:00:00`);
  const diff = Math.round((d2 - d1) / (1000 * 60 * 60 * 24));
  return diff > 0 ? diff : 0;
}

function buildWhatsAppUrl(text, number = WHATSAPP_NUMBER) {
  const cleanNumber = String(number).replace(/\D/g, '');
  return `https://wa.me/${cleanNumber}?text=${encodeURIComponent(text)}`;
}

function buildMailtoUrl(subject, body = '') {
  const params = new URLSearchParams({ subject });
  if (body) {
    params.set('body', body);
  }
  return `mailto:${CONTACT_EMAIL}?${params.toString().replace(/\+/g, '%20')}`;
}

/* --------------------------------------------------------------------------
   1. ENLACES DIRECTOS DE WHATSAPP, CORREO Y AÑO ACTUAL
   -------------------------------------------------------------------------- */
function initDirectWhatsAppLinks() {
  const syncContactLinks = () => {
    const s = getLangStrings();
    const primaryUrl = buildWhatsAppUrl(s.defaultMsg, WHATSAPP_NUMBER);
    const secondaryUrl = buildWhatsAppUrl(s.defaultMsg, WHATSAPP_SECONDARY_NUMBER);

    document.querySelectorAll('[data-whatsapp]').forEach((link) => {
      link.setAttribute('href', primaryUrl);
    });

    document.querySelectorAll('[data-whatsapp-secondary]').forEach((link) => {
      link.setAttribute('href', secondaryUrl);
    });
  };

  syncContactLinks();
  window.addEventListener('faldeos:langchange', syncContactLinks);

  document.querySelectorAll('[data-email-trigger]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const s = getLangStrings();
      window.location.href = buildMailtoUrl(s.emailSubjectInquiry, s.defaultMsg);
    });
  });

  const yearEl = document.getElementById('year');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
}

/* --------------------------------------------------------------------------
   2. HEADER STICKY Y MENÚ MÓVIL
   -------------------------------------------------------------------------- */
function initNavigation() {
  const header = document.querySelector('[data-header]');
  const toggleBtn = document.querySelector('.nav-toggle');
  const menu = document.getElementById('menu');

  if (header) {
    const onScroll = () => {
      header.classList.toggle('is-scrolled', window.scrollY > 20);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  // Evita que #inicio quede recortado bajo el header sticky al hacer clic o recargar
  if (window.location.hash === '#inicio') {
    history.replaceState(null, '', window.location.pathname + window.location.search);
    window.scrollTo(0, 0);
  }

  document.querySelectorAll('a[href="#inicio"]').forEach((anchor) => {
    anchor.addEventListener('click', (e) => {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
      if (window.location.hash) {
        history.replaceState(null, '', window.location.pathname + window.location.search);
      }
    });
  });

  if (!toggleBtn || !menu) return;

  const closeMenu = () => {
    menu.classList.remove('is-open');
    if (header) header.classList.remove('nav-open');
    toggleBtn.setAttribute('aria-expanded', 'false');
  };

  toggleBtn.addEventListener('click', () => {
    const isOpen = menu.classList.toggle('is-open');
    if (header) header.classList.toggle('nav-open', isOpen);
    toggleBtn.setAttribute('aria-expanded', String(isOpen));

    if (isOpen && gsap && !prefersReducedMotion) {
      const links = menu.querySelectorAll('a');
      gsap.fromTo(
        links,
        { opacity: 0, y: -8 },
        { opacity: 1, y: 0, duration: 0.28, stagger: 0.035, ease: 'power2.out', overwrite: true }
      );
    }
  });

  menu.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', closeMenu);
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && menu.classList.contains('is-open')) {
      closeMenu();
      toggleBtn.focus();
    }
  });
}

/* --------------------------------------------------------------------------
   3. GALERÍA INTERACTIVA (FILTRO CON GSAP + LIGHTBOX)
   -------------------------------------------------------------------------- */
function initGallery() {
  const filterBtns = document.querySelectorAll('[data-gallery-filter]');
  const groups = document.querySelectorAll('[data-gallery-group]');
  const loopVideos = document.querySelectorAll('.gallery-loop-video');

  const isVideoVisible = (video) => {
    const group = video.closest('[data-gallery-group]');
    return !group || !group.hidden;
  };

  loopVideos.forEach((video) => {
    video.muted = true;
    video.defaultMuted = true;
    video.loop = true;
    video.playsInline = true;
  });

  const videoObserver =
    loopVideos.length && 'IntersectionObserver' in window
      ? new IntersectionObserver(
          (entries) => {
            entries.forEach((entry) => {
              const video = entry.target;
              if (entry.isIntersecting && isVideoVisible(video)) {
                video.play().catch(() => {});
              } else {
                video.pause();
              }
            });
          },
          { rootMargin: '200px 0px', threshold: 0.05 }
        )
      : null;

  const syncVisibleVideos = () => {
    loopVideos.forEach((video) => {
      if (!isVideoVisible(video)) {
        video.pause();
        return;
      }
      const rect = video.getBoundingClientRect();
      const inView = rect.bottom >= -200 && rect.top <= window.innerHeight + 200;
      if (inView) {
        video.play().catch(() => {});
      } else {
        video.pause();
      }
    });
  };

  if (videoObserver) {
    loopVideos.forEach((video) => videoObserver.observe(video));
  }

  let videoScrollTick = false;
  window.addEventListener(
    'scroll',
    () => {
      if (videoScrollTick) return;
      videoScrollTick = true;
      requestAnimationFrame(() => {
        videoScrollTick = false;
        syncVisibleVideos();
      });
    },
    { passive: true }
  );
  syncVisibleVideos();

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = btn.getAttribute('data-gallery-filter');

      filterBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-pressed', String(active));
      });

      groups.forEach((group) => {
        const groupName = group.getAttribute('data-gallery-group');
        const show = target === 'all' || target === groupName;
        group.hidden = !show;

        if (show) {
          group.style.opacity = '1';
          if (gsap && !prefersReducedMotion) {
            const items = group.querySelectorAll('figure, .gallery-card, .gallery-item, .photo-tile, .video-frame-card');
            gsap.fromTo(
              items,
              { opacity: 0, y: 18, scale: 0.97 },
              {
                opacity: 1,
                y: 0,
                scale: 1,
                duration: 0.42,
                stagger: 0.06,
                ease: 'power3.out',
                clearProps: 'transform'
              }
            );
          }
        }
      });

      syncVisibleVideos();
    });
  });

  // Slideshow automático cada 2 segundos (pausado cuando está fuera de pantalla)
  const slideTimers = new Map();
  const slideObserver =
    'IntersectionObserver' in window
      ? new IntersectionObserver(
          (entries) => {
            entries.forEach((entry) => {
              const box = entry.target;
              const ctrl = slideTimers.get(box);
              if (!ctrl) return;
              if (entry.isIntersecting) ctrl.start();
              else ctrl.stop();
            });
          },
          { rootMargin: '120px 0px' }
        )
      : null;

  document.querySelectorAll('[data-slideshow]').forEach((box) => {
    const imgs = box.querySelectorAll('img');
    const dots = box.querySelectorAll('.slideshow-dot');
    if (imgs.length < 2) return;

    const intervalMs = Number(box.getAttribute('data-slideshow')) || 2000;
    let idx = 0;
    let timer = null;

    const showSlide = (nextIdx) => {
      idx = (nextIdx + imgs.length) % imgs.length;
      imgs.forEach((img, i) => img.classList.toggle('is-active', i === idx));
      dots.forEach((dot, i) => dot.classList.toggle('is-active', i === idx));
    };

    const start = () => {
      if (timer) return;
      timer = setInterval(() => showSlide(idx + 1), intervalMs);
    };

    const stop = () => {
      if (!timer) return;
      clearInterval(timer);
      timer = null;
    };

    slideTimers.set(box, { start, stop });
    box.addEventListener('mouseenter', stop);
    box.addEventListener('mouseleave', start);

    if (slideObserver) {
      slideObserver.observe(box);
    } else {
      start();
    }
  });

  // Lightbox (soporta 1 foto, galería multi-foto o videos en bucle)
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxVideo = document.getElementById('lightbox-video');
  const lightboxCaption = document.getElementById('lightbox-caption');
  const lightboxClose = document.getElementById('lightbox-close');
  const lightboxPrev = document.getElementById('lightbox-prev');
  const lightboxNext = document.getElementById('lightbox-next');
  const lightboxDots = document.getElementById('lightbox-dots');

  if (!lightbox || !lightboxImg) return;

  let currentSlides = [];
  let currentIndex = 0;

  const stopLightboxVideo = () => {
    if (!lightboxVideo) return;
    lightboxVideo.pause();
    lightboxVideo.removeAttribute('src');
    lightboxVideo.load();
    lightboxVideo.hidden = true;
  };

  const renderLightboxSlide = (index) => {
    if (!currentSlides.length) return;
    currentIndex = (index + currentSlides.length) % currentSlides.length;
    const slide = currentSlides[currentIndex];

    if (slide.type === 'video' && lightboxVideo) {
      lightboxImg.hidden = true;
      lightboxVideo.hidden = false;
      lightboxVideo.poster = slide.poster || '';
      lightboxVideo.src = slide.src;
      lightboxVideo.muted = true;
      lightboxVideo.defaultMuted = true;
      lightboxVideo.loop = true;
      lightboxVideo.playsInline = true;
      lightboxVideo.play().catch(() => {});
      if (lightboxCaption) {
        lightboxCaption.textContent = slide.caption || '';
        lightboxCaption.hidden = !slide.caption;
      }
    } else {
      stopLightboxVideo();
      lightboxImg.hidden = false;
      lightboxImg.src = slide.src;
      lightboxImg.alt = slide.alt || 'Fotografía de Cabañas Boutique Faldeos La Lajuela';
      if (lightboxCaption) {
        const capText = slide.caption || slide.alt || '';
        lightboxCaption.textContent = capText;
        lightboxCaption.hidden = !capText;
      }

      if (gsap && !prefersReducedMotion) {
        gsap.fromTo(
          lightboxImg,
          { opacity: 0.4, scale: 0.96 },
          { opacity: 1, scale: 1, duration: 0.28, ease: 'power3.out' }
        );
      }
    }

    if (lightboxDots) {
      lightboxDots.querySelectorAll('button').forEach((d, i) => {
        d.classList.toggle('is-active', i === currentIndex);
      });
    }
  };

  const openLightboxGallery = (slides, startIndex = 0) => {
    currentSlides = slides;
    if (slides.some((s) => s.type === 'video')) {
      loopVideos.forEach((v) => v.pause());
    }
    const isMulti = slides.length > 1;
    if (lightboxPrev) lightboxPrev.hidden = !isMulti;
    if (lightboxNext) lightboxNext.hidden = !isMulti;
    if (lightboxDots) {
      lightboxDots.hidden = !isMulti;
      lightboxDots.innerHTML = isMulti
        ? slides
            .map(
              (s, i) =>
                `<button type="button" class="lightbox-dot" aria-label="${
                  s.caption ? `Ver elemento ${i + 1}: ${s.caption}` : `Ver elemento ${i + 1}`
                }"></button>`
            )
            .join('')
        : '';
      lightboxDots.querySelectorAll('button').forEach((dot, i) => {
        dot.addEventListener('click', () => renderLightboxSlide(i));
      });
    }

    lightbox.hidden = false;
    document.body.style.overflow = 'hidden';
    renderLightboxSlide(startIndex);
    if (lightboxClose) lightboxClose.focus();
  };

  const closeLightbox = () => {
    stopLightboxVideo();
    lightboxImg.hidden = false;
    lightbox.hidden = true;
    document.body.style.overflow = '';
    syncVisibleVideos();
  };

  document.querySelectorAll('[data-lightbox-gallery]').forEach((item) => {
    const trigger = () => {
      const srcs = (item.getAttribute('data-lightbox-gallery') || '').split('|').filter(Boolean);
      const caps = (item.getAttribute('data-lightbox-captions') || '').split('|');
      const slides = srcs.map((src, i) => ({
        src,
        alt: caps[i] || 'Fotografía de cabaña',
        caption: caps[i] || ''
      }));
      if (slides.length) openLightboxGallery(slides, 0);
    };

    item.addEventListener('click', trigger);
    item.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        trigger();
      }
    });
  });

  document.querySelectorAll('[data-lightbox-src]').forEach((item) => {
    const trigger = () => {
      const src = item.getAttribute('data-lightbox-src');
      const img = item.querySelector('img');
      const cap = item.querySelector('figcaption');
      openLightboxGallery(
        [
          {
            src,
            alt: img ? img.alt : '',
            caption: cap ? cap.textContent.replace(/\s+/g, ' ').trim() : ''
          }
        ],
        0
      );
    };

    item.addEventListener('click', trigger);
    item.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        trigger();
      }
    });
  });

  const videoCards = Array.from(document.querySelectorAll('.video-frame-card[data-video-index]'));
  if (videoCards.length) {
    const videoSlides = videoCards
      .map((card) => {
        const v = card.querySelector('video');
        return v
          ? {
              type: 'video',
              src: v.currentSrc || v.getAttribute('src') || '',
              poster: v.getAttribute('poster') || '',
              caption: ''
            }
          : null;
      })
      .filter(Boolean);

    videoCards.forEach((card, i) => {
      const trigger = () => {
        if (videoSlides.length) {
          openLightboxGallery(videoSlides, Number(card.getAttribute('data-video-index')) || i);
        }
      };
      card.addEventListener('click', trigger);
      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          trigger();
        }
      });
    });
  }

  if (lightboxPrev) {
    lightboxPrev.addEventListener('click', () => renderLightboxSlide(currentIndex - 1));
  }
  if (lightboxNext) {
    lightboxNext.addEventListener('click', () => renderLightboxSlide(currentIndex + 1));
  }
  if (lightbox) {
    let touchStartX = null;
    let touchStartY = null;
    lightbox.addEventListener(
      'touchstart',
      (e) => {
        if (e.touches.length !== 1 || lightbox.hidden) {
          touchStartX = null;
          touchStartY = null;
          return;
        }
        touchStartX = e.touches[0].clientX;
        touchStartY = e.touches[0].clientY;
      },
      { passive: true },
    );
    lightbox.addEventListener(
      'touchend',
      (e) => {
        if (touchStartX === null || touchStartY === null || !e.changedTouches.length || lightbox.hidden) return;
        const dx = e.changedTouches[0].clientX - touchStartX;
        const dy = e.changedTouches[0].clientY - touchStartY;
        touchStartX = null;
        touchStartY = null;
        if (Math.abs(dx) >= 44 && Math.abs(dx) > Math.abs(dy) * 1.3 && currentSlides.length > 1) {
          renderLightboxSlide(dx < 0 ? currentIndex + 1 : currentIndex - 1);
        }
      },
      { passive: true },
    );
  }
  if (lightboxClose) {
    lightboxClose.addEventListener('click', closeLightbox);
  }

  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox || e.target.classList.contains('lightbox-stage')) closeLightbox();
  });

  document.addEventListener('keydown', (e) => {
    if (lightbox.hidden) return;
    if (e.key === 'Escape') closeLightbox();
    if (currentSlides.length > 1) {
      if (e.key === 'ArrowLeft') renderLightboxSlide(currentIndex - 1);
      if (e.key === 'ArrowRight') renderLightboxSlide(currentIndex + 1);
    }
  });
}

/* --------------------------------------------------------------------------
   4. SISTEMA DE RESERVAS (BARRA HERO + SERVICIOS + FORMULARIO CONTACTO)
   -------------------------------------------------------------------------- */
function initBookingSystem() {
  const formHero = document.getElementById('form-hero');
  const heroLlegada = document.getElementById('hero-llegada');
  const heroNoches = document.getElementById('hero-noches');
  const heroPersonas = document.getElementById('hero-personas');
  const heroStatus = document.getElementById('hero-bar-status');

  const formContacto = document.getElementById('form-contacto');
  const inputNombre = document.getElementById('nombre');
  const inputPersonas = document.getElementById('personas');
  const inputLlegada = document.getElementById('llegada');
  const inputSalida = document.getElementById('salida');
  const inputMensaje = document.getElementById('mensaje');
  const staySummary = document.getElementById('stay-summary');
  const waPreview = document.getElementById('wa-preview-text');
  const formStatus = formContacto ? formContacto.querySelector('.form-status') : null;

  const chipBtns = document.querySelectorAll('.chip-btn[data-service]');
  const serviceToggleBtns = document.querySelectorAll('[data-add-service]');
  const selectedServices = new Set();

  const todayISO = new Date().toISOString().split('T')[0];
  if (heroLlegada) heroLlegada.min = todayISO;
  if (inputLlegada) inputLlegada.min = todayISO;
  if (inputSalida) inputSalida.min = todayISO;

  function syncServicesUI(changedService) {
    chipBtns.forEach((chip) => {
      const s = chip.getAttribute('data-service');
      const active = selectedServices.has(s);
      chip.classList.toggle('is-active', active);
      chip.setAttribute('aria-pressed', String(active));
      if (s === changedService && gsap && !prefersReducedMotion) {
        gsap.fromTo(chip, { scale: 1.06 }, { scale: 1, duration: 0.3, ease: 'back.out(2)' });
      }
    });

    serviceToggleBtns.forEach((btn) => {
      const s = btn.getAttribute('data-add-service');
      const active = selectedServices.has(s);
      const t = getLangStrings();
      btn.classList.toggle('is-added', active);
      btn.setAttribute('aria-pressed', String(active));
      btn.textContent = active ? t.serviceAdded : t.serviceAdd;
      if (s === changedService && gsap && !prefersReducedMotion) {
        gsap.fromTo(btn, { scale: 1.05 }, { scale: 1, duration: 0.3, ease: 'back.out(2)' });
      }
    });

    updateLiveSummaryAndPreview();
  }

  chipBtns.forEach((chip) => {
    chip.addEventListener('click', () => {
      const s = chip.getAttribute('data-service');
      if (!s) return;
      if (selectedServices.has(s)) selectedServices.delete(s);
      else selectedServices.add(s);
      syncServicesUI(s);
    });
  });

  serviceToggleBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const s = btn.getAttribute('data-add-service');
      if (!s) return;
      if (selectedServices.has(s)) selectedServices.delete(s);
      else selectedServices.add(s);
      syncServicesUI(s);
    });
  });

  function buildFullReservationMessage() {
    const t = getLangStrings();
    const nombre = inputNombre ? inputNombre.value.trim() : '';
    const personas = inputPersonas ? inputPersonas.value.trim() : '';
    const llegada = inputLlegada ? inputLlegada.value : '';
    const salida = inputSalida ? inputSalida.value : '';
    const mensaje = inputMensaje ? inputMensaje.value.trim() : '';
    const noches = calcNights(llegada, salida);
    const serviciosArr = Array.from(selectedServices).map((s) => translateServiceName(s));

    const lines = [
      t.msgIntro,
      '',
      `• *${t.msgName}:* ${nombre || t.msgPending}`,
      `• *${t.msgGuests}:* ${personas || t.msgPending}`,
      `• *${t.msgArrival}:* ${llegada ? formatDateCL(llegada) : t.msgPending}`,
      `• *${t.msgDeparture}:* ${salida ? formatDateCL(salida) : t.msgPending}`
    ];

    if (noches > 0) {
      const unit = noches === 1 ? t.nightSingular : t.nightPlural;
      lines.push(
        `• *${t.msgStay}:* ${t.stayLine({ from: formatDateCL(llegada), to: formatDateCL(salida), nights: noches, unit })}`
      );
    }

    if (serviciosArr.length > 0) {
      lines.push(`• *${t.msgServices}:* ${serviciosArr.join(', ')}`);
    }

    if (mensaje) {
      lines.push(`• *${t.msgExtra}:* ${mensaje}`);
    }

    lines.push('', t.msgOutro);
    return lines.join('\n');
  }

  function updateLiveSummaryAndPreview() {
    const t = getLangStrings();
    if (staySummary && inputLlegada && inputSalida) {
      const l = inputLlegada.value;
      const s = inputSalida.value;
      const noches = calcNights(l, s);
      if (noches > 0) {
        staySummary.hidden = false;
        const unit = noches === 1 ? t.nightSingular : t.nightPlural;
        staySummary.textContent = t.staySummary({
          nights: noches,
          unit,
          from: formatDateCL(l),
          to: formatDateCL(s)
        });
      } else {
        staySummary.hidden = true;
        staySummary.textContent = '';
      }
    }

    if (waPreview) {
      waPreview.textContent = buildFullReservationMessage();
    }
  }

  function syncHeroToMainForm() {
    if (!heroLlegada || !inputLlegada) return;
    const llegadaVal = heroLlegada.value;
    const nochesVal = heroNoches ? Number(heroNoches.value) || 2 : 2;
    const personasVal = heroPersonas ? heroPersonas.value : '2';

    if (inputPersonas && personasVal) {
      inputPersonas.value = personasVal;
    }

    if (llegadaVal) {
      inputLlegada.value = llegadaVal;
      if (inputSalida) {
        inputSalida.value = addDaysISO(llegadaVal, nochesVal);
      }
    }

    updateLiveSummaryAndPreview();
  }

  document.querySelectorAll('.qb-more').forEach((link) => {
    link.addEventListener('click', () => {
      syncHeroToMainForm();
    });
  });

  if (formHero) {
    formHero.addEventListener('submit', (e) => {
      e.preventDefault();
      const t = getLangStrings();
      const llegadaVal = heroLlegada ? heroLlegada.value : '';
      const nochesVal = heroNoches ? Number(heroNoches.value) || 1 : 2;
      const personasVal = heroPersonas ? Number(heroPersonas.value) || 2 : 2;

      if (!llegadaVal) {
        if (heroStatus) {
          heroStatus.textContent = t.heroMissingDate;
        }
        if (heroLlegada) heroLlegada.focus();
        return;
      }

      if (nochesVal < 1) {
        if (heroStatus) {
          heroStatus.textContent = t.heroMissingDate;
        }
        return;
      }

      const salidaISO = addDaysISO(llegadaVal, nochesVal);
      const unit = nochesVal === 1 ? t.nightSingular : t.nightPlural;
      const quickLines = [
        t.quickIntro,
        '',
        `• *${t.quickArrival}:* ${formatDateCL(llegadaVal)}`,
        `• *${t.quickStay}:* ${nochesVal} ${unit} (${t.quickDeparture} ${formatDateCL(salidaISO)})`,
        `• *${t.quickGuests}:* ${personasVal}`,
        '',
        t.quickOutro
      ];

      const waUrl = buildWhatsAppUrl(quickLines.join('\n'));
      if (heroStatus) {
        heroStatus.innerHTML = `${t.heroRedirect} <a class="wa-fallback" href="${waUrl}" target="_blank" rel="noopener noreferrer">${t.heroFallback}</a>`;
      }

      window.open(waUrl, '_blank', 'noopener,noreferrer');
    });
  }

  if (formContacto) {
    [inputNombre, inputPersonas, inputLlegada, inputSalida, inputMensaje].forEach((el) => {
      if (!el) return;
      el.addEventListener('input', () => {
        clearFieldError(el);
        updateLiveSummaryAndPreview();
      });
      el.addEventListener('change', () => {
        clearFieldError(el);
        if (el === inputLlegada && inputSalida && inputLlegada.value) {
          inputSalida.min = inputLlegada.value;
          if (inputSalida.value && inputSalida.value <= inputLlegada.value) {
            inputSalida.value = addDaysISO(inputLlegada.value, 2);
          }
        }
        updateLiveSummaryAndPreview();
      });
    });

    function validateContactForm() {
      const t = getLangStrings();
      let isValid = true;

      const nombre = inputNombre ? inputNombre.value.trim() : '';
      const personas = inputPersonas ? Number(inputPersonas.value) : 0;
      const llegada = inputLlegada ? inputLlegada.value : '';
      const salida = inputSalida ? inputSalida.value : '';

      if (!nombre || nombre.length < 2) {
        setFieldError(inputNombre, 'error-nombre', t.errName);
        isValid = false;
      }

      if (!personas || personas < 1 || personas > 30) {
        setFieldError(inputPersonas, 'error-personas', t.errGuests);
        isValid = false;
      }

      if (!llegada) {
        setFieldError(inputLlegada, 'error-llegada', t.errArrival);
        isValid = false;
      }

      if (!salida) {
        setFieldError(inputSalida, 'error-salida', t.errDeparture);
        isValid = false;
      } else if (llegada && salida <= llegada) {
        setFieldError(inputSalida, 'error-salida', t.errDepartureOrder);
        isValid = false;
      }

      if (!isValid) {
        if (formStatus) {
          formStatus.textContent = t.errForm;
        }
        const firstInvalid = formContacto.querySelector('.is-invalid');
        if (firstInvalid) firstInvalid.focus();
      }

      return isValid;
    }

    formContacto.addEventListener('submit', (e) => {
      e.preventDefault();
      if (!validateContactForm()) return;

      const t = getLangStrings();
      const fullMsg = buildFullReservationMessage();
      const waUrl = buildWhatsAppUrl(fullMsg, WHATSAPP_NUMBER);
      if (formStatus) {
        formStatus.innerHTML = `${t.statusWa} <a class="wa-fallback" href="${waUrl}" target="_blank" rel="noopener noreferrer">${t.statusWaFallback}</a>`;
      }

      window.open(waUrl, '_blank', 'noopener,noreferrer');
    });

    const btnSendEmail = document.getElementById('btn-send-email');
    if (btnSendEmail) {
      btnSendEmail.addEventListener('click', () => {
        if (!validateContactForm()) return;

        const t = getLangStrings();
        const fullMsg = buildFullReservationMessage();
        const mailtoUrl = buildMailtoUrl(t.emailSubjectBooking, fullMsg);
        if (formStatus) {
          formStatus.textContent = t.statusEmail;
        }

        window.location.href = mailtoUrl;
      });
    }
  }

  updateLiveSummaryAndPreview();
  window.addEventListener('faldeos:langchange', () => {
    syncServicesUI();
  });
}

function setFieldError(inputEl, errorId, message) {
  if (inputEl) {
    inputEl.classList.add('is-invalid');
    inputEl.setAttribute('aria-invalid', 'true');
  }
  const errEl = document.getElementById(errorId);
  if (errEl) {
    errEl.textContent = message;
  }
}

function clearFieldError(inputEl) {
  if (!inputEl) return;
  inputEl.classList.remove('is-invalid');
  inputEl.removeAttribute('aria-invalid');
  const errId = inputEl.getAttribute('aria-describedby');
  if (errId) {
    const errEl = document.getElementById(errId);
    if (errEl) errEl.textContent = '';
  }
}

/* --------------------------------------------------------------------------
   5. COREOGRAFÍA DE ANIMACIONES CON GSAP + SCROLLTRIGGER
   -------------------------------------------------------------------------- */
function initGSAPAnimations() {
  const revealEls = document.querySelectorAll('[data-reveal]');

  if (prefersReducedMotion || !('IntersectionObserver' in window)) {
    revealEls.forEach((el) => el.classList.add('is-revealed'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-revealed');
          obs.unobserve(entry.target);
        }
      });
    },
    { rootMargin: '0px 0px -6% 0px', threshold: 0.01 }
  );

  revealEls.forEach((el) => observer.observe(el));
}

function initStaticStockFotosFallback() {
  document.querySelectorAll('img[loading="lazy"]').forEach((img) => {
    img.decoding = 'async';
  });
  document.querySelectorAll('img[src^="./stock-fotos/"]').forEach((img) => {
    const swapToParent = () => {
      const current = img.getAttribute('src');
      if (current && current.startsWith('./stock-fotos/')) {
        img.setAttribute('src', current.replace('./stock-fotos/', '../stock-fotos/'));
      }
    };
    img.addEventListener('error', swapToParent, { once: true });
    if (img.complete && img.naturalWidth === 0) {
      swapToParent();
    }
  });
}

function initReviewsModal() {
  const modal = document.getElementById('reviews-modal');
  const listEl = document.getElementById('reviews-modal-list');
  const closeBtn = document.getElementById('reviews-modal-close');
  const triggers = document.querySelectorAll('[data-open-reviews]');

  if (!modal || !listEl || !triggers.length) return;

  const escHtml = (str) =>
    String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');

  listEl.innerHTML = REVIEWS_DATA.map((r) => {
    const titleHtml = r.title ? `<h3 class="rm-title">${escHtml(r.title)}</h3>` : '';
    const posHtml = r.positive ? `<p class="rm-text">${escHtml(r.positive)}</p>` : '';
    return `
      <article class="rm-card">
        <div class="rm-card-top">
          <div>
            <strong>${escHtml(r.name)}</strong>
            <span>${escHtml(r.country)} · ${escHtml(r.guestType)} · ${escHtml(r.nights)}</span>
          </div>
          <span class="rm-score">${escHtml(r.rating)} / 10</span>
        </div>
        ${titleHtml}
        ${posHtml}
        <div class="rm-date">${escHtml(r.date)}</div>
      </article>
    `;
  }).join('');

  let lastFocus = null;

  const openModal = () => {
    lastFocus = document.activeElement;
    modal.hidden = false;
    document.body.style.overflow = 'hidden';
    if (gsap && !prefersReducedMotion) {
      const dialog = modal.querySelector('.reviews-modal-dialog');
      if (dialog) {
        gsap.fromTo(dialog, { opacity: 0, y: 20, scale: 0.98 }, { opacity: 1, y: 0, scale: 1, duration: 0.3, ease: 'power3.out' });
      }
    }
    if (closeBtn) closeBtn.focus();
  };

  const closeModal = () => {
    modal.hidden = true;
    document.body.style.overflow = '';
    if (lastFocus && typeof lastFocus.focus === 'function') lastFocus.focus();
  };

  triggers.forEach((btn) => btn.addEventListener('click', openModal));
  if (closeBtn) closeBtn.addEventListener('click', closeModal);
  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !modal.hidden) closeModal();
  });
}

function boot() {
  initLanguageSwitcher();
  initStaticStockFotosFallback();
  initDirectWhatsAppLinks();
  initNavigation();
  initGallery();
  initReviewsModal();
  initBookingSystem();
  initGSAPAnimations();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', boot);
} else {
  boot();
}
