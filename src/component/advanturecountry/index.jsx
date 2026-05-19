import React from "react";
import { useParams, Link } from "react-router";
import "./index.css";
import Navbar from "../Navbar";

const destinations = [
  {
    id: 1,
    name: "India",
    location: "Asia, India",
    description:
      "Discover the rich culture, Himalayan adventures, beaches, deserts, and wildlife of India.",
    places: "24 Places",
    image:
      "https://images.unsplash.com/photo-1530735606451-8f5f13955328?auto=format&fit=crop&q=80&w=400",
  },
  {
    id: 2,
    name: "Switzerland",
    location: "Europe, Switzerland",
    description:
      "Experience snow-covered Alps, skiing, hiking, and breathtaking mountain landscapes.",
    places: "18 Places",
    image:
      "https://images.unsplash.com/photo-1521295121783-8a321d551ad2?auto=format&fit=crop&q=80&w=400",
  },
  {
    id: 3,
    name: "New Zealand",
    location: "Oceania, New Zealand",
    description:
      "Enjoy thrilling adventures with mountains, bungee jumping, lakes, and glaciers.",
    places: "20 Places",
    image:
      "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&q=80&w=400",
  },
  {
    id: 4,
    name: "Canada",
    location: "North America, Canada",
    description:
      "Explore forests, waterfalls, snowy mountains, and exciting outdoor adventures.",
    places: "22 Places",
    image:
      "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&q=80&w=400",
  },
  {
    id: 5,
    name: "Nepal",
    location: "Asia, Nepal",
    description:
      "Home to Mount Everest with amazing trekking and mountain exploration experiences.",
    places: "16 Places",
    image:
      "https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&q=80&w=400",
  },
  {
    id: 6,
    name: "Australia",
    location: "Oceania, Australia",
    description:
      "Discover beaches, deserts, coral reefs, and exciting wildlife adventures.",
    places: "21 Places",
    image:
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&q=80&w=400",
  },
  {
    id: 7,
    name: "Iceland",
    location: "Europe, Iceland",
    description:
      "Witness volcanoes, glaciers, northern lights, and stunning waterfalls.",
    places: "14 Places",
    image:
      "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&q=80&w=400",
  },
  {
    id: 8,
    name: "Norway",
    location: "Europe, Norway",
    description:
      "Explore dramatic fjords, snowy peaks, and unforgettable hiking adventures.",
    places: "17 Places",
    image:
      "https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&q=80&w=400",
  },
  {
    id: 9,
    name: "South Africa",
    location: "Africa, South Africa",
    description:
      "Experience safaris, mountains, beaches, and thrilling wildlife adventures.",
    places: "19 Places",
    image:
      "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&q=80&w=400",
  },
  {
    id: 10,
    name: "Peru",
    location: "South America, Peru",
    description:
      "Discover ancient ruins, mountain treks, and adventurous jungle experiences.",
    places: "15 Places",
    image:
      "https://images.unsplash.com/photo-1526772662000-3f88f10405ff?auto=format&fit=crop&q=80&w=400",
  },
  {
    id: 11,
    name: "Thailand",
    location: "Asia, Thailand",
    description:
      "Enjoy tropical islands, forests, adventure sports, and vibrant nightlife.",
    places: "20 Places",
    image:
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&q=80&w=400",
  },
  {
    id: 12,
    name: "Brazil",
    location: "South America, Brazil",
    description:
      "Explore rainforests, waterfalls, beaches, and exciting cultural adventures.",
    places: "23 Places",
    image:
      "https://images.unsplash.com/photo-1505761671935-60b3a7427bad?auto=format&fit=crop&q=80&w=400",
  },
  {
    id: 13,
    name: "Japan",
    location: "Asia, Japan",
    description:
      "Experience mountains, volcanoes, ancient culture, and modern city adventures.",
    places: "18 Places",
    image:
      "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&q=80&w=400",
  },
  {
    id: 14,
    name: "Indonesia",
    location: "Asia, Indonesia",
    description:
      "Discover tropical islands, volcano hikes, beaches, and jungle adventures.",
    places: "22 Places",
    image:
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&q=80&w=400",
  },
  {
    id: 15,
    name: "United States",
    location: "North America, USA",
    description:
      "Explore national parks, deserts, mountains, and thrilling road trip adventures.",
    places: "25 Places",
    image:
      "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&q=80&w=400",
  },
  {
    id: 16,
    name: "Argentina",
    location: "South America, Argentina",
    description:
      "Experience glaciers, mountain treks, waterfalls, and Patagonia adventures.",
    places: "17 Places",
    image:
      "https://images.unsplash.com/photo-1516306580123-e6e52b1b7b5f?auto=format&fit=crop&q=80&w=400",
  },
];

const adventurecountry = () => {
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

export default adventurecountry;
