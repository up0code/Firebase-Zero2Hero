'use client';

import { useMemo, useRef } from 'react';

/**
 * A custom hook to memoize Firebase references and queries.
 * This is crucial to prevent infinite re-renders when passing queries to hooks like useCollection.
 * @param factory A function that returns a Firebase reference or query.
 * @param deps Dependency array for the memoization.
 */
export function useMemoFirebase<T>(factory: () => T, deps: any[]): T {
  const ref = useRef<T>(null as any);
  const depsRef = useRef<any[]>([]);

  const changed = !depsRef.current || deps.some((dep, i) => dep !== depsRef.current[i]);

  if (changed) {
    ref.current = factory();
    depsRef.current = deps;
  }

  return ref.current;
}
