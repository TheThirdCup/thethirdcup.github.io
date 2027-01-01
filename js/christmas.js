// The café changes its trim on the same calendar day for every visitor.
(() => {
  let observer, timer;
  const ornaments = () => document.querySelectorAll('.christmas-ornament');
  function update() {
    const now = Date.now() + 8 * 60 * 60 * 1000;
    const day = new Date(now);
    const festive = day.getUTCMonth() === 11 && day.getUTCDate() >= 20 && day.getUTCDate() <= 26;
    document.documentElement.classList.toggle('christmas-cafe', festive);
    if (document.readyState !== 'loading' && festive && !observer && 'IntersectionObserver' in window) {
      observer = new IntersectionObserver(entries => {
        for (const {target, isIntersecting} of entries) {
          target.classList.toggle('is-celebrating', isIntersecting && document.documentElement.classList.contains('christmas-cafe'));
        }
      }, {threshold:0.5});
      ornaments().forEach(node => observer.observe(node));
    } else if (!festive && observer) {
      observer.disconnect(); observer = undefined;
      ornaments().forEach(node => node.classList.remove('is-celebrating'));
    }
    clearTimeout(timer);
    if (!document.hidden) timer = setTimeout(update, 86400000 - now % 86400000 + 20);
  }
  update();
  document.addEventListener('DOMContentLoaded', update, {once:true});
  document.addEventListener('visibilitychange', update);
  window.addEventListener('pageshow', update);
})();
