"use client";

import { createContext, useContext } from "react";

export const OpenFileContext = createContext<(path: string) => void>(() => {});

export function useOpenFile() {
  return useContext(OpenFileContext);
}
