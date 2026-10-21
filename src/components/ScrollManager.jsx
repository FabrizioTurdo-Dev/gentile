import { useEffect } from "react";
import { useLocation } from "react-router-dom";

// Lleva al principio al cambiar de página, o a la sección si el link trae #ancla.
export default function ScrollManager() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      const el = document.getElementById(hash.slice(1));
      if (el) { el.scrollIntoView(); return; }
    }
    window.scrollTo(0, 0);
  }, [pathname, hash]);
  return null;
}
