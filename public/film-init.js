// Runs before first paint: the homepage film hides its text until the opening shots end.
// A file, not inline, so the Content-Security-Policy can forbid inline scripts.
// Shown once per visit, never with reduced motion, and undone if the film doesn't start.
(function () {
  var root = document.documentElement;
  try {
    if (location.pathname !== "/" || location.hash || sessionStorage.getItem("film-seen")) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  } catch (e) {
    return;
  }
  root.classList.add("intro");
  setTimeout(function () {
    if (!root.classList.contains("film-on")) root.classList.remove("intro");
  }, 5000);
})();
