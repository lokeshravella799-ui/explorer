import React, { useEffect } from 'react';
import Navbar from '../Navbar';
import './index.css';

const AboutUs = () => {
    // Scroll to top on mount
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    const scrollToMission = () => {
        document.getElementById('mission').scrollIntoView({ behavior: 'smooth' });
    };

    return (
        <div className="about-page-container">
            <Navbar />
            
            {/* HERO SECTION */}
            <section className="about-hero">
                <div className="about-hero-overlay"></div>
                <div className="about-hero-content">
                    <span className="badge glass-badge">EST. 2015</span>
                    <h1 className="about-title">
                        Green <span>Life</span> Explorer
                    </h1>
                    <p className="about-subtitle">
                        Discovering the untamed beauty of our planet, one expedition at a time.
                    </p>
                    <button className="primary-btn" onClick={scrollToMission}>
                        Start Exploring
                        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="currentColor" viewBox="0 0 16 16">
                            <path fillRule="evenodd" d="M1.646 4.646a.5.5 0 0 1 .708 0L8 10.293l5.646-5.647a.5.5 0 0 1 .708.708l-6 6a.5.5 0 0 1-.708 0l-6-6a.5.5 0 0 1 0-.708z"/>
                        </svg>
                    </button>
                </div>
            </section>

            {/* MISSION SECTION */}
            <section id="mission" className="mission-section">
                <div className="section-header">
                    <h2 className="section-title">Bridging the gap between <b>humanity</b> and <b>Nature</b></h2>
                    <p className="section-desc">Our core pillars drive every adventure we undertake.</p>
                </div>

                <div className="mission-grid">
                    <div className="mission-card">
                        <div className="icon-wrapper">
                           <span className="emoji-icon">🍃</span>
                        </div>
                        <h3>Conservation</h3>
                        <p>Protecting endangered species through hands-on education and global action.</p>
                    </div>
                    <div className="mission-card">
                        <div className="icon-wrapper">
                            <span className="emoji-icon">📸</span>
                        </div>
                        <h3>Documentation</h3>
                        <p>Capturing raw, unfiltered moments of wild behavior for the world to see.</p>
                    </div>
                    <div className="mission-card">
                        <div className="icon-wrapper">
                            <span className="emoji-icon">🌍</span>
                        </div>
                        <h3>Exploration</h3>
                        <p>Venturing into remote corners of Earth to discover the unknown.</p>
                    </div>
                    <div className="mission-card">
                        <div className="icon-wrapper">
                            <span className="emoji-icon">💚</span>
                        </div>
                        <h3>Passion</h3>
                        <p>Driven by an unwavering love and respect for Mother Nature.</p>
                    </div>
                </div>
            </section>

            {/* STATS SECTION */}
            <section className="stats-section">
                <div className="stats-container">
                    <div className="stat-card glass-card">
                        <h2 className="stat-number">150+</h2>
                        <p>Expeditions</p>
                    </div>
                    <div className="stat-card glass-card">
                        <h2 className="stat-number">65</h2>
                        <p>Countries</p>
                    </div>
                    <div className="stat-card glass-card">
                        <h2 className="stat-number">2.5M</h2>
                        <p>Photos Taken</p>
                    </div>
                    <div className="stat-card glass-card">
                        <h2 className="stat-number">450+</h2>
                        <p>Species Saved</p>
                    </div>
                </div>
            </section>

            {/* TEAM SECTION */}
            <section className="team-section">
                <div className="section-header">
                    <span className="team-badge">THE EXPLORERS</span>
                    <h2 className="section-title">Meet Our <span className="highlight-text">Team</span></h2>
                </div>
                
                <div className="team-grid">
                    {[
                        { name: 'R.Manikanta', role: 'Founder', img: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=400&q=80' },
                        { name: 'R.Anil Kumar', role: 'Co-Founder', img: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=400&q=80' },
                        { name: 'R.Lokesh', role: 'Developer', img: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=400&q=80' },
                        { name: 'R.Chathwik', role: 'Executive', img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80' },
                        { name: 'R.Shishira', role: 'Researcher', img: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=400&q=80' }
                    ].map((member, index) => (
                        <div className="team-card" key={index}>
                            <div className="member-image-wrapper">
                                <img src={member.img} alt={member.name} className="member-img" />
                                <div className="member-social-overlay">
                                    <span>In</span>
                                    <span>Tw</span>
                                </div>
                            </div>
                            <div className="member-info">
                                <h3>{member.name}</h3>
                                <span>{member.role}</span>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* CONTACT & FEEDBACK SECTION */}
            <section className="contact-section">
                <div className="contact-container">
                    <div className="contact-info">
                        <h2>Get In Touch</h2>
                        <p>Whether you have questions about our expeditions or want to collaborate on conservation efforts, we're here to listen.</p>
                        
                        <div className="info-list">
                            <div className="info-item">
                                <span className="info-icon">📧</span>
                                <div>
                                    <label>Email Us</label>
                                    <strong>hello@wildlifeexplorer.com</strong>
                                </div>
                            </div>
                            <div className="info-item">
                                <span className="info-icon">📞</span>
                                <div>
                                    <label>Call Us</label>
                                    <strong>+1 (555) 123-4567</strong>
                                </div>
                            </div>
                            <div className="info-item">
                                <span className="info-icon">📍</span>
                                <div>
                                    <label>Visit Us</label>
                                    <strong>123 Safari Lane, Kenya</strong>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="feedback-form-container">
                        <h3>Send Us a Message</h3>
                        <form 
                            className="feedback-form" 
                            onSubmit={async (e) => {
                                e.preventDefault();
                                
                                const formData = new FormData(e.target);
                                // Replace this with your Web3Forms Access Key
                                formData.append("access_key", "YOUR_ACCESS_KEY_HERE"); 

                                const object = Object.fromEntries(formData);
                                const json = JSON.stringify(object);

                                try {
                                    const response = await fetch("https://api.web3forms.com/submit", {
                                        method: "POST",
                                        headers: {
                                            "Content-Type": "application/json",
                                            Accept: "application/json"
                                        },
                                        body: json
                                    });

                                    const result = await response.json();
                                    
                                    if (response.status === 200) {
                                        alert("Message sent successfully! We will get back to you shortly.");
                                        e.target.reset();
                                    } else {
                                        console.log(result);
                                        alert("There was an issue sending your message. Please try again.");
                                    }
                                } catch (error) {
                                    console.error(error);
                                    alert("Something went wrong!");
                                }
                            }}
                        >
                            {/* Web3Forms settings */}
                            <input type="hidden" name="subject" value="New Contact from Website" />
                            <input type="checkbox" name="botcheck" className="hidden" style={{ display: 'none' }} />
                            
                            <div className="form-group-row">
                                <div className="form-group">
                                    <label>Full Name</label>
                                    <input type="text" name="name" style={{color:'black'}} placeholder="Mahadev" required />
                                </div>
                                <div className="form-group">
                                    <label>Email Address</label>
                                    <input type="email" name="email" style={{color:'black'}} placeholder="mahadev@example.com" required />
                                </div>
                            </div>
                            <div className="form-group">
                                <label>Subject</label>
                                <input type="text" style={{color:'black'}} name="user_subject" placeholder="How can we help?" required />
                            </div>
                            <div className="form-group">
                                <label>Your Message</label>
                                <textarea name="message" style={{color:'black'}} rows="4" placeholder="Share your thoughts..." required></textarea>
                            </div>
                            <button type="submit" className="submit-btn">Send Message</button>
                        </form>
                    </div>
                </div>
            </section>

            {/* FOOTER */}
            <footer className="about-footer">
                <div className="footer-content">
                    <div className="footer-brand">
                        <h2>🌿 The Explores</h2>
                        <p>Dedicated to exploring, documenting, and protecting Earth's wildlife since 2015.</p>
                    </div>
                    <div className="footer-links">
                        <div className="link-group">
                            <h4>Explore</h4>
                            <a href="#expeditions">Expeditions</a>
                            <a href="#gallery">Gallery</a>
                        </div>
                        <div className="link-group">
                            <h4>Company</h4>
                            <a href="#about">About Us</a>
                            <a href="#team">Our Team</a>
                        </div>
                        <div className="link-group">
                            <h4>Support</h4>
                            <a href="#contact">Contact</a>
                            <a href="#faq">FAQ</a>
                        </div>
                    </div>
                </div>
                <div className="footer-bottom">
                    <p>&copy; {new Date().getFullYear()} WildLife Explorer. All rights reserved.</p>
                    <p>Made with ❤️ for wildlife.</p>
                </div>
            </footer>
        </div>
    );
};

export default AboutUs;
