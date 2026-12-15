import { useEffect, useRef, useState } from "react";
import useTypewriter from "../hooks/useTypewriter.js";
import "../styles/typewriter.css";

/**
 * Texto com efeito de terminal: começa a ser digitado quando
 * entra na tela (ao rolar). O texto completo fica invisível por
 * baixo, reservando o espaço para não "pular" o layout.
 */
export default function TypewriterText({ text, as: Tag = "span", className = "", speed = 18 }) {
  const ref = useRef(null);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element || started) return;

    if (!("IntersectionObserver" in window)) {
      setStarted(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          setStarted(true);
          observer.disconnect();
        });
      },
      // threshold 0 dispara assim que qualquer parte aparece: textos
      // mais altos que a viewport nunca chegariam a 40% visível.
      { threshold: 0, rootMargin: "0px 0px -10% 0px" }
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, [started]);

  const typed = useTypewriter(started ? text : "", { speed });
  const done = typed.length >= text.length;

  return (
    <Tag ref={ref} className={`typewriter ${className}`.trim()}>
      <span className="sr-only">{text}</span>
      <span className="typewriter-ghost" aria-hidden="true">
        {text}
      </span>
      <span className="typewriter-live" aria-hidden="true">
        {typed}
        {started && !done && <span className="typewriter-cursor">▊</span>}
      </span>
    </Tag>
  );
}
