// Runs in <head>, before the stylesheet, so dark-mode visitors do not see a
// flash of the light page. Kept separate from main.js, which loads last.
(function () {
  try {
    var saved = localStorage.getItem('theme');
    var dark = saved === 'dark' ||
      (!saved && window.matchMedia('(prefers-color-scheme: dark)').matches);
    if (dark) document.documentElement.setAttribute('data-theme', 'dark');
  } catch (e) {}
})();
