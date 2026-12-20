/* Reveal individual content blocks only when they reach the viewport. */
(() => {
  if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const elements = Array.from(document.querySelectorAll(
    '.content > h2, .content > p, .content > article, .content > .video-container, .content > .button-group, .contact-box, .page-section > h2, .page-section > .description, .page-section > .video-container, .page-section > .button-group, .bio-grid, .grid > .card, .grid > .info-panel, .project-grid > .project, .gallery-grid > figure, .page-section > .info-panel'
  ));
  const show = (el) => {
    el.classList.remove('motion-pending');
    el.classList.add('motion-reveal');
    observer.unobserve(el);
  };
  const observer = new IntersectionObserver(entries => {
    let order = 0;
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.style.setProperty('--motion-delay', Math.min(order++ * 75, 225) + 'ms');
      show(entry.target);
    }
  }, { threshold: 0, rootMargin: '0px 0px -24px 0px' });
  for (const el of elements) {
    if (el.getBoundingClientRect().top < window.innerHeight) continue;
    observer.observe(el);
    el.classList.add('motion-pending');
  }
  document.addEventListener('focusin', e => {
    const el = e.target.closest('.motion-pending');
    if (el) show(el);
  });
  window.addEventListener('pageshow', e => {
    if (!e.persisted) return;
    for (const el of elements) {
      if (el.classList.contains('motion-pending') && el.getBoundingClientRect().top < window.innerHeight) show(el);
    }
  });
  window.matchMedia('(prefers-reduced-motion: reduce)').addEventListener?.('change', e => {
    if (!e.matches) return;
    observer.disconnect();
    elements.forEach(el => el.classList.remove('motion-pending', 'motion-reveal'));
  });
})();
