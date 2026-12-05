const STORAGE_KEY = 'tc_saved_slugs';

export function getSavedSlugs() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function isItemSaved(slug) {
  return getSavedSlugs().includes(slug);
}

export function toggleSavedSlug(slug) {
  const current = getSavedSlugs();
  const exists = current.includes(slug);
  const next = exists ? current.filter((s) => s !== slug) : [slug, ...current];
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    window.dispatchEvent(new CustomEvent('tc-saved-change', { detail: next }));
  } catch {}
  return next;
}

