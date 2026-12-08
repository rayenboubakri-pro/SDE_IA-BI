// app/src/hooks/useTitle.js
import { useEffect } from 'react';

export function useTitle(title) {
  useEffect(() => {
    const prevTitle = document.title;
    document.title = title || 'SDE - Strategic Decision Engine';
    return () => {
      document.title = prevTitle;
    };
  }, [title]);
}