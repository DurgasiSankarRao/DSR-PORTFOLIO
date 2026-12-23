"use client";

import {
  createContext,
  useContext,
  type ReactNode,
} from "react";

import { useExperiencePointer } from "./hooks/useExperiencePointer";

type ExperiencePointerRef = ReturnType<
  typeof useExperiencePointer
>;

const ExperiencePointerContext =
  createContext<ExperiencePointerRef | null>(null);

interface ExperiencePointerProviderProps {
  children: ReactNode;
}

export function ExperiencePointerProvider({
  children,
}: ExperiencePointerProviderProps) {
  const pointerRef = useExperiencePointer();

  return (
    <ExperiencePointerContext.Provider
      value={pointerRef}
    >
      {children}
    </ExperiencePointerContext.Provider>
  );
}

export function useSharedExperiencePointer() {
  const pointerRef = useContext(
    ExperiencePointerContext
  );

  if (!pointerRef) {
    throw new Error(
      "useSharedExperiencePointer must be used within ExperiencePointerProvider."
    );
  }

  return pointerRef;
}