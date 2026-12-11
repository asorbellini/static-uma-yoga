// Persists the visitor's language choice (or the dismissal of the suggestion)
// so the language suggestion banner is shown at most once.
export const LANGUAGE_PREFERENCE_KEY = "uma.languagePreference";
export const DISMISSED_PREFERENCE = "dismissed";

export function readLanguagePreference() {
  try {
    return window.localStorage.getItem(LANGUAGE_PREFERENCE_KEY) || null;
  } catch {
    return null;
  }
}

export function saveLanguagePreference(value) {
  try {
    window.localStorage.setItem(LANGUAGE_PREFERENCE_KEY, value);
  } catch {
    // Storage can be unavailable (private mode, blocked cookies): the banner may reappear, nothing else breaks.
  }
}
