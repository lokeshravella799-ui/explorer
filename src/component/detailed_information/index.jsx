import { useState } from "react";
import { useParams, useLocation, Link } from "react-router";
import "./index.css";
import Cookies from "js-cookie";
import BookingSection from "../Bookingseaction";

// --- HOME DESTINATIONS ---
const homeDestinations = [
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

// --- DATA ---
const DESTINATION = {
  name: "Maafushi Island",
  country: "MALDIVES",
  tagline: "Crystal lagoons & coral reefs",
  about:
    "Maafushi is one of the most popular local islands in the Maldives, famed for its powder-white sand beaches, vibrant house reefs, and easy access to sandbanks and dive sites.",
  bestTime: "November to April (dry season, calm seas)",
  basePrice: 65000,
  mapSrc:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3956.123!2d73.471!3d3.9438!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3b3c5b71f2a2a2a1%3A0x1234567890abcdef!2sMaafushi%2C%20Maldives!5e0!3m2!1sen!2sus!4v1234567890",
  heroImage:
    "https://www.pexels.com/download/video/19096683/",
  refImages: [
    "https://images.unsplash.com/photo-1590523277543-a94d2e4eb00b?w=800&q=80",
    "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?w=400&q=80",
    "https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=400&q=80",
    "https://images.unsplash.com/photo-1583212292454-1fe6229603b7?w=400&q=80",
    "https://images.unsplash.com/photo-1559494007-9f5847c49d94?w=400&q=80",
  ],
  transport: [
    { icon: "✈️", label: "Plane", desc: "Fly to Velana Intl. Airport (MLE)", time: "Varies by origin", cost: "₹30,000 – ₹90,000", available: true },
    { icon: "🚢", label: "Boat", desc: "Public ferry or speedboat from Malé", time: "30 min – 1.5 hr", cost: "₹150 – ₹2,500", available: true },
    { icon: "🚂", label: "Train", desc: "Not available – island nation", time: null, cost: null, available: false },
    { icon: "🚌", label: "Bus", desc: "Not available – island nation", time: null, cost: null, available: false },
  ],
};

const BOOKINGS = {
  stay: [
    { id: "standard_hotel", label: "Standard Hotel (per night)", price: 7000, defaultOn: true },
    { id: "luxury_hotel", label: "Luxury Hotel (per night)", price: 22000, defaultOn: false },
  ],
  travel: [
    { id: "flight", label: "Round-trip Flight", price: 35000, defaultOn: false },
    { id: "train", label: "Train Tickets", price: 4500, defaultOn: false },
    { id: "bus", label: "Bus / Coach Tickets", price: 1800, defaultOn: false },
  ],
  experience: [
    { id: "guide", label: "Local Guide (full day)", price: 4500, defaultOn: false },
    { id: "adventure", label: "Adventure Activities Pass", price: 9000, defaultOn: false },
  ],
  food: [
    { id: "meal_basic", label: "Meal Plan – Basic", price: 1800, defaultOn: false },
    { id: "meal_premium", label: "Meal Plan – Premium (fine dining)", price: 5500, defaultOn: false },
    { id: "insurance", label: "Travel Insurance", price: 2500, defaultOn: false },
  ],
};

// ---- HELPERS ----
const detailedinformation = () => {
  
function buildInitialToggles() {
  const t = {};
  Object.values(BOOKINGS).forEach((group) =>
    group.forEach((item) => (t[item.id] = item.defaultOn))
  );
  return t;
}

function calcTotal(travelers, toggles) {
  let per = DESTINATION.basePrice;
  Object.values(BOOKINGS).forEach((group) => {
    group.forEach((item) => {
      if (toggles[item.id]) per += item.price;
    });
  });
  return { per, total: per * travelers };
}

function getSummaryLines(toggles) {
  const lines = [{ label: "Base (Maafushi Island)", price: DESTINATION.basePrice, sign: "" }];
  Object.values(BOOKINGS).forEach((group) =>
    group.forEach((item) => {
      if (toggles[item.id]) lines.push({ label: item.label, price: item.price, sign: "+" });
    })
  );
  return lines;
}

// ---- SUB-COMPONENTS ----

function Toggle({ checked, onChange }) {
  return (
    <button
      className={`toggle ${checked ? "toggle--on" : ""}`}
      onClick={() => onChange(!checked)}
      aria-pressed={checked}
    >
      <span className="toggle__thumb" />
    </button>
  );
}

function BookingPanel({ travelers, setTravelers, toggles, setToggles, tab, setTab }) {
  const { per, total } = calcTotal(travelers, toggles);
  const summaryLines = getSummaryLines(toggles);

  const handleToggle = (id, val) => setToggles((prev) => ({ ...prev, [id]: val }));

  return (
    <div className="booking-panel">
      {/* Green header */}
      <div className="booking-panel__header">
        <p className="booking-panel__est-label">ESTIMATED TOTAL</p>
        <p className="booking-panel__price">
          ₹{total.toLocaleString()} <span className="booking-panel__per-trip">/ trip</span>
        </p>
        <div className="booking-panel__travelers">
          <span>Travelers</span>
          <div className="traveler-counter">
            <button onClick={() => setTravelers((t) => Math.max(1, t - 1))}>−</button>
            <span>{travelers}</span>
            <button onClick={() => setTravelers((t) => t + 1)}>+</button>
          </div>
        </div>
      </div>

      {/* Tab switcher */}
      <div className="booking-panel__body">
        <div className="tab-switcher">
          <button
            className={`tab-btn ${tab === "bookings" ? "tab-btn--active" : ""}`}
            onClick={() => setTab("bookings")}
          >
            Bookings
          </button>
          <button
            className={`tab-btn ${tab === "summary" ? "tab-btn--active" : ""}`}
            onClick={() => setTab("summary")}
          >
            Summary
          </button>
        </div>

        {tab === "summary" ? (
          <div className="summary-list">
            {summaryLines.map((line) => (
              <div key={line.label} className="summary-row">
                <span>{line.label}</span>
                <span>{line.sign}₹{line.price.toLocaleString()}</span>
              </div>
            ))}
            <div className="summary-row summary-row--per">
              <span>Per person</span>
              <span>₹{per.toLocaleString()}</span>
            </div>
            <div className="summary-row summary-row--total">
              <span>Total × {travelers}</span>
              <span>₹{total.toLocaleString()}</span>
            </div>
          </div>
        ) : (
          <div className="bookings-list">
            {[
              { key: "stay", label: "STAY" },
              { key: "travel", label: "TRAVEL" },
              { key: "experience", label: "EXPERIENCE" },
              { key: "food", label: "FOOD & EXTRAS" },
            ].map(({ key, label }) => (
              <div key={key} className="booking-group">
                <p className="booking-group__label">{label}</p>
                {BOOKINGS[key].map((item) => (
                  <div key={item.id} className="booking-item">
                    <div>
                      <p className="booking-item__name">{item.label}</p>
                      <p className="booking-item__price">+₹{item.price.toLocaleString()}</p>
                    </div>
                    <Toggle
                      checked={toggles[item.id]}
                      onChange={(v) => handleToggle(item.id, v)}
                    />
                  </div>
                ))}
              </div>
            ))}
          </div>
        )}

        <Link 
          to="/bookingsection" 
          state={{ placeData, totalCost: total, travelers }} 
          className="book-btn"
        >
          🛍 Book Now · ₹{total.toLocaleString()}
        </Link>
        <button className="save-btn">♡ Save trip</button>
        <p className="secure-note">✦ Stripe secured · Cancel anytime</p>
      </div>
    </div>
  );
}

// ---- MAIN APP ----

  const { id } = useParams();
  const location = useLocation();
  const passedData = location.state;
  const placeData = passedData || homeDestinations.find(place => place.id === parseInt(id)) || homeDestinations[0];
  
  const [travelers, setTravelers] = useState(1);
  const [toggles, setToggles] = useState(buildInitialToggles);
  const [tab, setTab] = useState("summary");
  const [saved, setSaved] = useState(false);

  return (
    <div className="wanderly-app">
      {/* NAV */}
      <nav className="nav">
        <div className="nav__logo">
          <span className="nav__logo-icon">🌿</span>
          <span className="nav__logo-text"><Link to="/Home">Explorer</Link></span>
        </div>
        <div className="nav__links">
          <Link to="/home">Explore</Link>
          <Link to="/bookingsection">My Trips</Link>
        </div>
        <div className="nav__user">
          <span className="nav__avatar">👤</span>
          <span>{Cookies.get("userFirstName") || "User"}</span>
        </div>
      </nav>

      {/* HERO */}
      <div className="hero">
        <video 
          className="hero__video" 
          autoPlay 
          loop 
          muted 
          playsInline
        >
          <source src="https://www.pexels.com/download/video/19096683/" type="video/mp4" />
        </video>
        <div className="hero__overlay" />
        <div className="hero__content">
          <a href="/Home" className="hero__back">← Back to destinations</a>
          <p className="hero__country">
            <span className="hero__flag">🌍</span> {placeData.category}
          </p>
          <h1 className="hero__title">{placeData.title}</h1>
          <p className="hero__tagline">{placeData.location}</p>
        </div>
      </div>

      {/* PAGE BODY */}
      <div className="page-body">
        <div className="page-main">

          {/* ABOUT */}
          <section className="section-card">
            <p className="section-label">ABOUT</p>
            <h2 className="section-title">Overview</h2>
            <p className="section-text">{placeData.description}</p>
            <div style={{ marginTop: "1rem", display: "flex", gap: "2rem" }}>
              <div>
                <p style={{ fontSize: "0.9rem", color: "#666" }}>Rating</p>
                <p style={{ fontSize: "1.5rem", fontWeight: "bold" }}>{placeData.rating} ★</p>
              </div>
              <div>
                <p style={{ fontSize: "0.9rem", color: "#666" }}>Places to Visit</p>
                <p style={{ fontSize: "1.5rem", fontWeight: "bold" }}>{placeData.places}</p>
              </div>
            </div>
          </section>

          {/* PLAN YOUR VISIT */}
          <section className="section-card plan-visit-section">
            <h2 className="section-title plan-visit-header">
              <span className="plan-visit-icon">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path></svg>
              </span>
              Plan Your Visit
            </h2>
            <div className="plan-grid">
              {/* Card 1: Blue */}
              <a href={`https://maps.google.com/?q=${encodeURIComponent(placeData.location)}`} target="_blank" rel="noreferrer" className="plan-card plan-card--blue">
                <div className="plan-card__icon">
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16"><path d="M8 0a8 8 0 1 0 0 16A8 8 0 0 0 8 0M2.04 4.326l10.88 4.08a.5.5 0 0 1 .168.905l-3.21 1.926-1.926 3.21a.5.5 0 0 1-.905-.168L3.04 3.445a.5.5 0 0 1 .632-.632z"/></svg>
                </div>
                <h3>Get Directions</h3>
                <p>Navigate to this location</p>
              </a>

              {/* Card 2: Green */}
              <div className="plan-card plan-card--green">
                <div className="plan-card__icon">
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16"><path d="M0 6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2h-1v1a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1v-1H2a2 2 0 0 1-2-2V6zm2-1a1 1 0 0 0-1 1v3a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V6a1 1 0 0 0-1-1H2zm2 5h8v2H4v-2zM4.5 9a.5.5 0 1 0 0-1 .5.5 0 0 0 0 1zm7 0a.5.5 0 1 0 0-1 .5.5 0 0 0 0 1z"/></svg>
                </div>
                <h3>Train Tickets</h3>
                <p>Book train travel</p>
              </div>

              {/* Card 3: Orange */}
              <div className="plan-card plan-card--orange">
                <div className="plan-card__icon">
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16"><path d="M0 4a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2h-1v1a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1v-1H2a2 2 0 0 1-2-2V4zm2-1a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V4a1 1 0 0 0-1-1H2zm2 6h8v2H4v-2zM4.5 8a.5.5 0 1 0 0-1 .5.5 0 0 0 0 1zm7 0a.5.5 0 1 0 0-1 .5.5 0 0 0 0 1z"/></svg>
                </div>
                <h3>Bus Tickets</h3>
                <p>Find bus routes</p>
              </div>

              {/* Card 4: Purple */}
              <div className="plan-card plan-card--purple">
                <div className="plan-card__icon">
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16"><path d="M3 0a1 1 0 0 0-1 1v14a1 1 0 0 0 1 1h3v-3.5a.5.5 0 0 1 .5-.5h3a.5.5 0 0 1 .5.5V16h3a1 1 0 0 0 1-1V1a1 1 0 0 0-1-1H3Zm1 2.5a.5.5 0 0 1 .5-.5h1a.5.5 0 0 1 .5.5v1a.5.5 0 0 1-.5.5h-1a.5.5 0 0 1-.5-.5v-1Zm3 0a.5.5 0 0 1 .5-.5h1a.5.5 0 0 1 .5.5v1a.5.5 0 0 1-.5.5h-1a.5.5 0 0 1-.5-.5v-1Zm3.5-.5h1a.5.5 0 0 1 .5.5v1a.5.5 0 0 1-.5.5h-1a.5.5 0 0 1-.5-.5v-1a.5.5 0 0 1 .5-.5ZM4 5.5a.5.5 0 0 1 .5-.5h1a.5.5 0 0 1 .5.5v1a.5.5 0 0 1-.5.5h-1a.5.5 0 0 1-.5-.5v-1Zm3 0a.5.5 0 0 1 .5-.5h1a.5.5 0 0 1 .5.5v1a.5.5 0 0 1-.5.5h-1a.5.5 0 0 1-.5-.5v-1Zm3.5-.5h1a.5.5 0 0 1 .5.5v1a.5.5 0 0 1-.5.5h-1a.5.5 0 0 1-.5-.5v-1a.5.5 0 0 1 .5-.5ZM4 8.5a.5.5 0 0 1 .5-.5h1a.5.5 0 0 1 .5.5v1a.5.5 0 0 1-.5.5h-1a.5.5 0 0 1-.5-.5v-1Zm3 0a.5.5 0 0 1 .5-.5h1a.5.5 0 0 1 .5.5v1a.5.5 0 0 1-.5.5h-1a.5.5 0 0 1-.5-.5v-1Zm3.5-.5h1a.5.5 0 0 1 .5.5v1a.5.5 0 0 1-.5.5h-1a.5.5 0 0 1-.5-.5v-1a.5.5 0 0 1 .5-.5Zm-6 3a.5.5 0 0 1 .5-.5h1a.5.5 0 0 1 .5.5v1a.5.5 0 0 1-.5.5h-1a.5.5 0 0 1-.5-.5v-1Zm3 0a.5.5 0 0 1 .5-.5h1a.5.5 0 0 1 .5.5v1a.5.5 0 0 1-.5.5h-1a.5.5 0 0 1-.5-.5v-1Zm3.5-.5h1a.5.5 0 0 1 .5.5v1a.5.5 0 0 1-.5.5h-1a.5.5 0 0 1-.5-.5v-1a.5.5 0 0 1 .5-.5Z"/></svg>
                </div>
                <h3>Hotel Booking</h3>
                <p>Find nearby stays</p>
              </div>

              {/* Card 5: Pink */}
              <div className="plan-card plan-card--pink">
                <div className="plan-card__icon">
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16"><path d="M8 8a3 3 0 1 0 0-6 3 3 0 0 0 0 6Zm2-3a2 2 0 1 1-4 0 2 2 0 0 1 4 0Zm4 8c0 1-1 1-1 1H3s-1 0-1-1 1-4 6-4 6 3 6 4Zm-1-.004c-.001-.246-.154-.986-.832-1.664C11.516 10.68 10.289 10 8 10c-2.29 0-3.516.68-4.168 1.332-.678.678-.83 1.418-.832 1.664h10Z"/></svg>
                </div>
                <h3>Guide Details</h3>
                <p>Book local guides</p>
              </div>

              {/* Card 6: Teal */}
              <div className="plan-card plan-card--teal">
                <div className="plan-card__icon">
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16"><path d="M15 12a1 1 0 0 1-1 1H2a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1h1.172a3 3 0 0 0 2.12-.879l.83-.828A1 1 0 0 1 6.827 3h2.344a1 1 0 0 1 .707.293l.828.828A3 3 0 0 0 12.828 5H14a1 1 0 0 1 1 1v6zM2 4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2h-1.172a2 2 0 0 1-1.414-.586l-.828-.828A2 2 0 0 0 9.172 2H6.828a2 2 0 0 0-1.414.586l-.828.828A2 2 0 0 1 3.172 4H2z"/><path d="M8 11a2.5 2.5 0 1 1 0-5 2.5 2.5 0 0 1 0 5zm0 1a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7zM3 6.5a.5.5 0 1 1-1 0 .5.5 0 0 1 1 0z"/></svg>
                </div>
                <h3>Photo Tours</h3>
                <p>Photography experiences</p>
              </div>
            </div>
          </section>

          {/* GETTING THERE */}
          <section className="section-card">
            <p className="section-label">GETTING THERE</p>
            <h2 className="section-title">How to reach</h2>
            <div className="transport-grid">
              {DESTINATION.transport.map((t) => (
                <div key={t.label} className={`transport-card ${!t.available ? "transport-card--disabled" : ""}`}>
                  <div className="transport-card__header">
                    <span className="transport-icon">{t.icon}</span>
                    <span className="transport-label">{t.label}</span>
                  </div>
                  <p className="transport-desc">{t.desc}</p>
                  {t.available && (
                    <div className="transport-meta">
                      <span>🕐 {t.time}</span>
                      <span>🔥 {t.cost}</span>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </section>

          {/* REFERENCE IMAGES */}
          <section className="section-card">
            <h2 className="section-title">Reference images</h2>
            <div className="ref-images">
              <img src={placeData.image} alt={placeData.title} className="ref-img ref-img--large" />
              <div className="ref-images__col">
                <img src={DESTINATION.refImages[1]} alt="Island aerial" className="ref-img" />
                <img src={DESTINATION.refImages[2]} alt="Seaplane" className="ref-img" />
              </div>
              <img src={DESTINATION.refImages[3]} alt="Coral reef" className="ref-img ref-img--tall" />
              <img src={DESTINATION.refImages[4]} alt="Beach" className="ref-img ref-img--tall" />
            </div>
          </section>

          {/* BEST TIME */}
          <section className="best-time-card">
            <span className="best-time-icon">📅</span>
            <div>
              <p className="best-time-label">BEST TIME TO VISIT</p>
              <p className="best-time-value">{DESTINATION.bestTime}</p>
            </div>
          </section>

          {/* MAP */}
          <section className="section-card">
            <p className="section-label">LOCATION</p>
            <h2 className="section-title">
              On the map{" "}
              <a
                href={`https://maps.google.com/?q=${placeData.location}`}
                target="_blank"
                rel="noreferrer"
                className="directions-link"
              >
                Get directions ↗
              </a>
            </h2>
            <div className="map-container">
              <iframe
                title={placeData.title + " Map"}
                src={`https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15!2d0!3d0!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2s${encodeURIComponent(placeData.location)}!5e0!3m2!1sen!2sus!4v1683900000000!5m2!1sen!2sus`}
                width="100%"
                height="380"
                style={{ border: 0, borderRadius: "12px" }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </section>

        </div>

        {/* SIDEBAR */}
        <aside className="page-sidebar">
          <BookingPanel
            travelers={travelers}
            setTravelers={setTravelers}
            toggles={toggles}
            setToggles={setToggles}
            tab={tab}
            setTab={setTab}
          />
        </aside>
      </div>

      <footer className="footer">
        <p>© 2026 Explorer · Made with ❤️</p>
      </footer>
    </div>
    )};

export default detailedinformation;