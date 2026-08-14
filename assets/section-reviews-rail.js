/**
 * section-reviews-rail.js
 * The marquee pause-on-hover/focus is handled entirely in CSS
 * (:hover / :focus-within on .revrail — see section-reviews-rail.css),
 * matching the prototype. This file only adds the one behavior CSS can't:
 * stopping the animation outright for prefers-reduced-motion, and pausing
 * it when the rail scrolls out of the viewport so it isn't animating on a
 * layer the browser still has to composite while off-screen.
 */
class PurelaneReviewsRail extends HTMLElement {
  connectedCallback() {
    const track = this.querySelector('.revtrack');
    if (!track) return;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      track.style.animation = 'none';
      return;
    }

    if ('IntersectionObserver' in window) {
      this.observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            track.style.animationPlayState = entry.isIntersecting ? 'running' : 'paused';
          });
        },
        { threshold: 0.01 }
      );
      this.observer.observe(track);
    }
  }

  disconnectedCallback() {
    if (this.observer) this.observer.disconnect();
  }
}

if (!customElements.get('purelane-reviews-rail')) {
  customElements.define('purelane-reviews-rail', PurelaneReviewsRail);
}
