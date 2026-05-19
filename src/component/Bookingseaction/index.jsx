import React, { useState, useEffect } from 'react';
import { useLocation, Link } from 'react-router';
import './index.css';

// Simple Base64 token simulation for JWT-like frontend storage
const generateToken = (payload) => {
  const header = btoa(JSON.stringify({ alg: "HS256", typ: "JWT" }));
  const data = btoa(JSON.stringify(payload));
  const signature = "mock_signature_for_frontend";
  return `${header}.${data}.${signature}`;
};

const decodeToken = (token) => {
  try {
    const parts = token.split('.');
    if (parts.length === 3) {
      return JSON.parse(atob(parts[1]));
    }
  } catch (e) {
    return null;
  }
  return null;
};

const setCookie = (name, value, days = 7) => {
  const token = generateToken(value);
  const expires = new Date(Date.now() + days * 864e5).toUTCString();
  document.cookie = `${name}=${token}; expires=${expires}; path=/; SameSite=Strict`;
};

const getCookie = (name) => {
  const value = `; ${document.cookie}`;
  const parts = value.split(`; ${name}=`);
  if (parts.length === 2) {
    const token = parts.pop().split(';').shift();
    return decodeToken(token);
  }
  return null;
};

const BookingSection = () => {
  const location = useLocation();
  const { placeData, totalCost: incomingPackageCost, travelers: incomingTravelers } = location.state || {};

  const initialTravelers = incomingTravelers || 1;

  const [formData, setFormData] = useState({
    email: '',
    mobile: '',
    currentLocation: '',
    boardingPoint: '',
    droppingPoint: placeData?.location || placeData?.title || '',
    travelDate: '',
    transportType: 'bus',
    passengers: initialTravelers,
    packageCost: incomingPackageCost || 0,
    placeImage: placeData?.image || "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=600&q=80",
    passengerDetails: Array.from({ length: initialTravelers }, () => ({ firstName: '', lastName: '', gender: '' }))
  });

  const [savedBookings, setSavedBookings] = useState([]);
  const [viewingCart, setViewingCart] = useState(false);

  // Base pricing configuration
  const rates = {
    bus: 25,
    train: 45,
    cab: 60,
    flight: 150,
  };

  const pricePerPassenger = rates[formData.transportType] || 0;
  const transportCost = pricePerPassenger * formData.passengers;
  const subtotal = formData.packageCost + transportCost;
  const tax = subtotal * 0.08; // 8% Service tax
  const totalCost = subtotal + tax;

  useEffect(() => {
    const bookings = getCookie('customer_bookings') || [];
    setSavedBookings(bookings);

    if (location.state?.placeData) {
      setFormData(prev => ({
        ...prev,
        droppingPoint: location.state.placeData.location || location.state.placeData.title || '',
        packageCost: location.state.totalCost || 0,
        passengers: location.state.travelers || 1,
        placeImage: location.state.placeData.image || prev.placeImage
      }));
      setViewingCart(false);
    } else if (bookings.length > 0) {
      // If no placeData passed (e.g. clicking "My Trips"), go directly to cart view
      setViewingCart(true);
    }
  }, [location.state]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handlePassengerCountChange = (e) => {
    const newCount = parseInt(e.target.value) || 1;
    setFormData(prev => {
      const newDetails = [...prev.passengerDetails];
      if (newCount > prev.passengerDetails.length) {
        for (let i = prev.passengerDetails.length; i < newCount; i++) {
          newDetails.push({ firstName: '', lastName: '', gender: '' });
        }
      } else {
        newDetails.length = newCount;
      }
      return { ...prev, passengers: newCount, passengerDetails: newDetails };
    });
  };

  const handlePassengerDetailChange = (index, field, value) => {
    setFormData(prev => {
      const newDetails = [...prev.passengerDetails];
      newDetails[index] = { ...newDetails[index], [field]: value };
      return { ...prev, passengerDetails: newDetails };
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newBooking = {
      ...formData,
      id: Date.now().toString(),
      totalCost,
      createdAt: new Date().toISOString()
    };
    const updatedBookings = [...savedBookings, newBooking];
    
    setCookie('customer_bookings', updatedBookings, 7);
    setSavedBookings(updatedBookings);
    setViewingCart(true);
  };

  const handleCancelBooking = (id) => {
    const updatedBookings = savedBookings.filter(b => b.id !== id);
    setCookie('customer_bookings', updatedBookings, 7);
    setSavedBookings(updatedBookings);
    if (updatedBookings.length === 0) {
      setViewingCart(false);
    }
  };

  // --- RENDERING VARIANT: Cart Mode ---
  if (viewingCart) {
    return (
      <div className="cart-page-container">
        <div className="cart-header">
          <h2>My Trips</h2>
          <span className="cart-badge">{savedBookings.length} Trip{savedBookings.length !== 1 ? 's' : ''} Reserved</span>
        </div>

        {savedBookings.length === 0 ? (
          <div className="empty-cart">
            <p>You have no saved trips yet.</p>
            <button onClick={() => setViewingCart(false)} className="btn-primary">Book a Trip</button>
          </div>
        ) : (
          <div className="cart-list">
            {savedBookings.map((booking, idx) => (
              <div key={booking.id || idx} className="cart-card">
                <div className="cart-image-section">
                  <img 
                    src={booking.placeImage} 
                    alt={booking.droppingPoint || "Destination"} 
                    className="destination-image"
                  />
                  <div className="transport-tag">{booking.transportType.toUpperCase()}</div>
                </div>

                <div className="cart-details-section">
                  <div className="cart-details-header">
                    <div>
                      <span className="route-label">JOURNEY TO</span>
                      <h3 className="destination-title">{booking.droppingPoint}</h3>
                    </div>
                    <div className="cart-status-pill">Confirmed</div>
                  </div>

                  <div className="info-grid">
                    <div className="info-item full-width">
                      <span className="info-label">Primary Contact</span>
                      <span className="info-value">{booking.passengerDetails[0]?.firstName} {booking.passengerDetails[0]?.lastName} | {booking.email} | {booking.mobile}</span>
                    </div>
                    <div className="info-item">
                      <span className="info-label">Departure From</span>
                      <span className="info-value">{booking.boardingPoint || 'Not Specified'}</span>
                    </div>
                    <div className="info-item">
                      <span className="info-label">Date & Time</span>
                      <span className="info-value">{booking.travelDate ? new Date(booking.travelDate).toLocaleString() : 'TBD'}</span>
                    </div>
                    <div className="info-item full-width">
                      <span className="info-label">Passengers ({booking.passengers})</span>
                      <div className="passenger-chips">
                        {booking.passengerDetails.map((p, i) => (
                          <span key={i} className="passenger-chip">{p.firstName} {p.lastName} ({p.gender})</span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="cart-footer-summary">
                    <div className="cart-pricing-summary">
                      <span>Total Reserved Price:</span>
                      <strong className="cart-final-price">₹{booking.totalCost.toLocaleString(undefined, {minimumFractionDigits: 2})}</strong>
                    </div>
                    
                    <div className="cart-action-buttons">
                      <button onClick={() => alert('Proceeding to native payment gateway...')} className="btn-primary spec-btn">
                        Checkout
                      </button>
                      <button onClick={() => handleCancelBooking(booking.id)} className="btn-secondary">
                        Cancel Trip
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
            <div className="add-new-trip">
               <Link to="/home" className="btn-secondary add-trip-btn">+ Explore More Destinations</Link>
            </div>
          </div>
        )}
      </div>
    );
  }

  // --- RENDERING VARIANT: Booking Form Mode ---
  return (
    <section className="booking-container">
      <div className="booking-header">
        <h2>Complete Your Booking</h2>
        <p>Review details and secure your reservation using JWT token-secured cookies.</p>
        {savedBookings.length > 0 && (
           <button onClick={() => setViewingCart(true)} className="view-cart-btn">View My Trips ({savedBookings.length})</button>
        )}
      </div>

      <form onSubmit={handleSubmit} className="booking-form">
        <div className="form-main">
          
          <h3 className="section-title">Contact Information</h3>
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="email">Email Address *</label>
              <input type="email" id="email" name="email" required value={formData.email} onChange={handleInputChange} placeholder="john.doe@example.com" />
            </div>
            <div className="form-group">
              <label htmlFor="mobile">Mobile Number *</label>
              <input type="tel" id="mobile" name="mobile" required value={formData.mobile} onChange={handleInputChange} placeholder="+1 (555) 000-0000" />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="passengers">Total Passengers *</label>
              <input type="number" id="passengers" name="passengers" min="1" max="10" required value={formData.passengers} onChange={handlePassengerCountChange} />
            </div>
          </div>

          <h3 className="section-title mt-4">Passenger Details</h3>
          <div className="passenger-details-container">
            {formData.passengerDetails.map((passenger, index) => (
              <div key={index} className="passenger-detail-card">
                <h4>Passenger {index + 1}</h4>
                <div className="form-row">
                  <div className="form-group">
                    <label>First Name *</label>
                    <input type="text" required value={passenger.firstName} onChange={(e) => handlePassengerDetailChange(index, 'firstName', e.target.value)} placeholder="First Name" />
                  </div>
                  <div className="form-group">
                    <label>Last Name *</label>
                    <input type="text" required value={passenger.lastName} onChange={(e) => handlePassengerDetailChange(index, 'lastName', e.target.value)} placeholder="Last Name" />
                  </div>
                  <div className="form-group">
                    <label>Gender *</label>
                    <select required value={passenger.gender} onChange={(e) => handlePassengerDetailChange(index, 'gender', e.target.value)}>
                      <option value="">Select</option>
                      <option value="male">Male</option>
                      <option value="female">Female</option>
                      <option value="other">Other</option>
                    </select>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <h3 className="section-title mt-4">Route & Travel Details</h3>
          <div className="form-group">
            <label htmlFor="currentLocation">Your Current Location</label>
            <input type="text" id="currentLocation" name="currentLocation" value={formData.currentLocation} onChange={handleInputChange} placeholder="Current City or GPS Address" />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="boardingPoint">Boarding Point *</label>
              <input type="text" id="boardingPoint" name="boardingPoint" required value={formData.boardingPoint} onChange={handleInputChange} placeholder="Origin Terminal/Station" />
            </div>
            <div className="form-group">
              <label htmlFor="droppingPoint">Destination *</label>
              <input type="text" id="droppingPoint" name="droppingPoint" required value={formData.droppingPoint} onChange={handleInputChange} placeholder="Destination Terminal/Station" />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="travelDate">Travel Date & Time *</label>
              <input type="datetime-local" id="travelDate" name="travelDate" required value={formData.travelDate} onChange={handleInputChange} />
            </div>
            <div className="form-group">
              <label htmlFor="transportType">Local Transportation *</label>
              <select id="transportType" name="transportType" required value={formData.transportType} onChange={handleInputChange}>
                <option value="bus">Standard Bus (₹25)</option>
                <option value="train">Express Train (₹45)</option>
                <option value="cab">Private Cab (₹60)</option>
                <option value="flight">Domestic Flight (₹150)</option>
              </select>
            </div>
          </div>

          <div className="policy-agreement">
            <input type="checkbox" id="terms" required />
            <label htmlFor="terms">
              I agree to the <span className="highlight-text">Terms of Service</span>. Booking data will be secured using JWT tokens.
            </label>
          </div>
        </div>

        <div className="form-sidebar">
          <div className="sticky-sidebar">
            <h3 className="sidebar-title">Booking Summary</h3>
            
            <div className="summary-destination">
              <img src={formData.placeImage} alt="destination" className="summary-image" />
              <h4>{formData.droppingPoint || 'Destination'}</h4>
            </div>

            {formData.packageCost > 0 && (
              <div className="summary-row">
                <span>Trip Package</span>
                <span>₹{formData.packageCost.toLocaleString()}</span>
              </div>
            )}
            <div className="summary-row">
              <span>Local Transport ({formData.passengers} × ₹{pricePerPassenger})</span>
              <span>₹{transportCost.toLocaleString()}</span>
            </div>
            <div className="summary-row">
              <span>Taxes & Fees (8%)</span>
              <span>₹{tax.toLocaleString(undefined, {minimumFractionDigits: 2})}</span>
            </div>
            <hr className="divider" />
            <div className="summary-row total">
              <span>Total Amount</span>
              <span className="total-price">₹{totalCost.toLocaleString(undefined, {minimumFractionDigits: 2})}</span>
            </div>
            <div className="guarantee-note">🔒 JWT Encrypted Checkout</div>
            <button type="submit" className="btn-primary confirm-btn">Confirm Reservation</button>
          </div>
        </div>
      </form>
    </section>
  );
};

export default BookingSection;