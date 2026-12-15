import { useMotionPreference } from "../context/MotionContext.jsx";
import "../styles/motion-toggle.css";

/**
 * Alterna as animações do site. Fica fixo no canto para valer em
 * qualquer página e lembra a escolha entre visitas.
 */
export default function MotionToggle() {
  const { reduced, toggle } = useMotionPreference();
  const label = reduced ? "Ativar animações" : "Reduzir animações";

  return (
    <button
      type="button"
      className={`motion-toggle${reduced ? " is-reduced" : ""}`}
      onClick={toggle}
      aria-label={label}
      title={label}
    >
      <span className="motion-toggle-dot" aria-hidden="true" />
      <span className="motion-toggle-label">{label}</span>
    </button>
  );
}
