const ENTRIES_KEY = 'kudoboard_entries';

export function loadKudos() {
  try {
    const raw = localStorage.getItem(ENTRIES_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function saveKudos(kudos) {
  localStorage.setItem(ENTRIES_KEY, JSON.stringify(kudos));
}
