import { Link } from "react-router-dom";
import { FaShoppingBasket } from "react-icons/fa";
import { AvatarIcon } from "@radix-ui/react-icons";
import "./Header.css";
import { useCart } from "../context/CartContext";

function Header() {
  const { totalItems } = useCart();
  return (
    <header className="header">
      <div className="header-content">
        <nav className="logo-container">
          <Link to={"/home"} className="kabob-logo">
            <img className="kabob-pic" src="/kabob-logo.png" />
          </Link>
        </nav>
        <nav className="nav">
          <Link to={"/home"}>Home</Link>
          <Link to={"/menu"}>Menu</Link>
          <Link to={"/home"}>About</Link>
          <Link to={"/home"}>Contact</Link>
        </nav>
        <nav className="icon-links">
          <Link to={"/cart"} className="cart-link" aria-label={`Cart, ${totalItems} items`}>
            <FaShoppingBasket className="basket-icon" />
            {totalItems > 0 && <span className="cart-badge">{totalItems}</span>}
          </Link>
          <Link to={"/cart"} className="profile-icon">
            <AvatarIcon className="avatar-icon" />
          </Link>
        </nav>
      </div>
      <p className="hours-banner">
        Open daily from <time dateTime="11:00">11am</time> – <time dateTime="21:00">9pm</time>
      </p>
    </header>
  );
}

export default Header;
