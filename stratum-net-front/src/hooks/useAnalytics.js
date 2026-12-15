import { useEffect } from "react";
import { pageview } from "../lib/analytics";

/**
 * Hook que dispara um pageview do Google Analytics ao inicializar.
 * Usa window.location diretamente para funcionar sem React Router
 * (o site usa navegação por âncoras #home, #servicos, etc.).
 */
export function useAnalytics() {
  useEffect(() => {
    if (typeof window === "undefined") return;
    const pathname = window.location.pathname;
    const search = window.location.search;
    const hash = window.location.hash;

    pageview(pathname + search + hash);
  }, []);
}
