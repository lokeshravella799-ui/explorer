import React, { useState } from "react";
import "./index.css";
import Navbar from "../Navbar";

const destinationsData = [
  
  {
    id: 1,
    title: "Munnar Tea Gardens",
    location: "Munnar, Kerala, India",
    description:
      "Explore the breathtaking tea plantations covered in misty hills and enjoy the peaceful climate of Munnar.",
    category: "Nature",
    season: "Winter",
    country: "India",
    image:
      "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944"
  },

  {
    id: 2,
    title: "Ooty Hill Station",
    location: "Ooty, Tamil Nadu, India",
    description:
      "Experience the cool breeze, beautiful lakes, and lush green mountains of the Queen of Hill Stations.",
    category: "Nature",
    season: "Summer",
    country: "India",
    image:
      "https://images.unsplash.com/photo-1587474260584-136574528ed5"
  },

  {
    id: 3,
    title: "Kashmir Valley",
    location: "Srinagar, Kashmir, India",
    description:
      "Witness snow-covered mountains, Dal Lake houseboats, and stunning valleys often called paradise on Earth.",
    category: "Nature",
    season: "Winter",
    country: "India",
    image:
      "https://images.unsplash.com/photo-1598091383021-15ddea10925d"
  },

  {
    id: 4,
    title: "Goa Beaches",
    location: "Goa, India",
    description:
      "Relax on golden sandy beaches, enjoy vibrant nightlife, and explore Portuguese culture in Goa.",
    category: "Beach",
    season: "Summer",
    country: "India",
    image:
      "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2"
  },

  {
    id: 5,
    title: "Leh Ladakh Adventure",
    location: "Leh, Ladakh, India",
    description:
      "Ride through breathtaking mountain roads, monasteries, and high-altitude deserts in Ladakh.",
    category: "Adventure",
    season: "Summer",
    country: "India",
    image:
      "https://images.unsplash.com/photo-1581793745862-99fde7fa73d2"
  },

  {
    id: 6,
    title: "Andaman Islands",
    location: "Port Blair, Andaman and Nicobar Islands, India",
    description:
      "Discover crystal-clear waters, coral reefs, and tropical beaches perfect for scuba diving and relaxation.",
    category: "Beach",
    season: "Spring",
    country: "India",
    image:
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e"
  },

  {
    id: 7,
    title: "Darjeeling Sunrise",
    location: "Darjeeling, West Bengal, India",
    description:
      "Enjoy the magical sunrise over Kanchenjunga along with famous tea gardens and toy train rides.",
    category: "Nature",
    season: "Autumn",
    country: "India",
    image:
      "https://images.unsplash.com/photo-1548013146-72479768bada"
  },

  {
    id: 8,
    title: "Jim Corbett Safari",
    location: "Nainital, Uttarakhand, India",
    description:
      "Experience thrilling wildlife safaris and spot majestic Bengal tigers in India's oldest national park.",
    category: "Wildlife",
    season: "Winter",
    country: "India",
    image:
      "https://images.unsplash.com/photo-1549366021-9f761d450615"
  },

  {
    id: 9,
    title: "Rann of Kutch Festival",
    location: "Kutch, Gujarat, India",
    description:
      "Witness the stunning white salt desert and vibrant cultural celebrations during the Rann Utsav festival.",
    category: "Culture",
    season: "Winter",
    country: "India",
    image:
      "https://images.unsplash.com/photo-1524492412937-b28074a5d7da"
  },

  {
    id: 10,
    title: "Coorg Coffee Hills",
    location: "Coorg, Karnataka, India",
    description:
      "Escape into scenic coffee plantations, waterfalls, and green valleys in the Scotland of India.",
    category: "Nature",
    season: "Monsoon",
    country: "India",
    image:
      "https://images.unsplash.com/photo-1506744038136-46273834b3fb"
  },
  { id: 11, title: "Bali Rice Terraces", location: "Tegallalang, Bali, Indonesia", description: "Walk through the lush green rice terraces carved into the hillside with stunning...", category: "Nature", season: "Summer", country: "Indonesia", image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4" },
  { id: 12, title: "Northern Lights Iceland", location: "Reykjavik, Iceland", description: "Witness the spectacular aurora borealis dancing across the dark Arctic sky.", category: "Nature", season: "Winter", country: "Iceland", image: "https://images.unsplash.com/photo-1483347756197-71ef80e95f73" },
  { id: 13, title: "Serengeti Migration", location: "Serengeti, Tanzania", description: "Experience the awe-inspiring annual migration of millions of wildebeest and...", category: "Wildlife", season: "Autumn", country: "Tanzania", image: "https://images.unsplash.com/photo-1516426122078-c23e76319801" },
  { id: 14, title: "Amazon Rainforest Trek", location: "Manaus, Brazil", description: "Explore the world's largest tropical rainforest teeming with incredible...", category: "Wildlife", season: "Spring", country: "Brazil", image: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23" },
  { id: 15, title: "Bali Rice Terraces", location: "Tegallalang, Bali, Indonesia", description: "Walk through the lush green rice terraces carved into the hillside with stunning...", category: "Nature", season: "Summer", country: "Indonesia", image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4" },
  { id: 16, title: "Northern Lights Iceland", location: "Reykjavik, Iceland", description: "Witness the spectacular aurora borealis dancing across the dark Arctic sky.", category: "Nature", season: "Winter", country: "Iceland", image: "https://images.unsplash.com/photo-1483347756197-71ef80e95f73" },
  { id: 17, title: "Serengeti Migration", location: "Serengeti, Tanzania", description: "Experience the awe-inspiring annual migration of millions of wildebeest and...", category: "Wildlife", season: "Autumn", country: "Tanzania", image: "https://images.unsplash.com/photo-1516426122078-c23e76319801" },
  { id: 18, title: "Amazon Rainforest Trek", location: "Manaus, Brazil", description: "Explore the world's largest tropical rainforest teeming with incredible...", category: "Wildlife", season: "Spring", country: "Brazil", image: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23" },
  { id: 19, title: "Bali Rice Terraces", location: "Tegallalang, Bali, Indonesia", description: "Walk through the lush green rice terraces carved into the hillside with stunning...", category: "Nature", season: "Summer", country: "Indonesia", image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4" },
  { id: 20, title: "Northern Lights Iceland", location: "Reykjavik, Iceland", description: "Witness the spectacular aurora borealis dancing across the dark Arctic sky.", category: "Nature", season: "Winter", country: "Iceland", image: "https://images.unsplash.com/photo-1483347756197-71ef80e95f73" },
  { id: 21, title: "Serengeti Migration", location: "Serengeti, Tanzania", description: "Experience the awe-inspiring annual migration of millions of wildebeest and...", category: "Wildlife", season: "Autumn", country: "Tanzania", image: "https://images.unsplash.com/photo-1516426122078-c23e76319801" },
  { id: 22, title: "Amazon Rainforest Trek", location: "Manaus, Brazil", description: "Explore the world's largest tropical rainforest teeming with incredible...", category: "Wildlife", season: "Spring", country: "Brazil", image: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23" },
  { id: 23, title: "Bali Rice Terraces", location: "Tegallalang, Bali, Indonesia", description: "Walk through the lush green rice terraces carved into the hillside with stunning...", category: "Nature", season: "Summer", country: "Indonesia", image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4" },
  { id: 24, title: "Northern Lights Iceland", location: "Reykjavik, Iceland", description: "Witness the spectacular aurora borealis dancing across the dark Arctic sky.", category: "Nature", season: "Winter", country: "Iceland", image: "https://images.unsplash.com/photo-1483347756197-71ef80e95f73" },
  { id: 25, title: "Serengeti Migration", location: "Serengeti, Tanzania", description: "Experience the awe-inspiring annual migration of millions of wildebeest and...", category: "Wildlife", season: "Autumn", country: "Tanzania", image: "https://images.unsplash.com/photo-1516426122078-c23e76319801" },
  { id: 26, title: "Amazon Rainforest Trek", location: "Manaus, Brazil", description: "Explore the world's largest tropical rainforest teeming with incredible...", category: "Wildlife", season: "Spring", country: "Brazil", image: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23" }
  
];

function Dropdown(props) {
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState("");

  let optionsToShow = props.options;
  if (props.hasSearch) {
    optionsToShow = optionsToShow.filter(opt =>
      opt.toLowerCase().includes(search.toLowerCase())
    );
  }

  return (
    <div className="dropdown">
      <div className="dropdown-header" onClick={() => setOpen(!open)}>
        {props.selected}
        <span>{open ? "▲" : "▼"}</span>
      </div>
      {open && (
        <div className="dropdown-body">
          {props.hasSearch && (
            <input
              type="text"
              placeholder="Search country..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          )}
          {optionsToShow.map(opt => (
            <div
              key={opt}
              className={props.selected === opt ? "selected" : ""}
              onClick={() => {
                props.onSelect(opt);
                setOpen(false);
                setSearch("");
              }}
            >
              {opt} {props.selected === opt ? "✓" : ""}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function Recommendations() {
  const [season, setSeason] = useState("All Seasons");
  const [country, setCountry] = useState("All Countries");
  const [type, setType] = useState("All Types");

  const filtered = destinationsData.filter(d => {
    const seasonOk = season === "All Seasons" || d.season === season;
    const countryOk = country === "All Countries" || d.country === country;
    const typeOk = type === "All Types" || d.category === type;   
    return seasonOk && countryOk && typeOk;
  });

  return (
  <div>
      <Navbar />
      <div className="rec-page">
        <h1>Recommendations</h1>
        <p>Find the perfect destination tailored to your preferences</p>

          <div className="filters-row">
            <Dropdown
              options={["All Seasons", "Summer", "Winter", "Spring", "Autumn"]}
              selected={season}
              onSelect={setSeason}  //it is like  on click event on that button in dropdown 
            />
            <Dropdown
              options={["All Countries","India","Indonesia", "Iceland", "Tanzania", "Brazil"]}
              selected={country}
              onSelect={setCountry}
              hasSearch={true}
            />
            <Dropdown
              options={["All Types", "Nature", "Wildlife", "Adventure"]}
              selected={type}
              onSelect={setType}
            />
          </div>

      {filtered.length > 0 ? (
        <div className="grid-container">
          {filtered.map(dest => (
            <div key={dest.id} className="dest-card">
              <div className="img-box">
                <img src={dest.image} alt={dest.title} />
                <span className="category-tag">{dest.category}</span>
              </div>
              <div className="info-box">
                <h3>{dest.title}</h3>
                <p>📍 {dest.location}</p>
                <p>{dest.description}</p>
              </div>
            </div>
          ))}
        </div>
      ) : (
            <div className="not-found">
              <img
                src="https://cdn-icons-png.flaticon.com/512/7486/7486744.png"
                alt="Not Found"
              />
              <h2>Oops! No adventures found.</h2>
              <p>Try adjusting your filters to find more destinations.</p>
                    <button onClick={() => {
                      setSeason("All Seasons");
                      setCountry("All Countries");
                      setType("All Types");
                    }}>
                Clear All Filters
              </button>
            </div>
          )}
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
  );
}

export default Recommendations;
