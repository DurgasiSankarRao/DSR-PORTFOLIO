"use client";

import { useSyncExternalStore } from "react";

function subscribe(onStoreChange: () => void) {
  document.addEventListener(
    "visibilitychange",
    onStoreChange
  );

  return () => {
    document.removeEventListener(
      "visibilitychange",
      onStoreChange
    );
  };
}

function getSnapshot(): boolean {
  return document.visibilityState === "visible";
}

function getServerSnapshot(): boolean {
  return false;
}

export function usePageVisibility(): boolean {
  return useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot
  );
}