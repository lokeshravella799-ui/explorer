import React from "react";
import { useParams, Link } from "react-router";
import "./index.css";
import Navbar from "../Navbar";

const destinations = [
  {
    id: 1,
    name: "Rishikesh",
    location: "Uttarakhand, India",
    description:
      "Famous for river rafting, bungee jumping, camping, and Himalayan adventures.",
    places: "18 Places",
    image:
      "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&q=80&w=400",
  },
  {
    id: 2,
    name: "Manali",
    location: "Himachal Pradesh, India",
    description:
      "Experience snow adventures, paragliding, trekking, and scenic mountain views.",
    places: "20 Places",
    image:
      "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&q=80&w=400",
  },
  {
    id: 3,
    name: "Leh-Ladakh",
    location: "Ladakh, India",
    description:
      "Enjoy bike trips, high-altitude trekking, camping, and breathtaking landscapes.",
    places: "22 Places",
    image:
      "https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&q=80&w=400",
  },
  {
    id: 4,
    name: "Goa",
    location: "Goa, India",
    description:
      "Popular for water sports, scuba diving, parasailing, and beach adventures.",
    places: "16 Places",
    image:
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&q=80&w=400",
  },
  {
    id: 5,
    name: "Auli",
    location: "Uttarakhand, India",
    description:
      "Known for skiing, snowboarding, cable car rides, and Himalayan scenery.",
    places: "12 Places",
    image:
      "https://images.unsplash.com/photo-1516483638261-f4dbaf036963?auto=format&fit=crop&q=80&w=400",
  },
  {
    id: 6,
    name: "Bir Billing",
    location: "Himachal Pradesh, India",
    description:
      "One of the best paragliding destinations with beautiful mountain landscapes.",
    places: "10 Places",
    image:
      "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&q=80&w=400",
  },
  {
    id: 7,
    name: "Andaman Islands",
    location: "Andaman & Nicobar, India",
    description:
      "Experience scuba diving, snorkeling, kayaking, and island adventures.",
    places: "15 Places",
    image:
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&q=80&w=400",
  },
  {
    id: 8,
    name: "Spiti Valley",
    location: "Himachal Pradesh, India",
    description:
      "Explore rugged mountains, monasteries, trekking routes, and camping spots.",
    places: "14 Places",
    image:
      "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&q=80&w=400",
  },
  {
    id: 9,
    name: "Coorg",
    location: "Karnataka, India",
    description:
      "Enjoy trekking, river rafting, waterfalls, and lush green coffee plantations.",
    places: "13 Places",
    image:
      "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&q=80&w=400",
  },
  {
    id: 10,
    name: "Meghalaya",
    location: "Meghalaya, India",
    description:
      "Discover caves, waterfalls, living root bridges, and adventure trekking.",
    places: "17 Places",
    image:
      "https://images.unsplash.com/photo-1526772662000-3f88f10405ff?auto=format&fit=crop&q=80&w=400",
  },
  {
    id: 11,
    name: "Jim Corbett",
    location: "Uttarakhand, India",
    description:
      "Experience jungle safaris, wildlife adventures, camping, and nature exploration.",
    places: "11 Places",
    image:
      "https://images.unsplash.com/photo-1472396961693-142e6e269027?auto=format&fit=crop&q=80&w=400",
  },
  {
    id: 12,
    name: "Munnar",
    location: "Kerala, India",
    description:
      "Famous for trekking, tea plantations, waterfalls, and mountain adventures.",
    places: "14 Places",
    image:
      "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&q=80&w=400",
  },
  {
    id: 13,
    name: "Zanskar Valley",
    location: "Ladakh, India",
    description:
      "Known for frozen river trekking, camping, and thrilling mountain expeditions.",
    places: "9 Places",
    image:
      "https://images.unsplash.com/photo-1516306580123-e6e52b1b7b5f?auto=format&fit=crop&q=80&w=400",
  },
  {
    id: 14,
    name: "Sikkim",
    location: "Sikkim, India",
    description:
      "Enjoy mountain trekking, river rafting, monasteries, and scenic valleys.",
    places: "16 Places",
    image:
      "https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&q=80&w=400",
  },
  {
    id: 15,
    name: "Kodaikanal",
    location: "Tamil Nadu, India",
    description:
      "Explore forests, lakes, cycling trails, trekking routes, and adventure camps.",
    places: "12 Places",
    image:
      "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&q=80&w=400",
  },
  {
    id: 16,
    name: "Wayanad",
    location: "Kerala, India",
    description:
      "Experience waterfalls, caves, wildlife safaris, and thrilling trekking adventures.",
    places: "15 Places",
    image:
      "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&q=80&w=400",
  },
];

const adventure_india_places = () => {
  const { id } = useParams();

  return (
    <div>
      <Navbar />
      <div className="home-container places-page">
        <header className="hero-section">
          <h1>Best places to visit in India</h1>
          <p>Discover the best places to visit in India</p>
        </header>
        <main className="grid-container">
          {destinations.map((eachItem) => (
            <Link
              to={`/place/${eachItem.id}`}
              state={{
                id: eachItem.id,
                category: "Adventure",
                title: eachItem.name,
                location: eachItem.location,
                description: eachItem.description,
                places: eachItem.places,
                rating: "4.8",
                image: eachItem.image
              }}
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
          ))}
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

export default adventure_india_places;
