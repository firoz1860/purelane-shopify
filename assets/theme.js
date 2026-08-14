/**
 * theme.js
 * Small shared utility loaded once, globally. Provides the .rv
 * reveal-on-scroll behavior (ported from purelane-homepage.html's IIFE)
 * for any section markup outside the hero, which owns its own scoped copy
 * in section-hero.js because it needs to coordinate with the product
 * stage rotator.
 *
 * Deliberately framework-free and under 1KB gzipped: this runs on every
 * page load, so it's held to a stricter budget than per-section scripts.
 */
(function () {
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function observe(root) {
    var revs = root.querySelectorAll('.rv:not([data-rv-bound])');
    if (!revs.length) return;

    revs.forEach(function (el) {
      el.setAttribute('data-rv-bound', '');
    });

    if ('IntersectionObserver' in window && !reduce) {
      var io = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              entry.target.classList.add('in');
              io.unobserve(entry.target);
            }
          });
        },
        { rootMargin: '0px 0px -12% 0px', threshold: 0.12 }
      );
      revs.forEach(function (el) { io.observe(el); });
    } else {
      revs.forEach(function (el) { el.classList.add('in'); });
    }
  }

  document.addEventListener('DOMContentLoaded', function () {
    observe(document);
  });

  // Re-scan when the theme editor injects/re-renders a section, so newly
  // added blocks still get their reveal animation instead of staying at
  // opacity:0 forever.
  document.addEventListener('shopify:section:load', function (e) {
    observe(e.target);
  });
})();
