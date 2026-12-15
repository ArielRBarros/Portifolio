import { Analytics } from "@vercel/analytics/react";
import { useLocation } from "react-router-dom";

/**
 * Vercel Web Analytics integrado ao React Router.
 * Passar `route` desliga o auto-track e envia um pageview a cada
 * navegação do SPA. Em dev nada é injetado, evitando requests 404
 * para /_vercel/insights/script.js no servidor local.
 */
export default function VercelAnalytics() {
  const location = useLocation();

  if (!import.meta.env.PROD) return null;

  return (
    <Analytics
      mode="production"
      route={location.pathname}
      path={`${location.pathname}${location.search}`}
    />
  );
}
