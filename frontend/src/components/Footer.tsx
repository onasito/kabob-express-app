import { Link } from "react-router-dom";
import type { IconType } from "react-icons";
import { LuClock, LuInstagram, LuMapPin, LuPhone } from "react-icons/lu";
import { SiTiktok, SiYelp } from "react-icons/si";
import "./Footer.css";

// TODO: fill these in. Anything left as "" is simply not shown, so nothing placeholder ever appears on the site.
const CONTACT = {
  address: "", // e.g. "123 Main St, Las Vegas, NV 89119"
  phone: "", // e.g. "(702) 555-0123"
};

const SOCIAL_LINKS: { label: string; href: string; Icon: IconType }[] = [
  { label: "Instagram", href: "https://www.instagram.com/kabobexpress/", Icon: LuInstagram },
  { label: "Yelp", href: "https://www.yelp.com/biz/kabob-express-las-vegas", Icon: SiYelp },
  { label: "TikTok", href: "", Icon: SiTiktok }, // only add if the restaurant posts there
];

function Footer() {
  const socials = SOCIAL_LINKS.filter((social) => social.href);
  const hasContact = CONTACT.address || CONTACT.phone;
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="footer-grid">
        {/* Brand */}
        <div className="footer-brand">
          <Link to="/home" aria-label="Kabob Express home">
            <img className="footer-logo" src="/kabob-logo.png" alt="Kabob Express" />
          </Link>
          <p className="footer-blurb">Authentic Halal Afghan cuisine, made fresh and fast since 2008.</p>

          {socials.length > 0 && (
            <ul className="footer-socials">
              {socials.map(({ label, href, Icon }) => (
                <li key={label}>
                  <a href={href} target="_blank" rel="noopener noreferrer" aria-label={label} className="social-link">
                    <Icon aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Links */}
        <nav className="footer-column" aria-label="Footer">
          <h2 className="footer-heading">Explore</h2>
          <ul className="footer-list">
            <li>
              <Link to="/home" className="footer-link">
                Home
              </Link>
            </li>
            <li>
              <Link to="/menu" className="footer-link">
                Menu
              </Link>
            </li>
            <li>
              <Link to={{ pathname: "/home", hash: "#about" }} className="footer-link">
                About us
              </Link>
            </li>
            <li>
              <Link to="/cart" className="footer-link">
                Cart
              </Link>
            </li>
          </ul>
        </nav>

        {/* Hours */}
        <div className="footer-column">
          <h2 className="footer-heading">Hours</h2>
          <p className="footer-detail">
            <LuClock aria-hidden="true" />
            <span>
              Open daily
              <br />
              <time dateTime="11:00">11am</time> – <time dateTime="21:00">9pm</time>
            </span>
          </p>
        </div>

        {/* Visit us: only shown once an address or phone number is filled in above */}
        {hasContact && (
          <div className="footer-column">
            <h2 className="footer-heading">Visit us</h2>
            {CONTACT.address && (
              <p className="footer-detail">
                <LuMapPin aria-hidden="true" />
                <span>
                  {CONTACT.address}
                  <br />
                  <a
                    className="footer-link footer-directions"
                    href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(CONTACT.address)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Get directions →
                  </a>
                </span>
              </p>
            )}
            {CONTACT.phone && (
              <p className="footer-detail">
                <LuPhone aria-hidden="true" />
                <a className="footer-link" href={`tel:${CONTACT.phone.replace(/[^\d+]/g, "")}`}>
                  {CONTACT.phone}
                </a>
              </p>
            )}
          </div>
        )}
      </div>

      <div className="footer-bottom">
        <p>© {year} Kabob Express. All rights reserved.</p>
      </div>
    </footer>
  );
}

export default Footer;
