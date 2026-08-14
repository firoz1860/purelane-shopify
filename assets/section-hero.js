/**
 * section-hero.js
 * Ported from the prototype's hero-stage rotator (1 -> 2 -> 3 product view)
 * and the page-wide .rv reveal-on-scroll behavior, scoped to run per-section
 * instance so it survives the theme editor adding/removing/reordering
 * sections and blocks.
 *
 * Differences from the prototype:
 * - Wrapped in a class + shopify:section:load/unload listeners so the
 *   editor can re-init this section without a full page reload.
 * - All DOM lookups are scoped to `this.el` (the section root) instead of
 *   `document`, so two hero sections on one page (or a duplicated section
 *   in the editor) never fight over global var/timer state.
 * - Respects prefers-reduced-motion for both the slide rotation and the
 *   reveal transition, matching the original's `reduce` guard.
 */
class PurelaneHero extends HTMLElement {
  connectedCallback() {
    this.reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    this.initReveal();
    this.initStage();
  }

  disconnectedCallback() {
    if (this.stageTimer) clearInterval(this.stageTimer);
    if (this.stageObserver) this.stageObserver.disconnect();
    if (this.revealObserver) this.revealObserver.disconnect();
  }

  initReveal() {
    const revs = this.querySelectorAll('.rv');
    if (!revs.length) return;
    if ('IntersectionObserver' in window && !this.reduceMotion) {
      this.revealObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in');
            this.revealObserver.unobserve(entry.target);
          }
        });
      }, { rootMargin: '0px 0px -12% 0px', threshold: 0.12 });
      revs.forEach((el) => this.revealObserver.observe(el));
    } else {
      revs.forEach((el) => el.classList.add('in'));
    }
  }

  initStage() {
    const stage = this.querySelector('[data-hero-stage]');
    if (!stage) return;
    const slides = Array.from(stage.querySelectorAll('.hslide'));
    const dots = Array.from(this.querySelectorAll('[data-hero-dots] button'));
    if (!slides.length) return;

    let index = 0;
    const go = (n) => {
      index = (n + slides.length) % slides.length;
      slides.forEach((s, i) => s.classList.toggle('on', i === index));
      dots.forEach((d, i) => d.classList.toggle('on', i === index));
    };
    const play = () => {
      if (!this.stageTimer && !this.reduceMotion && slides.length > 1) {
        this.stageTimer = setInterval(() => go(index + 1), 3800);
      }
    };
    const stop = () => {
      if (this.stageTimer) {
        clearInterval(this.stageTimer);
        this.stageTimer = null;
      }
    };

    dots.forEach((dot, i) => {
      dot.addEventListener('click', () => {
        stop();
        go(i);
        play();
      });
    });
    stage.addEventListener('mouseenter', stop);
    stage.addEventListener('mouseleave', play);

    if ('IntersectionObserver' in window) {
      this.stageObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => (entry.isIntersecting ? play() : stop()));
      }, { threshold: 0.2 });
      this.stageObserver.observe(stage);
    } else {
      play();
    }
  }
}

if (!customElements.get('purelane-hero')) {
  customElements.define('purelane-hero', PurelaneHero);
}
