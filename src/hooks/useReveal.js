import { useLayoutEffect } from "react";

/**
 * Aplica a classe .reveal apenas em elementos abaixo da dobra e os
 * revela com IntersectionObserver quando entram na tela.
 * Elementos marcados com data-reveal no JSX são os candidatos.
 */
export default function useReveal(dependency) {
  useLayoutEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion || !("IntersectionObserver" in window)) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.05, rootMargin: "0px 0px -8% 0px" }
    );

    document.querySelectorAll("[data-reveal]:not(.reveal):not(.is-visible)").forEach((element) => {
      const rect = element.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.92) return;
      element.classList.add("reveal");
      observer.observe(element);
    });

    return () => observer.disconnect();
  }, [dependency]);
}
