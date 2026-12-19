export const ORIGINAL_THEME = 'original';
export const NIGHT_SIGNAL_THEME = 'night-signal';
export const THEME_STORAGE_KEY = 'portfolio-theme';

export function getTheme() {
  return document.documentElement.dataset.theme ?? NIGHT_SIGNAL_THEME;
}

export function setTheme(theme) {
  document.documentElement.dataset.theme = theme;
  try {
    localStorage.setItem(THEME_STORAGE_KEY, theme);
  } catch {
    // The current page can still change theme when storage is blocked.
  }
}

export function subscribeToTheme(onChange) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ['data-theme'],
  });
  return () => observer.disconnect();
}

// Vite inlines this function in the head, before the app and styles load.
export function restoreThemePreference(storageKey, themes) {
  function restore() {
    try {
      const theme = localStorage.getItem(storageKey);
      if (themes.includes(theme)) {
        document.documentElement.dataset.theme = theme;
      } else {
        delete document.documentElement.dataset.theme;
      }
    } catch {
      // Keep the current theme when storage is unavailable.
    }
  }

  restore();
  window.addEventListener('pageshow', (event) => {
    if (event.persisted) restore();
  });
  window.addEventListener('storage', (event) => {
    if (event.key === storageKey || event.key === null) restore();
  });
}
