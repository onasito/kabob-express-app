import { useEffect, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Cross1Icon, HamburgerMenuIcon } from "@radix-ui/react-icons";
import { useCart } from "../context/CartContext";
import "./Header.css";

// How far down (in px) the page has to scroll before the header shrinks
const SCROLL_THRESHOLD = 24;

function Header() {
  const { totalItems } = useCart();
  const [isScrolled, setIsScrolled] = useState(() => window.scrollY > SCROLL_THRESHOLD);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // Shrink the header once the page is scrolled
  useEffect(() => {
    function handleScroll() {
      setIsScrolled(window.scrollY > SCROLL_THRESHOLD);
    }

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close the phone menu with the Escape key
  useEffect(() => {
    if (!isMenuOpen) return;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setIsMenuOpen(false);
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isMenuOpen]);

  function closeMenu() {
    setIsMenuOpen(false);
  }

  return (
    <header className={`header${isScrolled ? " header-scrolled" : ""}`}>
      <p className="hours-banner">
        Open daily from <time dateTime="11:00">11am</time> – <time dateTime="21:00">9pm</time>
      </p>

      <div className="header-grid">
        {/* Left: links on desktop, menu button on phones */}
        <div className="header-left">
          <button
            type="button"
            className="menu-toggle"
            aria-label={isMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-menu"
            onClick={() => setIsMenuOpen((open) => !open)}
          >
            {isMenuOpen ? <Cross1Icon width={20} height={20} /> : <HamburgerMenuIcon width={20} height={20} />}
          </button>

          <nav className="header-nav" aria-label="Main">
            <NavLink to="/home" end className="header-link">
              Home
            </NavLink>
            <NavLink to="/menu" className="header-link">
              Menu
            </NavLink>
          </nav>
        </div>

        {/* Middle */}
        <Link to="/home" className="header-logo" aria-label="Kabob Express home" onClick={closeMenu}>
          <img src="/kabob-logo.png" alt="Kabob Express" />
        </Link>

        {/* Right: About on desktop, Cart always */}
        <div className="header-right">
          <nav className="header-nav" aria-label="Secondary">
            <Link to={{ pathname: "/home", hash: "#about" }} className="header-link">
              About us
            </Link>
          </nav>
          <NavLink to="/cart" className="header-link" aria-label={`Cart, ${totalItems} items`} onClick={closeMenu}>
            Cart{totalItems > 0 && <span className="header-cart-count">({totalItems})</span>}
          </NavLink>
        </div>
      </div>

      {/* Phone menu: drops down under the header */}
      {isMenuOpen && (
        <nav id="mobile-menu" className="mobile-menu" aria-label="Mobile">
          <NavLink to="/home" end className="mobile-link" onClick={closeMenu}>
            Home
          </NavLink>
          <NavLink to="/menu" className="mobile-link" onClick={closeMenu}>
            Menu
          </NavLink>
          <Link to={{ pathname: "/home", hash: "#about" }} className="mobile-link" onClick={closeMenu}>
            About us
          </Link>
        </nav>
      )}
    </header>
  );
}

export default Header;
