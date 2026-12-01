// Keep browser storage optional: private browsing or damaged saved data must not stop a project.
(() => {
  const memory = new Map();
  window.GalleryStorage = {
    get(key, fallback = null) {
      try { return localStorage.getItem(key) ?? memory.get(key) ?? fallback; }
      catch { return memory.get(key) ?? fallback; }
    },
    set(key, value) {
      memory.set(key, String(value));
      try { localStorage.setItem(key, String(value)); } catch { /* Retain this session's value. */ }
    },
    json(key, fallback) {
      try { return JSON.parse(this.get(key)) ?? fallback; } catch { return fallback; }
    }
  };
})();
