import { useEffect, useState } from "react";
import { useMotionPreference } from "../context/MotionContext.jsx";

/**
 * Efeito de máquina de escrever. Pode ser completado
 * imediatamente com instant: true.
 */
export default function useTypewriter(text, { speed = 12, instant = false } = {}) {
  const { reduced } = useMotionPreference();
  const [output, setOutput] = useState("");

  useEffect(() => {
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
  }, [text, speed, instant, reduced]);

  return output;
}
