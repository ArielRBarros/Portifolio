import { useEffect, useState } from "react";

/**
 * Efeito de máquina de escrever. Respeita prefers-reduced-motion
 * e pode ser completado imediatamente com instant: true.
 */
export default function useTypewriter(text, { speed = 12, instant = false } = {}) {
  const [output, setOutput] = useState("");

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced || instant) {
      setOutput(text);
      return;
    }

    setOutput("");
    let index = 0;
    const id = window.setInterval(() => {
      index += 1;
      setOutput(text.slice(0, index));
      if (index >= text.length) window.clearInterval(id);
    }, speed);

    return () => window.clearInterval(id);
  }, [text, speed, instant]);

  return output;
}
