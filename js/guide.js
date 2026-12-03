(() => {
  const { gsap, ScrollToPlugin, ScrollTrigger } = window;
  if (!gsap || !ScrollToPlugin || !ScrollTrigger) return;
  gsap.registerPlugin(ScrollToPlugin, ScrollTrigger);

  const contents = document.querySelector('.contents');
  const backToTop = document.querySelector('.back-to-top');
  const root = document.documentElement;
  const syncOffset = () => root.style.setProperty('--contents-height', contents.offsetHeight + 'px');
  syncOffset();
  new ResizeObserver(syncOffset).observe(contents);

  gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', () => {
    const reveal = gsap.fromTo(backToTop, { autoAlpha: 0, y: 10 }, {
      autoAlpha: 1,
      y: 0,
      duration: 0.24,
      ease: 'power2.out',
      paused: true,
    });
    ScrollTrigger.create({
      trigger: '.contents-start',
      start: 'top top',
      end: 'max',
      onUpdate(self) {
        if (self.isActive || self.progress === 1) reveal.play();
        else reveal.reverse();
      },
      onRefresh(self) {
        reveal.progress(self.isActive || self.progress === 1 ? 1 : 0);
      },
    });

    const move = event => {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey ||
          event.shiftKey || event.altKey) return;
      const link = event.target.closest('a[href^="#"]');
      if (!link) return;
      const target = document.getElementById(link.hash.slice(1));
      if (!target) return;

      event.preventDefault();
      gsap.to(window, {
        duration: 0.65,
        ease: 'power2.inOut',
        overwrite: 'auto',
        scrollTo: {
          y: link === backToTop ? 0 : target,
          offsetY: link === backToTop ? 0 : contents.offsetHeight + 12,
          autoKill: true,
        },
        onComplete() {
          if (location.hash !== link.hash) history.pushState(null, '', link.hash);
          if (!target.hasAttribute('tabindex')) target.setAttribute('tabindex', '-1');
          target.focus({ preventScroll: true });
        },
      });
    };
    contents.addEventListener('click', move);
    backToTop.addEventListener('click', move);
    return () => {
      gsap.killTweensOf(window, 'scrollTo');
      contents.removeEventListener('click', move);
      backToTop.removeEventListener('click', move);
    };
  });
})();
