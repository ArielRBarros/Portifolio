import { createContext, useContext, useLayoutEffect, useMemo, useState } from "react";

const STORAGE_KEY = "portfolio:reduce-motion";
const MotionContext = createContext(null);

/**
 * Preferência manual de movimento. O botão no canto da tela alterna,
 * o estado persiste no localStorage e a classe fica no <html> para o CSS.
 */
export function MotionProvider({ children }) {
  const [reduced, setReduced] = useState(() => {
    try {
      return window.localStorage.getItem(STORAGE_KEY) === "1";
    } catch {
      return false;
    }
  });

  useLayoutEffect(() => {
    document.documentElement.classList.toggle("reduce-motion", reduced);

    try {
      window.localStorage.setItem(STORAGE_KEY, reduced ? "1" : "0");
    } catch {
      /* modo privado ou quota cheia: só perde a persistência */
    }
  }, [reduced]);

  const value = useMemo(
    () => ({ reduced, toggle: () => setReduced((current) => !current) }),
    [reduced]
  );

  return <MotionContext.Provider value={value}>{children}</MotionContext.Provider>;
}

export function useMotionPreference() {
  const context = useContext(MotionContext);

  if (!context) {
    throw new Error("useMotionPreference precisa estar dentro de <MotionProvider>");
  }

  return context;
}
