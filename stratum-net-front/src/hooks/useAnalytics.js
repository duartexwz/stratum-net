import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { pageview } from "../lib/analytics";

/**
 * Hook que dispara um pageview do Google Analytics sempre que a rota muda.
 * Use no componente raiz de cada página (Home e Política de Privacidade).
 */
export function useAnalytics() {
  const location = useLocation();

  useEffect(() => {
    pageview(location.pathname + location.search + location.hash);
  }, [location]);
}
