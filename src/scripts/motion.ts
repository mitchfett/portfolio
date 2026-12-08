/* Motion and the pillar filter. Everything is visible without JavaScript; animations only run when the visitor
   hasn't asked for reduced motion. start/stop run on every page (Astro view transitions swap the page). */
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger);

let lenis: Lenis | null = null;
let ctx: gsap.Context | null = null;
const raf = (time: number) => lenis?.raf(time * 1000);

export function start(): void {
  setupFilter();
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  lenis = new Lenis({ lerp: 0.11, anchors: { offset: -72 } });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add(raf);
  gsap.ticker.lagSmoothing(0);

  ctx = gsap.context(() => {
    // headline lines rise out of their own line box
    gsap.from('[data-hero] .reveal-line > span', {
      yPercent: 112, duration: 1.15, ease: 'expo.out', stagger: 0.09, delay: 0.05,
    });
    gsap.from('[data-hero-fade]', { autoAlpha: 0, y: 18, duration: 0.9, ease: 'power3.out', delay: 0.5, stagger: 0.08 });

    // section rules draw left to right as they arrive
    gsap.utils.toArray<HTMLElement>('.section-head').forEach((el) => {
      gsap.fromTo(el, { '--draw': 0 }, {
        '--draw': 1, duration: 1.3, ease: 'expo.inOut',
        scrollTrigger: { trigger: el, start: 'top 90%' },
      });
    });

    // proof numbers count up once
    gsap.utils.toArray<HTMLElement>('[data-count]').forEach((el) => {
      const text = el.textContent ?? '';
      const m = text.match(/^(\D*)(\d+)(.*)$/);
      if (!m) return;
      const [, pre, digits, post] = m;
      const n = { v: 0 };
      gsap.to(n, {
        v: Number(digits), duration: 1.6, ease: 'power3.out',
        scrollTrigger: { trigger: el, start: 'top 92%' },
        onUpdate: () => { el.textContent = `${pre}${Math.round(n.v)}${post}`; },
      });
    });

    // the pillar flow line fills as you scroll past it
    const flow = document.querySelector('[data-flow]');
    if (flow) {
      gsap.fromTo('[data-flow-line]', { scaleX: 0 }, {
        scaleX: 1, ease: 'none',
        scrollTrigger: { trigger: flow, start: 'top 80%', end: 'bottom 45%', scrub: 0.6 },
      });
    }

    // blocks rise in
    gsap.utils.toArray<HTMLElement>('[data-rise]').forEach((el) => {
      gsap.from(el, {
        y: 48, autoAlpha: 0, duration: 1.1, ease: 'power3.out',
        scrollTrigger: { trigger: el, start: 'top 88%' },
      });
    });

    // index rows arrive in small batches
    gsap.set('[data-row]', { autoAlpha: 0, y: 14 });
    ScrollTrigger.batch('[data-row]', {
      start: 'top 94%', once: true,
      onEnter: (batch) => gsap.to(batch, { autoAlpha: 1, y: 0, duration: 0.7, ease: 'power2.out', stagger: 0.05 }),
    });

    // large figures drift slightly against the scroll
    gsap.utils.toArray<HTMLElement>('[data-drift]').forEach((el) => {
      gsap.fromTo(el, { yPercent: 8 }, {
        yPercent: -8, ease: 'none', scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: true },
      });
    });
  });
}

export function stop(): void {
  ctx?.revert();
  ctx = null;
  gsap.ticker.remove(raf);
  lenis?.destroy();
  lenis = null;
}

/** Pillar buttons dim everything that isn't tagged with the chosen pillar. Click again to clear. */
function setupFilter(): void {
  const buttons = document.querySelectorAll<HTMLButtonElement>('[data-filter]');
  if (!buttons.length) return;
  const items = document.querySelectorAll<HTMLElement>('[data-pillars]');
  const status = document.querySelector<HTMLElement>('[data-filter-status]');
  let active = '';

  const apply = () => {
    const shown = new Set<string>();             // a flagship appears twice (work + index); count it once
    const parts = new Set<string>();
    items.forEach((el) => {
      const on = !active || (el.dataset.pillars ?? '').split(' ').includes(active);
      el.classList.toggle('dim', !on);
      if (on) (el.dataset.part !== undefined ? parts : shown).add(el.dataset.slug ?? '');
    });
    buttons.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.filter === active)));
    document.documentElement.dataset.filter = active;
    if (status) status.textContent = active
      ? `${shown.size} project${shown.size === 1 ? '' : 's'}${parts.size ? ` + ${parts.size} part${parts.size === 1 ? '' : 's'}` : ''} tagged ${active}`
      : '';
  };

  buttons.forEach((b) =>
    b.addEventListener('click', () => {
      active = active === b.dataset.filter ? '' : (b.dataset.filter ?? '');
      apply();
    }),
  );
  apply();
}
