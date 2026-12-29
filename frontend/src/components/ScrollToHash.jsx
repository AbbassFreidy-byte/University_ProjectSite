import { useEffect } from "react";
import { useLocation } from "react-router-dom";

// Scrolls to the section in the address, or to the top of a new page
export default function ScrollToHash() {
  const { pathname, hash, key } = useLocation();

  useEffect(() => {
    if (!hash) {
      window.scrollTo(0, 0);
      return;
    }
    document.getElementById(hash.slice(1))?.scrollIntoView();
  }, [pathname, hash, key]);

  return null;
}
