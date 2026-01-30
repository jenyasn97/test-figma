import { useEffect } from "react";
import { useLocation } from "react-router-dom";

/** Скролл к якорю при загрузке страницы (для /#projects и т.д.) */
export function useScrollToHash() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const id = hash.replace("#", "");
      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView({ behavior: "smooth" });
      }
    }
  }, [pathname, hash]);
}
