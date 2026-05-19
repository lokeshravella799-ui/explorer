import React from "react";
import { useParams, Link } from "react-router";
import "./index.css";
import Navbar from "../Navbar";

const destinations = [
  {
  id: 17,
  name: "Kenya",
  location: "Africa, Kenya",
  description:
    "Experience thrilling wildlife safaris, national parks, savannas, and unforgettable nature exploration.",
  places: "18 Places",
  image:
    "https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&q=80&w=400",
},
{
  id: 18,
  name: "Tanzania",
  location: "Africa, Tanzania",
  description:
    "Discover wild safaris, majestic animals, Serengeti landscapes, and stunning wildlife adventures.",
  places: "20 Places",
  image:
    "https://images.unsplash.com/photo-1549366021-9f761d450615?auto=format&fit=crop&q=80&w=400",
},
{
  id: 19,
  name: "Sri Lanka",
  location: "Asia, Sri Lanka",
  description:
    "Explore tropical forests, elephants, leopard safaris, and rich wildlife experiences.",
  places: "16 Places",
  image:
    "https://images.unsplash.com/photo-1586500036706-41963de24d8d?auto=format&fit=crop&q=80&w=400",
},
{
  id: 20,
  name: "Botswana",
  location: "Africa, Botswana",
  description:
    "Enjoy breathtaking wildlife safaris, wetlands, and unforgettable African nature adventures.",
  places: "14 Places",
  image:
    "https://images.unsplash.com/photo-1500534623283-312aade485b7?auto=format&fit=crop&q=80&w=400",
},
];

const WildLifeCountry = () => {
  const { id } = useParams();

  return (
    <div>
      <Navbar />
      <div className="home-container country-page">
        <header className="hero-section">
          <h1>Choose Your Country</h1>
          <p>Discover the best adventure places</p>
        </header>
        <main className="grid-container">
          {destinations.map((eachItem) => {
            const linkPath =
              eachItem.name.toLowerCase() === "india"
                ? `/adventure_india_places`
                : `/country/${eachItem.id}`;
            return (
              <Link
                to={linkPath}
                key={eachItem.id}
                style={{ textDecoration: "none", color: "inherit" }}
              >
                <div className="adventure-card">
                  <div className="image-wrapper">
                    <img src={eachItem.image} alt={eachItem.name} />
                    <span className="category-badge">{eachItem.name}</span>
                  </div>
                  <div className="card-content">
                    <p className="location-text">
                      <i className="location-icon">📍</i> {eachItem.location}
                    </p>
                    <p className="description">{eachItem.description}</p>
                    <div className="card-footer">
                      <span className="places-count">{eachItem.places}</span>
                    </div>
                  </div>
                </div>
              </Link>
            );
          })}
        </main>

        <footer className="main-footer">
          <div className="footer-logo">
            <span className="logo-icon">🌿</span> Explorer
          </div>
          <p>Made with ❤️ for explorers everywhere</p>
          <div className="footer-links">
            <span>Privacy</span>
            <span>Terms</span>
            <span>Contact</span>
          </div>
        </footer>
      </div>
    </div>
  );
};

export default WildLifeCountry;
