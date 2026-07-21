'use client';

import { useEffect, useState } from 'react';

interface Translation {
  language: string;
  slug: string;
}

type Listener = (state: { translations: Translation[]; isBlogPost: boolean }) => void;

let globalState = {
  translations: [] as Translation[],
  isBlogPost: false,
};

const listeners = new Set<Listener>();

export function setGlobalTranslations(translations: Translation[], isBlogPost = true) {
  globalState = { translations, isBlogPost };
  listeners.forEach((listener) => listener(globalState));
}

export function useGlobalTranslations() {
  const [state, setState] = useState(globalState);

  useEffect(() => {
    const listener = (newState: typeof globalState) => setState(newState);
    listeners.add(listener);
    // Initial sync
    setState(globalState);
    return () => {
      listeners.delete(listener);
    };
  }, []);

  return state;
}
