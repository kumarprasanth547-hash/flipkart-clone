import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import LocationModal from "./LocationModal";
import "./Navbar.css";

function Navbar() {
  const {
    getCartCount,
    getWishlistCount,
    toastMessage,
    showToast,
    searchQuery,
    setSearchQuery,
    setSelectedCategory,
    user,
    logout,
    deliveryLocation
  } = useCart();

  const cartCount = getCartCount();
  const wishlistCount = getWishlistCount ? getWishlistCount() : 0;
  const navigate = useNavigate();

  const [showLoginDropdown, setShowLoginDropdown] = useState(false);
  const [showMoreDropdown, setShowMoreDropdown] = useState(false);
  const [isLocationModalOpen, setIsLocationModalOpen] = useState(false);

  const handleMoreAction = (actionName) => {
    setShowMoreDropdown(false);
    showToast(`Opened ${actionName} ⚡`);
  };

  return (
    <>
      {toastMessage && (
        <div className="toast-notification">
          <span>{toastMessage}</span>
        </div>
      )}

      <header className="flipkart-header">
        {/* Top Header Bar with Flipkart / Travel tabs & Location */}
        <div className="header-top-bar">
          <div className="header-tabs">
            <Link to="/" className={`header-tab ${window.location.pathname !== "/travel" ? "active-tab" : "travel-tab"}`}>
              <span className="logo-f">⚡</span> Flipkart
            </Link>
            <Link to="/travel" className={`header-tab ${window.location.pathname === "/travel" ? "active-tab" : "travel-tab"}`}>
              <span>✈️</span> Travel
            </Link>
          </div>

          <div className="header-location" onClick={() => setIsLocationModalOpen(true)}>
            <span className="location-icon">📍</span>
            <span className="location-label">
              {deliveryLocation ? `Deliver to: ${deliveryLocation.displayText}` : "Location not set"}
            </span>
            <button className="select-location-btn">
              {deliveryLocation ? "Change >" : "Select delivery location >"}
            </button>
          </div>
        </div>

        {/* Main Search & Navigation Bar */}
        <div className="flipkart-navbar">
          <div className="navbar-container">
            {/* Search Input Box */}
            <form
              className="navbar-search"
              onSubmit={(e) => {
                e.preventDefault();
                setSelectedCategory("All");
                if (window.location.pathname !== "/") {
                  navigate("/");
                }
              }}
            >
              <span className="search-icon-inside">🔍</span>
              <input
                type="text"
                className="search-input"
                placeholder="Search for Products, Brands and More"
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setSelectedCategory("All");
                  if (window.location.pathname !== "/") {
                    navigate("/");
                  }
                }}
              />
            </form>

            {/* Navbar Actions (Login, More, Wishlist, Cart) */}
            <div className="navbar-actions">
              {/* Login Button with Hover Dropdown */}
              <div
                className="login-dropdown-wrapper"
                onMouseEnter={() => setShowLoginDropdown(true)}
                onMouseLeave={() => setShowLoginDropdown(false)}
              >
                <Link to={user ? "/dashboard" : "/login"} className="nav-action-btn login-btn">
                  <span className="btn-icon">👤</span>
                  <span>{user ? (user.name || user.username) : "Login"}</span>
                  <span className="caret">▾</span>
                </Link>

                {showLoginDropdown && (
                  <div className="login-dropdown-menu">
                    {!user ? (
                      <div className="dropdown-header">
                        <span>New customer?</span>
                        <Link to="/login" className="dropdown-signup-link">Sign Up</Link>
                      </div>
                    ) : (
                      <div className="dropdown-header">
                        <span>Welcome, <strong>{user.name || user.username}</strong></span>
                      </div>
                    )}
                    <hr className="dropdown-divider" />
                    <Link to={user ? "/dashboard" : "/login"} className="dropdown-item">
                      <span>👤</span> My Profile
                    </Link>
                    <Link to="/wishlist" className="dropdown-item">
                      <span>❤️</span> Wishlist ({wishlistCount})
                    </Link>
                    <Link to="/cart" className="dropdown-item">
                      <span>📦</span> Orders & Cart
                    </Link>
                    {user && (
                      <button className="dropdown-item logout-btn" onClick={logout}>
                        <span>🚪</span> Logout
                      </button>
                    )}
                  </div>
                )}
              </div>

              {/* More Dropdown Menu */}
              <div
                className="more-dropdown-wrapper"
                onMouseEnter={() => setShowMoreDropdown(true)}
                onMouseLeave={() => setShowMoreDropdown(false)}
              >
                <button
                  className="nav-action-btn more-btn"
                  onClick={() => setShowMoreDropdown(!showMoreDropdown)}
                >
                  <span>More</span>
                  <span className="caret">▾</span>
                </button>

                {showMoreDropdown && (
                  <div className="more-dropdown-menu">
                    <button className="dropdown-item" onClick={() => handleMoreAction("Notification Preferences")}>
                      <span>🔔</span> Notification Preferences
                    </button>
                    <button className="dropdown-item" onClick={() => handleMoreAction("24x7 Customer Care")}>
                      <span>🎧</span> 24x7 Customer Care
                    </button>
                    <button className="dropdown-item" onClick={() => handleMoreAction("Advertise on Flipkart")}>
                      <span>📢</span> Advertise on Flipkart
                    </button>
                    <button className="dropdown-item" onClick={() => handleMoreAction("Download Mobile App")}>
                      <span>📱</span> Download Mobile App
                    </button>
                    <button className="dropdown-item" onClick={() => handleMoreAction("Flipkart Gift Cards")}>
                      <span>🎁</span> Flipkart Gift Cards
                    </button>
                    <button className="dropdown-item" onClick={() => handleMoreAction("Flipkart Plus Zone")}>
                      <span>⚡</span> Flipkart Plus Zone
                    </button>
                  </div>
                )}
              </div>

              {/* Wishlist Button */}
              <Link to="/wishlist" className="nav-action-btn wishlist-nav-btn">
                <span className="btn-icon">❤️</span>
                <span>Wishlist</span>
                {wishlistCount > 0 && <span className="action-badge">{wishlistCount}</span>}
              </Link>

              {/* Cart Button */}
              <Link to="/cart" className="nav-action-btn cart-nav-btn">
                <span className="btn-icon">🛒</span>
                <span>Cart</span>
                {cartCount > 0 && <span className="action-badge">{cartCount}</span>}
              </Link>
            </div>
          </div>
        </div>
      </header>

      {/* LOCATION & ADDRESS MODAL */}
      <LocationModal
        isOpen={isLocationModalOpen}
        onClose={() => setIsLocationModalOpen(false)}
      />
    </>
  );
}

export default Navbar;
