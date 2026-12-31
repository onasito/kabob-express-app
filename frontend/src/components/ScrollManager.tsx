import { useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";

// React Router changes the page but never scrolls, so this does it after every link click:
// - a link with a #hash (like "About us") scrolls to that section
// - any other link scrolls back to the top
// Staying on the same page (Home while on the homepage) scrolls smoothly;
// opening a different page jumps straight to the top.
function ScrollManager() {
  const location = useLocation();
  const previousPath = useRef(location.pathname);

  useEffect(() => {
    const samePage = previousPath.current === location.pathname;
    previousPath.current = location.pathname;
    const behavior: ScrollBehavior = samePage ? "smooth" : "auto";

    if (location.hash) {
      document.getElementById(location.hash.slice(1))?.scrollIntoView({ behavior });
    } else {
      window.scrollTo({ top: 0, behavior });
    }
    // location.key changes on every click, even on a link to the page you're already on
  }, [location.key, location.pathname, location.hash]);

  return null; // renders nothing; it only scrolls
}

export default ScrollManager;
