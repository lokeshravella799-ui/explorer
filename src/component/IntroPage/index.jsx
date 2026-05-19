import React, { useEffect, useRef } from "react";
import { Link } from "react-router";
import "./index.css";

const IntroPage = () => {
  const boxRefs = useRef([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("show");
          }
        });
      },
      { threshold: 0.15 }
    );

    boxRefs.current.forEach((el) => {
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const saveRef = (el) => {
    if (el && !boxRefs.current.includes(el)) {
      boxRefs.current.push(el);
    }
  };

  return (
    <div className="landing-page">

      {/* ===== HERO SECTION ===== */}
      <section className="hero">
        <div className="hero-bg">
          <img
            src="https://static.vecteezy.com/system/resources/thumbnails/049/855/347/small/nature-background-high-resolution-wallpaper-for-a-serene-and-stunning-view-photo.jpg"
            alt="Mountains"
          />
          <div className="hero-dark-layer" />
        </div>

        <nav className="top-nav">
          <div className="logo">
            <div className="logo-circle">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="10" />
                <path d="M9 12l2 2 4-4" />
              </svg>
            </div>
            <span>Explorer</span>
          </div>
          <div className="nav-buttons">
            <Link to="/login" className="nav-login">Login</Link>
            <Link to="/createaccount" className="nav-get-started">Get Started</Link>
          </div>
        </nav>

        <div className="hero-text">
          <span className="hero-badge">✦ Your Next Adventure Awaits</span>
          <h1>Discover the World's Most Beautiful Places</h1>
          <p>
            From untouched mountain peaks to hidden tropical paradises — explore
            curated destinations, plan trips effortlessly, and wander with confidence.
          </p>
          <div className="hero-buttons">
            <Link to="/login" className="btn-green">
              Start Exploring
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </Link>
            <a href="#features" className="btn-outline">
              See Features
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M6 9l6 6 6-6" />
              </svg>
            </a>
          </div>

          <div className="hero-stats">
            <div className="stat-item">
              <span className="stat-number">500+</span>
              <span className="stat-label">Destinations</span>
            </div>
            <div className="stat-line" />
            <div className="stat-item">
              <span className="stat-number">50K+</span>
              <span className="stat-label">Happy Travelers</span>
            </div>
            <div className="stat-line" />
            <div className="stat-item">
              <span className="stat-number">4.9</span>
              <span className="stat-label">★ Rating</span>
            </div>
          </div>
        </div>

        <div className="scroll-hint">
          <div className="scroll-mouse">
            <div className="scroll-dot" />
          </div>
          <span>Scroll to explore</span>
        </div>
      </section>

      {/* ===== PHOTO GALLERY (AUTO SCROLL) ===== */}
      <section className="gallery" ref={saveRef}>
        <div className="gallery-track">
          {[...Array(2)].map((_, setIndex) => (
            <div className="gallery-set" key={setIndex}>
              {[
                { src: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&q=80&w=600", name: "Patagonia" },
                { src: "https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&q=80&w=600", name: "Nepal" },
                { src: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&q=80&w=600", name: "Maldives" },
                { src: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&q=80&w=600", name: "Japan" },
                { src: "https://images.unsplash.com/photo-1526772662000-3f88f10405ff?auto=format&fit=crop&q=80&w=600", name: "Peru" },
                { src: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&q=80&w=600", name: "Yosemite" },
                { src: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&q=80&w=600", name: "Alps" },
              ].map((item, i) => (
                <div className="gallery-card" key={`${setIndex}-${i}`}>
                  <img src={item.src} alt={item.name} />
                  <div className="gallery-name">{item.name}</div>
                </div>
              ))}
            </div>
          ))}
        </div>
      </section>

      {/* ===== FEATURES ===== */}
      <section className="features" id="features" ref={saveRef}>
        <div className="section-heading">
          <span className="section-tag">WHY Explorer</span>
          <h2>Everything you need to explore the world</h2>
          <p>Powerful tools and curated experiences designed for modern travelers.</p>
        </div>

        <div className="features-grid">
          {[
            { icon: "🗺️", title: "Curated Destinations", text: "Hand-picked adventure spots across 14+ categories — from trekking in the Himalayas to diving in the Great Barrier Reef." },
            { icon: "🔍", title: "Smart Search", text: "Find exactly what you're looking for. Filter by category, country, or type of adventure in seconds." },
            { icon: "🤖", title: "AI Travel Assistant", text: "Get personalized recommendations, real-time images, and itinerary suggestions from our intelligent chatbot." },
            { icon: "🌍", title: "Country Deep-Dives", text: "Explore detailed country pages with the best local adventures, places, and insider tips." },
            { icon: "📱", title: "Fully Responsive", text: "Seamlessly browse on any device — desktop, tablet, or phone. Your adventures go wherever you go." },
            { icon: "⭐", title: "Ratings & Reviews", text: "See what other travelers recommend with ratings for every destination and experience." },
          ].map((item, i) => (
            <div className="feature-card" key={i}>
              <div className="feature-icon">{item.icon}</div>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ===== CREATIVE SHOWCASE ===== */}
      <section className="showcase" ref={saveRef}>
        <div className="showcase-inner">
          {/* Left Column */}
          <div className="showcase-left">
            <div className="showcase-img-tall" ref={saveRef}>
              <img src="https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&q=80&w=600" alt="Mountains" />
              <div className="showcase-glass-tag">
                <span className="showcase-tag-number">14+</span>
                <span className="showcase-tag-label">Categories</span>
              </div>
            </div>
            <div className="showcase-img-short" ref={saveRef}>
              <img src="https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&q=80&w=600" alt="Trekking" />
              <div className="showcase-glass-tag">
                <span className="showcase-tag-number">50K+</span>
                <span className="showcase-tag-label">Travelers</span>
              </div>
            </div>
          </div>

          {/* Center Column - Text */}
          <div className="showcase-center" ref={saveRef}>
            <span className="showcase-label">HOW IT WORKS</span>
            <h2 className="showcase-title">Your adventure, simplified.</h2>
            <div className="showcase-steps">
              <div className="showcase-step">
                <div className="step-num">01</div>
                <div>
                  <h4>Choose Your Vibe</h4>
                  <p>Pick from 14+ categories — trekking, wildlife, islands, waterfalls and more.</p>
                </div>
              </div>
              <div className="showcase-step">
                <div className="step-num">02</div>
                <div>
                  <h4>Explore Countries</h4>
                  <p>Dive deep into country pages with curated places, tips, and ratings.</p>
                </div>
              </div>
              <div className="showcase-step">
                <div className="step-num">03</div>
                <div>
                  <h4>Ask AI for Help</h4>
                  <p>Our smart chatbot builds itineraries and finds real destination photos for you.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column */}
          <div className="showcase-right">
            <div className="showcase-img-short" ref={saveRef}>
              <img src="https://images.unsplash.com/photo-1519046904884-53103b34b206?auto=format&fit=crop&q=80&w=600" alt="Beach" />
              <div className="showcase-glass-tag">
                <span className="showcase-tag-number">500+</span>
                <span className="showcase-tag-label">Destinations</span>
              </div>
            </div>
            <div className="showcase-img-tall" ref={saveRef}>
              <img src="https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&q=80&w=600" alt="Forest lake" />
              <div className="showcase-glass-tag">
                <span className="showcase-tag-number">4.9</span>
                <span className="showcase-tag-label">★ Rating</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== CATEGORIES ===== */}
      <section className="categories-dark" ref={saveRef}>
        <div className="section-heading-dark">
          <span className="section-tag-dark">EXPLORE CATEGORIES</span>
          <h2>What kind of adventure are you seeking?</h2>
          <p>Swipe through our curated adventure categories</p>
        </div>
        <div className="categories-scroll">
          {[
            { name: "Adventures", emoji: "🏔️", desc: "Thrilling experiences for the bold explorer", img: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&q=80&w=600" },
            { name: "Wildlife", emoji: "🦁", desc: "Encounter majestic animals in their natural habitat", img: "https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&q=80&w=600" },
            { name: "Trekking", emoji: "🥾", desc: "Conquer breathtaking trails across the globe", img: "https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&q=80&w=600" },
            { name: "Islands", emoji: "🏝️", desc: "Escape to paradise surrounded by crystal waters", img: "https://images.unsplash.com/photo-1519046904884-53103b34b206?auto=format&fit=crop&q=80&w=600" },
            { name: "Waterfalls", emoji: "💧", desc: "Witness nature's most powerful water displays", img: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&q=80&w=600" },
            { name: "Mountains", emoji: "⛰️", desc: "Stand atop the world's most stunning peaks", img: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&q=80&w=600" },
            { name: "Nature", emoji: "🌿", desc: "Immerse yourself in lush green landscapes", img: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&q=80&w=600" },
            { name: "Lakes", emoji: "🏞️", desc: "Discover serene lakes hidden in the wilderness", img: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&q=80&w=600" },
          ].map((item, i) => (
            <div className="cat-scroll-card" key={i} ref={saveRef}>
              <img src={item.img} alt={item.name} />
              <div className="cat-scroll-overlay">
                <span className="cat-scroll-emoji">{item.emoji}</span>
                <h3 className="cat-scroll-name">{item.name}</h3>
                <p className="cat-scroll-desc">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ===== REVIEWS ===== */}
      <section className="reviews" ref={saveRef}>
        <div className="section-heading">
          <span className="section-tag">TRAVELERS LOVE US</span>
          <h2>What our explorers say</h2>
        </div>
        <div className="reviews-grid">
          {[
            { text: "TravelX helped me plan the most incredible trip to Nepal. The AI assistant suggested hidden gems I never would have found!", name: "Priya S.", city: "Mumbai, India" },
            { text: "The curated destinations are absolutely stunning. Every recommendation was spot-on for our family adventure.", name: "James L.", city: "Sydney, Australia" },
            { text: "I love how easy it is to search by category. Found the perfect wildlife safari in minutes!", name: "Amara K.", city: "Nairobi, Kenya" },
          ].map((item, i) => (
            <div className="review-card" key={i} ref={saveRef}>
              <div className="review-stars">★★★★★</div>
              <p className="review-text">"{item.text}"</p>
              <div className="review-person">
                <div className="review-avatar">{item.name[0]}</div>
                <div>
                  <strong>{item.name}</strong>
                  <span>{item.city}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ===== BOTTOM CTA ===== */}
      <section className="bottom-cta" ref={saveRef}>
        <div className="bottom-cta-bg">
          <img
            src="https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&q=80&w=1920"
            alt="Mountain view"
          />
          <div className="bottom-cta-dark" />
        </div>
        <div className="bottom-cta-text">
          <h2>Ready to start your journey?</h2>
          <p>Join thousands of travelers discovering extraordinary destinations every day.</p>
          <Link to="/login" className="btn-green btn-big">
            Start Exploring Now
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </Link>
        </div>
      </section>

      {/* ===== FOOTER ===== */}
      <footer className="landing-footer">
        <div className="footer-inner">
          <div className="logo">
            <div className="logo-circle">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="10" />
                <path d="M9 12l2 2 4-4" />
              </svg>
            </div>
            <span>Explorer</span>
          </div>
          <p className="footer-text">© 2026 Explorer. Made with ❤️ for explorers everywhere.</p>
        </div>
      </footer>
    </div>
  );
};

export default IntroPage;
