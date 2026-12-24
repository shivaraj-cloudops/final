/* Apply preferences before first paint. No storage access is required to use the site. */
(() => {
  const root = document.documentElement;
  try {
    root.dataset.theme = localStorage.getItem("sk-theme") === "light" ? "light" : "dark";
  } catch {
    root.dataset.theme = "dark";
  }
  let paused = matchMedia("(prefers-reduced-motion: reduce)").matches;
  try {
    paused = paused || localStorage.getItem("sk-motion") === "paused";
  } catch {}
  root.dataset.nxPaused = String(paused);
})();
