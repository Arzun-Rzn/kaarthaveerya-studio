import { useEffect, useState } from "react";

const STORAGE_KEY = "kaarthaveerya:saved-folio";

export function useSavedFolio() {
  const [savedSlugs, setSavedSlugs] = useState(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(savedSlugs));
    } catch {
      // Ignore storage errors in restricted modes
    }
  }, [savedSlugs]);

  function toggleSaved(slug) {
    setSavedSlugs((prev) =>
      prev.includes(slug) ? prev.filter((item) => item !== slug) : [slug, ...prev]
    );
  }

  function isSaved(slug) {
    return savedSlugs.includes(slug);
  }

  return { savedSlugs, toggleSaved, isSaved };
}