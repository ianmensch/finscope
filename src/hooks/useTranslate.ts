'use client';

import { useState, useCallback } from 'react';
import { translateText } from '@/lib/api/translate';

export function useTranslate() {
  const [translatedTexts, setTranslatedTexts] = useState<Map<string, string>>(new Map());
  const [loading, setLoading] = useState<Set<string>>(new Set());

  const translate = useCallback(async (id: string, text: string) => {
    if (translatedTexts.has(id)) {
      // Toggle - remove translation
      setTranslatedTexts((prev) => {
        const next = new Map(prev);
        next.delete(id);
        return next;
      });
      return;
    }

    setLoading((prev) => new Set(prev).add(id));

    try {
      const translated = await translateText(text);
      setTranslatedTexts((prev) => new Map(prev).set(id, translated));
    } catch {
      // Keep original on error
    } finally {
      setLoading((prev) => {
        const next = new Set(prev);
        next.delete(id);
        return next;
      });
    }
  }, [translatedTexts]);

  const isTranslated = useCallback(
    (id: string) => translatedTexts.has(id),
    [translatedTexts]
  );

  const getTranslation = useCallback(
    (id: string) => translatedTexts.get(id),
    [translatedTexts]
  );

  const isLoading = useCallback(
    (id: string) => loading.has(id),
    [loading]
  );

  return { translate, isTranslated, getTranslation, isLoading };
}
