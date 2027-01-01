import { Link } from "react-router-dom";
import Tagline from "../components/Tagline";
import "./HomePage.css";

// Three photos laid over each other like prints on a table (large, medium, small)
const COLLAGE_PHOTOS = [
  {
    src: "/menuImages/home2.webp",
    alt: "Combo platter of beef and chicken kabobs over rice, with naan, salad, and chickpea curry",
    className: "collage-large",
  },
  {
    src: "/menuImages/home4.jpg",
    alt: "Beef kabob with white and brown rice, salad, and fresh naan",
    className: "collage-medium",
  },
  {
    src: "/menuImages/home5.jpg",
    alt: "Platter of beef and marinated grilled kabobs over rice, with pita, salad, and lemon",
    className: "collage-small",
  },
];

function HomePage() {
  return (
    <main className="home-page">
      <section className="home-hero">
        <div className="hero-intro">
          <Tagline />
          <h1 className="hero-title">
            Authentic Afghan Kabobs, <span className="hero-title-accent">Made Fresh</span>
          </h1>
          <div className="hero-squiggle" aria-hidden="true" />
          <p className="hero-summary">
            Established in 2008, Kabob Express was built on the foundation of family, tradition, and a deep love for
            Afghan cuisine. The flavors we serve today are inspired by recipes that have been passed down through
            generations. Each bite a tribute to our heritage and culture.
          </p>
          <div className="hero-actions">
            <Link to="/menu" className="hero-button">
              View our menu <span aria-hidden="true">→</span>
            </Link>
            <span className="hero-since">Est. 2008</span>
          </div>
        </div>

        <div className="hero-collage">
          {COLLAGE_PHOTOS.map((photo) => (
            <img key={photo.src} className={`collage-photo ${photo.className}`} src={photo.src} alt={photo.alt} />
          ))}
        </div>
      </section>

      <section className="home-about" id="about" aria-labelledby="about-title">
        <div className="about-inner">
          <div className="about-photo">
            <img
              src="/menuImages/afghan-style-kabob-cutout.webp"
              alt="Platter of beef, chicken, and kofta kabobs with naan and a fresh salad"
              loading="lazy"
            />
          </div>

          <div className="about-text">
            <p className="about-eyebrow">About us</p>
            <h2 id="about-title" className="about-title">
              Our Mission
            </h2>
            <p className="about-lead">Welcome to Kabob Express – Where Flavor Takes Flight!</p>
            <p>
              Located just minutes from the Las Vegas Strip and Harry Reid Airport, Kabob Express is your go-to
              destination for delicious, authentic Halal Afghan cuisine—made fresh, fast, and with love.
            </p>
            <p>
              At Kabob Express, we believe that great food starts with exceptional quality and uncompromising
              freshness. That’s why we use only the finest ingredients, time-honored family recipes, and traditional
              cooking methods to bring you an unforgettable, mouth-watering experience—every single time.
            </p>
            <ul className="about-facts">
              <li>
                <span className="fact-value">Halal</span>
                <span className="fact-label">Authentic Afghan</span>
              </li>
              <li>
                <span className="fact-value">2008</span>
                <span className="fact-label">Serving since</span>
              </li>
              <li>
                <span className="fact-value">Minutes</span>
                <span className="fact-label">From the Strip &amp; airport</span>
              </li>
            </ul>
          </div>
        </div>
      </section>
    </main>
  );
}

export default HomePage;
