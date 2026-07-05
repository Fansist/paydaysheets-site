/* PaydaySheets — FAQ accordion + subtle scroll reveal. No frameworks. */
(function () {
  'use strict';

  /* FAQ accordion (keyboard operable: native buttons + aria-expanded).
     Panels ship open in the markup; JS collapses them on init so answers
     stay reachable when JavaScript is disabled. */
  var questions = document.querySelectorAll('.faq-q');
  questions.forEach(function (btn) {
    var panel = document.getElementById(btn.getAttribute('aria-controls'));
    if (!panel) return;
    btn.setAttribute('aria-expanded', 'false');
    panel.hidden = true;
    btn.addEventListener('click', function () {
      var expanded = btn.getAttribute('aria-expanded') === 'true';
      btn.setAttribute('aria-expanded', String(!expanded));
      panel.hidden = expanded;
    });
  });

  /* Scroll reveal — respects prefers-reduced-motion */
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var revealEls = document.querySelectorAll('.reveal');

  if (reduceMotion || !('IntersectionObserver' in window)) {
    document.documentElement.classList.add('no-observer');
    return;
  }

  var observer = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -8% 0px' }
  );

  revealEls.forEach(function (el) {
    observer.observe(el);
  });
})();
