// PWA Service Worker 등록 (2026-12-07)
(() => {
  if (!("serviceWorker" in navigator)) return;
  const scriptEl = document.currentScript || document.querySelector('script[src*="pwa.js"]');
  const src = scriptEl ? (scriptEl.getAttribute("src") || "") : "";
  const match = src.match(/^((?:\.\.\/)+)/);
  const base = match ? match[1] : "./";

  window.addEventListener("load", () => {
    navigator.serviceWorker.register(`${base}sw.js`).catch(() => {});
  });
})();
