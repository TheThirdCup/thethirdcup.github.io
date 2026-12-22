// The café changes its trim on the same calendar day for every visitor.
(() => {
  const day = new Date(Date.now() + 8 * 60 * 60 * 1000);
  if (day.getUTCMonth() === 11 && day.getUTCDate() >= 20 && day.getUTCDate() <= 26) {
    document.documentElement.classList.add('christmas-cafe');
  }
})();
