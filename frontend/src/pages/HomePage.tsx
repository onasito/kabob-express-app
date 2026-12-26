import { Link } from "react-router-dom";
import Tagline from "../components/Tagline";
import "./HomePage.css";

const GALLERY_PHOTOS = [
  { src: "/menuImages/home1.webp", alt: "Grilled chicken kabob over white and brown rice, with naan, salad, and a side of chickpea curry" },
  { src: "/menuImages/home2.webp", alt: "Combo platter of beef and chicken kabobs over rice, with naan, salad, and chickpea curry" },
  { src: "/menuImages/home3.jpg", alt: "Beef and marinated grilled kabobs with white and brown rice, salad, and naan" },
  { src: "/menuImages/home4.jpg", alt: "Beef kabob with white and brown rice, salad, and fresh naan" },
  { src: "/menuImages/home5.jpg", alt: "Platter of beef and marinated grilled kabobs over rice, with pita, salad, and lemon" },
  { src: "/menuImages/home6.jpg", alt: "Beef kabob plate with rice, pita, and a fresh salad" },
];

function HomePage() {
  return (
    <main className="home-page">
      <section className="home-hero">
        <div className="hero-intro">
          <Tagline />
          <h1 className="hero-title">Kabob Express</h1>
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

        <div className="hero-gallery">
          {GALLERY_PHOTOS.map((photo) => (
            <img key={photo.src} className="gallery-image" src={photo.src} alt={photo.alt} loading="lazy" />
          ))}
        </div>
      </section>
    </main>
  );
}

export default HomePage;
