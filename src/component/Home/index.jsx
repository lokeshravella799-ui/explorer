import React, { useState } from "react";
import "./index.css";
import Navbar from "../Navbar";
import { Link } from "react-router";

const destinations = [
  {
    id: 1,
    category: "Adventures",
    title: "Rishikesh River Rafting",
    location: "Rishikesh, Uttarakhand, India",
    description:
      "Experience the thrill of white-water rafting through the rapids of the sacr...",
    places: "24 Places",
    rating: "4.8",
    image:
      "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&q=80&w=400",
  },
  {
    id: 2,
    category: "Wildlife",
    title: "Masai Mara Safari",
    location: "Narok County, Kenya",
    description:
      "Witness the great migration and encounter Africa's Big Five in one of...",
    places: "18 Places",
    rating: "4.9",
    image:
      "https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&q=80&w=400",
  },
  {
    id: 3,
    category: "Nature",
    title: "Plitvice Lakes",
    location: "Lika-Senj County, Croatia",
    description:
      "Wander through a cascading chain of 16 crystalline lakes connected by...",
    places: "32 Places",
    rating: "4.7",
    image:
      "https://images.unsplash.com/photo-1549103664-77cc6770f5e1?auto=format&fit=crop&q=80&w=400",
  },
  {
    id: 4,
    category: "Mountain Ranges",
    title: "Swiss Alps Panorama",
    location: "Bernese Oberland, Switzerland",
    description:
      "Gaze upon the dramatic snow-capped peaks of the Jungfrau region, with...",
    places: "42 Places",
    rating: "4.9",
    image:
      "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&q=80&w=400",
  },
  {
    id: 5,
    category: "Waterfalls",
    title: "Iguazu Falls",
    location: "Misiones Province, Argentina",
    description:
      "Stand before the thundering curtain of 275 waterfalls stretching nearly 2 mil...",
    places: "15 Places",
    rating: "4.8",
    image:
      "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&q=80&w=400",
  },
  {
    id: 6,
    category: "Trekking",
    title: "Annapurna Base Camp",
    location: "Gandaki Province, Nepal",
    description:
      "Trek through rhododendron forests and terraced villages to reach the...",
    places: "20 Places",
    rating: "4.9",
    image:
      "https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&q=80&w=400",
  },
  {
    id: 7,
    category: "Devotional",
    title: "Kedarnath Temple Journey",
    location: "Uttarakhand, India",
    description:
      "Experience spirituality and peace in the majestic Himalayan temple region...",
    places: "18 Places",
    rating: "4.9",
    image:
      "https://wallpapers.com/images/featured/kedarnath-4k-9pd6c84fjldyenjg.jpg",
  },
  {
    id: 8,
    category: "BoatRiverRafting",
    title: "Zambezi River Rafting",
    location: "Victoria Falls, Zambia",
    description:
      "Experience thrilling river rafting through powerful rapids and stunning canyon views...",
    places: "22 Places",
    rating: "4.9",
    image:
      "https://images.unsplash.com/photo-1500375592092-40eb2168fd21?auto=format&fit=crop&q=80&w=400",
  },
  {
    id: 9,
    category: "NatureRoadTrips",
    title: "Great Ocean Road Drive",
    location: "Victoria, Australia",
    description:
      "Enjoy scenic coastal roads, cliffs, forests, and unforgettable ocean views...",
    places: "28 Places",
    rating: "4.9",
    image:
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&q=80&w=400",
  },
  {
    id: 10,
    category: "AquaLife",
    title: "Great Barrier Reef Diving",
    location: "Queensland, Australia",
    description:
      "Dive into crystal-clear waters filled with coral reefs and marine wildlife...",
    places: "21 Places",
    rating: "4.9",
    image:
      "https://images.unsplash.com/photo-1493558103817-58b2924bce98?auto=format&fit=crop&q=80&w=400",
  },
  {
    id: 11,
    category: "Islands",
    title: "Bali Island Escape",
    location: "Bali, Indonesia",
    description:
      "Relax on tropical beaches surrounded by lush greenery and island culture...",
    places: "26 Places",
    rating: "4.8",
    image:
      "https://images.unsplash.com/photo-1519046904884-53103b34b206?auto=format&fit=crop&q=80&w=400",
  },
  {
    id: 12,
    category: "Cities",
    title: "Tokyo City Lights",
    location: "Tokyo, Japan",
    description:
      "Discover modern architecture, anime culture, and dazzling city nightlife...",
    places: "35 Places",
    rating: "4.9",
    image:
      "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&q=80&w=400",
  },
  {
    id: 13,
    category: "Deserts",
    title: "Sahara Desert Expedition",
    location: "Merzouga, Morocco",
    description:
      "Ride through golden dunes and experience breathtaking desert sunsets...",
    places: "24 Places",
    rating: "4.8",
    image:
      "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&q=80&w=400",
  },
  {
    id: 14,
    category: "SnowHills",
    title: "Himalayan Foothills",
    location: "Uttarakhand, India",
    description:
      "Trek through lush green hills, pine forests, and peaceful villages...",
    places: "22 Places",
    rating: "4.8",
    image:
      "https://images.unsplash.com/photo-1519046904884-53103b34b206?auto=format&fit=crop&q=80&w=400",
  },
];

const Home = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const onChangeSearch = (event) => {
    setSearchQuery(event.target.value);
  };

  const filteredDestinations = destinations.filter((item) =>
    item.category.toLowerCase().includes(searchQuery.toLowerCase()),
  );

  return (
    <div>
      <Navbar />
      <div className="home-container">
        <div className="search-container">
          <input
            type="text"
            placeholder="Search category (e.g. Wildlife)"
            value={searchQuery}
            onChange={onChangeSearch}
            className="search-input"
          />
        </div>
        <header className="hero-section">
          <h1>Choose Your Exploration Type</h1>
          <p>
            Discover handpicked destinations across diverse categories, each
            offering unique experiences
          </p>
        </header>

        <div className="grid-container">
          {filteredDestinations.map((eachItem) => {
            const pathMap = {
              Adventures: "adventurecountry",
              Wildlife: "wildlifecountry",
              Nature: "naturecountry",
              "Mountain Ranges": "mountaincountry",
              Waterfalls: "waterfallcountry",
              Trekking: "trekkingcountry",
              Devotional: "devotionalcountry",
              BoatRiverRafting: "boatriverraftingcountry",
              NatureRoadTrips: "natureroadtripcountry",
              AquaLife: "aqualifecountry",
              Islands: "islandcountry",
              Cities: "citycountry",
              Deserts: "desertcountry",
              SnowHills: "snowhillscountry",
            };
            const routePath = pathMap[eachItem.category] || "adventurecountry";
            return (
              <Link
                to={`/${routePath}/${eachItem.id}`}
                key={eachItem.id}
                style={{ textDecoration: "none", color: "inherit" }}
              >
                <div className="adventure-card">
                  <div className="image-wrapper">
                    <img src={eachItem.image} alt={eachItem.title} />
                    <span className="category-badge">{eachItem.category}</span>
                  </div>
                  <div className="card-content">
                    <h3>{eachItem.title}</h3>
                    <p className="location-text">
                      <i className="location-icon">📍</i> {eachItem.location}
                    </p>
                    <p className="description">{eachItem.description}</p>
                    <div className="card-footer">
                      <span className="places-count">{eachItem.places}</span>
                      <span className="rating-tag">{eachItem.rating} ★</span>
                    </div>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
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

export default Home;
