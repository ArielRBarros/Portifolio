import { Fragment, cloneElement, isValidElement, useEffect, useRef, useState } from "react";
import usePrefersReducedMotion from "../hooks/usePrefersReducedMotion.js";
import "../styles/terminal.css";

// Ritmo do "boot": quanto menor o bloco, mais espaçado; blocos grandes
// são comprimidos para caber em ~2s de revelação.
const TOTAL_MS = 2000;
const STEP_MIN = 7;
const STEP_MAX = 22;

const SKIP_TAGS = new Set(["input", "textarea", "select", "option", "script", "style"]);

/**
 * Um texto só é quebrado em palavras quando o elemento pode ser
 * re-renderizado com segurança. Conteúdo dinâmico (valores de formulário,
 * contadores, saídas de máquina de escrever) é marcado com
 * data-terminal-skip e fica intacto.
 */
function skipElement(element) {
  const { type, props } = element;

  if (typeof type === "string" && SKIP_TAGS.has(type)) return true;
  if (props["data-terminal-skip"] != null) return true;
  if (props["aria-hidden"] === "true") return true;
  if (props["aria-live"]) return true;

  const className = typeof props.className === "string" ? props.className : "";
  return /(^|\s)sr-only(\s|$)/.test(className);
}

function countWords(node) {
  if (node == null || typeof node === "boolean") return 0;

  if (typeof node === "string" || typeof node === "number") {
    return (String(node).match(/\S+/g) || []).length;
  }

  if (Array.isArray(node)) {
    return node.reduce((total, child) => total + countWords(child), 0);
  }

  if (isValidElement(node)) {
    if (skipElement(node)) return 0;
    return countWords(node.props.children);
  }

  return 0;
}

function wrapWords(text, state) {
  // Mantém os espaços como texto normal para o layout quebrar igual.
  return String(text)
    .split(/(\s+)/)
    .map((part, partIndex) => {
      if (!part) return null;
      if (/^\s+$/.test(part)) return part;

      const order = state.order++;
      return (
        <span
          key={`tw-${order}`}
          className="terminal-word"
          style={{ transitionDelay: `${Math.round(order * state.step)}ms` }}
        >
          {part}
        </span>
      );
    });
}

function transform(node, state) {
  if (node == null || typeof node === "boolean") return node;

  if (typeof node === "string" || typeof node === "number") {
    return wrapWords(node, state);
  }

  if (Array.isArray(node)) {
    return node.map((child, index) => (
      <Fragment key={`tf-${index}`}>{transform(child, state)}</Fragment>
    ));
  }

  if (isValidElement(node)) {
    if (skipElement(node)) return node;

    const { children } = node.props;
    if (children == null) return node;

    return cloneElement(node, undefined, transform(children, state));
  }

  return node;
}

/**
 * Faz os textos do bloco entrarem em sequência, como saída de terminal.
 * O wrapper usa display: contents, então não interfere no layout.
 */
export default function TerminalBoot({ children }) {
  const reducedMotion = usePrefersReducedMotion();
  const ref = useRef(null);
  const [active, setActive] = useState(false);

  const words = countWords(children);
  const step = words > 0 ? Math.min(STEP_MAX, Math.max(STEP_MIN, TOTAL_MS / words)) : STEP_MAX;

  // Começa quando o bloco aparece na tela (uma vez só).
  useEffect(() => {
    if (reducedMotion) return;

    const node = ref.current;
    if (!node) return;

    const target = node.firstElementChild ?? node;

    if (!("IntersectionObserver" in window)) {
      setActive(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        setActive(true);
        observer.disconnect();
      },
      { threshold: 0, rootMargin: "0px 0px -8% 0px" }
    );

    observer.observe(target);
    return () => observer.disconnect();
  }, [reducedMotion]);

  if (reducedMotion || words === 0) {
    return (
      <div ref={ref} className="terminal-boot" style={{ display: "contents" }}>
        {children}
      </div>
    );
  }

  return (
    <div
      ref={ref}
      className={`terminal-boot${active ? " is-active" : ""}`}
      style={{ display: "contents" }}
    >
      {transform(children, { order: 0, step })}
    </div>
  );
}
