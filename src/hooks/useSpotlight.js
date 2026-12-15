import { useEffect } from "react";

// Só faz sentido com mouse: no toque não existe hover contínuo.
const POINTER_QUERY = "(hover: hover) and (pointer: fine)";

/**
 * Faz o brilho de [data-spotlight] seguir o ponteiro.
 * Um único listener delegado no documento atualiza os cards,
 * com throttle por requestAnimationFrame para não travar o scroll.
 */
export default function useSpotlight() {
  useEffect(() => {
    if (!window.matchMedia(POINTER_QUERY).matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let frame = 0;
    let pending = null;

    const paint = () => {
      frame = 0;
      if (!pending) return;

      const { element, x, y } = pending;
      pending = null;

      const rect = element.getBoundingClientRect();
      element.style.setProperty("--spot-x", `${x - rect.left}px`);
      element.style.setProperty("--spot-y", `${y - rect.top}px`);
    };

    const onPointerMove = (event) => {
      const element =
        event.target instanceof Element ? event.target.closest("[data-spotlight]") : null;
      if (!element) return;

      pending = { element, x: event.clientX, y: event.clientY };
      if (!frame) frame = window.requestAnimationFrame(paint);
    };

    document.addEventListener("pointermove", onPointerMove, { passive: true });
    return () => {
      document.removeEventListener("pointermove", onPointerMove);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);
}
