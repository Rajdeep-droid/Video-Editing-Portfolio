"use client";

import { useSyncExternalStore } from "react";

/**
 * Tiny store that flips to `true` once the preloader starts leaving
 * (or immediately if it was already seen this session). Entrance
 * animations wait on it so nothing plays behind the preloader.
 */
let done = false;
const listeners = new Set<() => void>();

export function markIntroDone() {
  if (done) return;
  done = true;
  listeners.forEach((l) => l());
}

function subscribe(cb: () => void) {
  listeners.add(cb);
  return () => listeners.delete(cb);
}

export function useIntroDone() {
  return useSyncExternalStore(
    subscribe,
    () => done,
    () => false,
  );
}
