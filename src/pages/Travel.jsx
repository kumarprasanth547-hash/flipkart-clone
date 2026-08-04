import { useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import PaymentModal from "../components/PaymentModal";
import { useCart } from "../context/CartContext";
import "./Travel.css";

function Travel() {
  const { showToast } = useCart();
  const [tripType, setTripType] = useState("one-way");
  const [fromCity, setFromCity] = useState("New Delhi (DEL)");
  const [toCity, setToCity] = useState("Mumbai (BOM)");
  const [departDate, setDepartDate] = useState("2026-08-15");
  const [passengers, setPassengers] = useState("1 Traveler, Economy");
  const [hasSearched, setHasSearched] = useState(true);

  const [selectedFlight, setSelectedFlight] = useState(null);
  const [isPaymentOpen, setIsPaymentOpen] = useState(false);

  const sampleFlights = [
    {
      id: "fl-101",
      airline: "IndiGo",
      flightNo: "6E-2041",
      title: "IndiGo 6E-2041 (DEL ➔ BOM)",
      logo: "✈️",
      departTime: "06:00 AM",
      departCity: "DEL",
      arrivalTime: "08:15 AM",
      arrivalCity: "BOM",
      duration: "2h 15m",
      stops: "Non-stop",
      price: 4499,
      originalPrice: 5999,
      discount: "25% OFF"
    },
    {
      id: "fl-102",
      airline: "Air India",
      flightNo: "AI-805",
      title: "Air India AI-805 (DEL ➔ BOM)",
      logo: "🔴",
      departTime: "09:30 AM",
      departCity: "DEL",
      arrivalTime: "11:50 AM",
      arrivalCity: "BOM",
      duration: "2h 20m",
      stops: "Non-stop",
      price: 5299,
      originalPrice: 6500,
      discount: "18% OFF"
    },
    {
      id: "fl-103",
      airline: "Vistara",
      flightNo: "UK-995",
      title: "Vistara UK-995 (DEL ➔ BOM)",
      logo: "💜",
      departTime: "02:15 PM",
      departCity: "DEL",
      arrivalTime: "04:30 PM",
      arrivalCity: "BOM",
      duration: "2h 15m",
      stops: "Non-stop",
      price: 5899,
      originalPrice: 7200,
      discount: "18% OFF"
    },
    {
      id: "fl-104",
      airline: "Akasa Air",
      flightNo: "QP-1102",
      title: "Akasa Air QP-1102 (DEL ➔ BOM)",
      logo: "🟠",
      departTime: "07:45 PM",
      departCity: "DEL",
      arrivalTime: "10:00 PM",
      arrivalCity: "BOM",
      duration: "2h 15m",
      stops: "Non-stop",
      price: 4199,
      originalPrice: 5499,
      discount: "23% OFF"
    }
  ];

  const handleSearch = (e) => {
    e.preventDefault();
    setHasSearched(true);
    showToast(`Searching flights from ${fromCity} to ${toCity}... ✈️`);
  };

  const handleBookFlightClick = (flight) => {
    setSelectedFlight(flight);
    setIsPaymentOpen(true);
  };

  const handlePaymentSuccess = (bookingId) => {
    showToast(`🎉 Flight Booking ${bookingId} confirmed!`);
  };

  return (
    <div className="travel-page">
      <Navbar />

      {/* TRAVEL HERO CONTAINER */}
      <div className="travel-hero">
        <div className="travel-hero-content">
          <div className="travel-header-title">
            <h1>Flipkart Travel — Flight Tickets at Guaranteed Lowest Prices ✈️</h1>
            <p>Zero Convenience Fee | Instant Refund on Cancellation</p>
          </div>

          {/* FLIGHT SEARCH CARD */}
          <div className="flight-search-card">
            <div className="trip-type-selector">
              <label className={`trip-radio ${tripType === "one-way" ? "active" : ""}`}>
                <input
                  type="radio"
                  name="tripType"
                  value="one-way"
                  checked={tripType === "one-way"}
                  onChange={() => setTripType("one-way")}
                />
                One Way
              </label>

              <label className={`trip-radio ${tripType === "round-trip" ? "active" : ""}`}>
                <input
                  type="radio"
                  name="tripType"
                  value="round-trip"
                  checked={tripType === "round-trip"}
                  onChange={() => setTripType("round-trip")}
                />
                Round Trip
              </label>
            </div>

            <form className="flight-form" onSubmit={handleSearch}>
              <div className="form-group">
                <label>FROM</label>
                <select
                  value={fromCity}
                  onChange={(e) => setFromCity(e.target.value)}
                  className="travel-input"
                >
                  <option value="New Delhi (DEL)">New Delhi (DEL)</option>
                  <option value="Mumbai (BOM)">Mumbai (BOM)</option>
                  <option value="Bengaluru (BLR)">Bengaluru (BLR)</option>
                  <option value="Goa (GOI)">Goa (GOI)</option>
                  <option value="Chennai (MAA)">Chennai (MAA)</option>
                </select>
              </div>

              <div className="form-group">
                <label>TO</label>
                <select
                  value={toCity}
                  onChange={(e) => setToCity(e.target.value)}
                  className="travel-input"
                >
                  <option value="Mumbai (BOM)">Mumbai (BOM)</option>
                  <option value="New Delhi (DEL)">New Delhi (DEL)</option>
                  <option value="Bengaluru (BLR)">Bengaluru (BLR)</option>
                  <option value="Goa (GOI)">Goa (GOI)</option>
                  <option value="Kolkata (CCU)">Kolkata (CCU)</option>
                </select>
              </div>

              <div className="form-group">
                <label>DEPARTURE</label>
                <input
                  type="date"
                  value={departDate}
                  onChange={(e) => setDepartDate(e.target.value)}
                  className="travel-input"
                />
              </div>

              <div className="form-group">
                <label>TRAVELLERS & CLASS</label>
                <select
                  value={passengers}
                  onChange={(e) => setPassengers(e.target.value)}
                  className="travel-input"
                >
                  <option value="1 Traveler, Economy">1 Traveler, Economy</option>
                  <option value="2 Travelers, Economy">2 Travelers, Economy</option>
                  <option value="1 Traveler, Business">1 Traveler, Business</option>
                </select>
              </div>

              <button type="submit" className="search-flights-btn">
                SEARCH FLIGHTS ✈️
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* TRAVEL OFFERS BANNER */}
      <main className="travel-content">
        <div className="travel-offers-grid">
          <div className="offer-card offer-card-blue">
            <span className="offer-badge">FLIPKART SPECIAL</span>
            <h3>Flat ₹1,500 OFF on Domestic Flights</h3>
            <p>Use Code: <strong>FKFLY</strong> | Axis Bank Cards</p>
          </div>

          <div className="offer-card offer-card-orange">
            <span className="offer-badge">ZERO FEES</span>
            <h3>No Convenience Fee Charged</h3>
            <p>Save up to ₹400 per passenger on every booking</p>
          </div>
        </div>

        {/* FLIGHT RESULTS */}
        {hasSearched && (
          <div className="flights-list-section">
            <h2>Available Flights: {fromCity} ➔ {toCity}</h2>

            <div className="flights-grid">
              {sampleFlights.map((flight) => (
                <div key={flight.id} className="flight-card">
                  <div className="flight-airline-info">
                    <span className="airline-icon">{flight.logo}</span>
                    <div>
                      <h4 className="airline-name">{flight.airline}</h4>
                      <span className="flight-number">{flight.flightNo}</span>
                    </div>
                  </div>

                  <div className="flight-time-info">
                    <div className="time-block">
                      <span className="time">{flight.departTime}</span>
                      <span className="city">{flight.departCity}</span>
                    </div>

                    <div className="duration-block">
                      <span className="duration-text">{flight.duration}</span>
                      <div className="flight-line"></div>
                      <span className="stops">{flight.stops}</span>
                    </div>

                    <div className="time-block">
                      <span className="time">{flight.arrivalTime}</span>
                      <span className="city">{flight.arrivalCity}</span>
                    </div>
                  </div>

                  <div className="flight-price-action">
                    <div className="price-box">
                      <span className="current-price">₹{flight.price.toLocaleString("en-IN")}</span>
                      <span className="old-price">₹{flight.originalPrice.toLocaleString("en-IN")}</span>
                      <span className="discount-tag">{flight.discount}</span>
                    </div>
                    <button
                      className="book-flight-btn"
                      onClick={() => handleBookFlightClick(flight)}
                    >
                      BOOK NOW
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </main>

      {/* REUSABLE PAYMENT & CHECKOUT MODAL */}
      <PaymentModal
        isOpen={isPaymentOpen}
        onClose={() => setIsPaymentOpen(false)}
        itemDetails={selectedFlight}
        onPaymentSuccess={handlePaymentSuccess}
      />

      <Footer />
    </div>
  );
}

export default Travel;
