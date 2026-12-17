(() => {
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');

  window.startVisibleAnimation = (targets, draw) => {
    const visible = new Set();
    let frame = 0;
    let lastDraw = 0;

    function schedule() {
      if (!frame && !document.hidden && visible.size) frame = requestAnimationFrame(tick);
    }

    function tick(now) {
      frame = 0;
      if (now - lastDraw >= (reducedMotion.matches ? 100 : 0)) {
        lastDraw = now;
        draw(now, visible);
      }
      schedule();
    }

    function sync() {
      if (document.hidden || !visible.size) {
        cancelAnimationFrame(frame);
        frame = 0;
      } else {
        schedule();
      }
    }

    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (entry.isIntersecting) visible.add(entry.target);
        else visible.delete(entry.target);
      }
      sync();
    });
    for (const element of targets.filter(Boolean)) observer.observe(element);
    document.addEventListener('visibilitychange', sync);
    return () => {
      observer.disconnect();
      document.removeEventListener('visibilitychange', sync);
      cancelAnimationFrame(frame);
    };
  };
})();
