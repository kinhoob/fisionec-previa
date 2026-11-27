/* FISIONEC — preencha SOMENTE com dados confirmados pela instituição */
const CONFIG = {
  whatsapp: '5581994938753',
  whatsappLabel: '(81) 99493-8753',
  phoneLabel: '(81) 3423-1699',
  address: 'Rua do Sol, 699 - Carmo, Olinda/PE - CEP 53120-010',
  hours: '',
  message: 'Olá! Gostaria de agendar uma avaliação na FISIONEC.'
};
const $ = (s, c = document) => [...c.querySelectorAll(s)];
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

const Contact = {
  init() {
    const wa = CONFIG.whatsapp
      ? `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(CONFIG.message)}`
      : 'https://www.instagram.com/fisionec/';
    $('[data-wa]').forEach(a => { a.href = wa; a.target = '_blank'; a.rel = 'noopener'; });
    $('[data-fill]').forEach(el => { const v = CONFIG[el.dataset.fill]; if (v) el.textContent = v; });
    const q = encodeURIComponent(CONFIG.address);
    const route = document.getElementById('route');
    route.href = CONFIG.address ? `https://www.google.com/maps/dir/?api=1&destination=${q}` : 'https://www.instagram.com/fisionec/';
    if (CONFIG.address) document.getElementById('map').innerHTML =
      `<iframe title="Mapa" loading="lazy" src="https://www.google.com/maps?q=${q}&output=embed"></iframe>`;
    document.getElementById('yr').textContent = new Date().getFullYear();
  }
};

const Menu = {
  init() {
    const b = document.getElementById('burger'), m = document.getElementById('menu');
    const set = o => { m.classList.toggle('open', o); b.setAttribute('aria-expanded', o); m.setAttribute('aria-hidden', !o); document.body.style.overflow = o ? 'hidden' : ''; };
    b.onclick = () => set(!m.classList.contains('open'));
    $('a', m).forEach(a => a.addEventListener('click', () => set(false)));
    addEventListener('keydown', e => e.key === 'Escape' && set(false));
    const h = document.getElementById('hdr');
    const f = () => h.classList.toggle('solid', scrollY > 60);
    addEventListener('scroll', f, { passive: true }); f();
  }
};

const Motion = {
  init() {
    if (reduce || !window.gsap) { $('.reveal-img').forEach(e => e.classList.add('in')); return; }
    gsap.registerPlugin(ScrollTrigger);
    if (window.Lenis && innerWidth > 900) {
      const l = new Lenis({ lerp: .1 });
      l.on('scroll', ScrollTrigger.update);
      gsap.ticker.add(t => l.raf(t * 1000)); gsap.ticker.lagSmoothing(0);
    }
    // progress
    gsap.to('.progress', { scaleX: 1, ease: 'none', scrollTrigger: { scrub: .2, start: 0, end: 'max' } });
    // hero intro
    gsap.timeline({ defaults: { ease: 'power4.out' } })
      .to('.hero .reveal-img', { clipPath: 'inset(0%)', duration: 1.6 })
      .from('.hero img', { scale: 1.3, duration: 2 }, 0)
      .from('.ln span', { yPercent: 110, duration: 1.1, stagger: .15 }, .6)
      .from('.hero .eyebrow,.lead,.hero .row,.hero__meta', { y: 24, opacity: 0, duration: .9, stagger: .12 }, 1.1)
      .to('.hero .trace path', { strokeDashoffset: 0, duration: 2.5 }, .8);
    // split headings
    $('h2.split').forEach(h => {
      h.innerHTML = h.textContent.split(' ').map(w => `<span class="word"><i>${w}</i></span>`).join(' ');
      gsap.from($('i', h), { yPercent: 110, duration: .9, ease: 'power3.out', stagger: .05, scrollTrigger: { trigger: h, start: 'top 85%' } });
    });
    $('.rv').forEach(p => gsap.from(p, { y: 30, opacity: 0, duration: .9, scrollTrigger: { trigger: p, start: 'top 90%' } }));
    // image masks (hero handled above)
    $('.reveal-img').filter(e => !e.closest('.hero')).forEach(e =>
      ScrollTrigger.create({ trigger: e, start: 'top 88%', once: true, onEnter: () => {
        gsap.to(e, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.3, ease: 'power4.out' });
        gsap.to($('img', e), { scale: 1, duration: 1.8, ease: 'power3.out' });
      } }));
    // staggered cards + parallax
    $('.card,.person,.dif li').forEach((c, i) => gsap.from(c, { y: 60, opacity: 0, duration: .9, delay: (i % 3) * .08, scrollTrigger: { trigger: c, start: 'top 90%' } }));
    $('[data-parallax]').forEach(img => gsap.to(img, { yPercent: parseFloat(img.dataset.parallax) * 100, ease: 'none', scrollTrigger: { trigger: img.parentElement, scrub: true } }));
    // flowing lines tied to scroll
    $('.trace--lt path').forEach(p => gsap.to(p, { strokeDashoffset: 0, ease: 'none', scrollTrigger: { trigger: p.closest('section'), scrub: 1, start: 'top 80%', end: 'bottom 40%' } }));
    // hero scales down as it leaves
    gsap.to('.hero__txt', { y: -60, opacity: .2, ease: 'none', scrollTrigger: { trigger: '.hero', scrub: true, start: 'top top', end: 'bottom top' } });
  }
};

document.addEventListener('DOMContentLoaded', () => { document.querySelectorAll('img[data-img]').forEach(im=>{const d=(window.__IMG__||{})[im.dataset.img];if(d)im.src=d;});
Contact.init(); Menu.init(); Motion.init(); });
