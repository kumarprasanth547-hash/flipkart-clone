import { useState } from "react";
import { useCart } from "../context/CartContext";
import "./LocationModal.css";

const pincodeCityMap = {
  "110001": { city: "New Delhi", state: "Delhi" },
  "400001": { city: "Mumbai", state: "Maharashtra" },
  "560001": { city: "Bengaluru", state: "Karnataka" },
  "600001": { city: "Chennai", state: "Tamil Nadu" },
  "700001": { city: "Kolkata", state: "West Bengal" },
  "500001": { city: "Hyderabad", state: "Telangana" },
  "380001": { city: "Ahmedabad", state: "Gujarat" },
  "411001": { city: "Pune", state: "Maharashtra" },
  "302001": { city: "Jaipur", state: "Rajasthan" },
  "226001": { city: "Lucknow", state: "Uttar Pradesh" }
};

function LocationModal({ isOpen, onClose }) {
  const { deliveryLocation, setDeliveryLocation, showToast } = useCart();
  const [activeTab, setActiveTab] = useState("pincode");

  const [pincodeInput, setPincodeInput] = useState("");
  const [detectedCity, setDetectedCity] = useState("");

  const [addressForm, setAddressForm] = useState({
    name: "",
    mobile: "",
    pincode: "",
    houseNo: "",
    street: "",
    city: "",
    state: "",
    type: "Home"
  });

  if (!isOpen) return null;

  const handlePincodeChange = (val) => {
    setPincodeInput(val);
    if (val.length === 6 && pincodeCityMap[val]) {
      setDetectedCity(`${pincodeCityMap[val].city}, ${pincodeCityMap[val].state}`);
    } else {
      setDetectedCity("");
    }
  };

  const handlePincodeSubmit = (e) => {
    e.preventDefault();
    if (!pincodeInput || pincodeInput.trim().length !== 6) {
      alert("Please enter a valid 6-digit Pincode!");
      return;
    }
    const info = pincodeCityMap[pincodeInput] || { city: "Location", state: "India" };
    const locObj = {
      pincode: pincodeInput,
      city: info.city,
      state: info.state,
      displayText: `${info.city} - ${pincodeInput}`
    };

    setDeliveryLocation(locObj);
    showToast(`Delivery location set to ${locObj.displayText} 📍`);
    onClose();
  };

  const handleAddressSubmit = (e) => {
    e.preventDefault();
    if (!addressForm.name || !addressForm.mobile || !addressForm.pincode || !addressForm.houseNo) {
      alert("Please fill in all required address fields!");
      return;
    }

    const locObj = {
      name: addressForm.name,
      mobile: addressForm.mobile,
      pincode: addressForm.pincode,
      houseNo: addressForm.houseNo,
      street: addressForm.street,
      city: addressForm.city || "City",
      state: addressForm.state || "State",
      type: addressForm.type,
      displayText: `${addressForm.houseNo}, ${addressForm.city} - ${addressForm.pincode}`
    };

    setDeliveryLocation(locObj);
    showToast(`Saved delivery address: ${locObj.displayText} 🏠`);
    onClose();
  };

  const handleDetectGPS = () => {
    const gpsObj = {
      pincode: "560001",
      city: "Bengaluru",
      state: "Karnataka",
      displayText: "Bengaluru - 560001"
    };
    setDeliveryLocation(gpsObj);
    showToast("GPS Location detected: Bengaluru - 560001 🎯");
    onClose();
  };

  return (
    <div className="location-modal-overlay" onClick={onClose}>
      <div className="location-modal-card" onClick={(e) => e.stopPropagation()}>
        <div className="location-modal-header">
          <h3>Choose your Delivery Location 📍</h3>
          <button className="close-modal-btn" onClick={onClose}>
            ✕
          </button>
        </div>

        {deliveryLocation && (
          <div className="current-location-banner">
            <span className="loc-icon">📍</span>
            <div>
              <p className="loc-label">Current Saved Location:</p>
              <p className="loc-val">{deliveryLocation.displayText}</p>
            </div>
          </div>
        )}

        <div className="location-tabs">
          <button
            className={`tab-btn ${activeTab === "pincode" ? "active" : ""}`}
            onClick={() => setActiveTab("pincode")}
          >
            Enter Pincode
          </button>
          <button
            className={`tab-btn ${activeTab === "address" ? "active" : ""}`}
            onClick={() => setActiveTab("address")}
          >
            + Add Full Address
          </button>
        </div>

        <div className="location-modal-body">
          {activeTab === "pincode" ? (
            <form onSubmit={handlePincodeSubmit} className="pincode-form">
              <p className="tab-desc">Enter your 6-digit Pincode to check product delivery and speed.</p>
              
              <div className="pincode-input-row">
                <input
                  type="text"
                  maxLength={6}
                  placeholder="e.g. 560001, 110001, 400001"
                  value={pincodeInput}
                  onChange={(e) => handlePincodeChange(e.target.value)}
                  className="pincode-field"
                />
                <button type="submit" className="apply-pincode-btn">
                  Check & Apply
                </button>
              </div>

              {detectedCity && (
                <div className="detected-city-badge">
                  <span>📍 Detected: {detectedCity}</span>
                </div>
              )}

              <div className="quick-pincodes">
                <p>Popular Cities:</p>
                <div className="pincode-chips">
                  <span onClick={() => handlePincodeChange("110001")}>New Delhi (110001)</span>
                  <span onClick={() => handlePincodeChange("400001")}>Mumbai (400001)</span>
                  <span onClick={() => handlePincodeChange("560001")}>Bengaluru (560001)</span>
                  <span onClick={() => handlePincodeChange("600001")}>Chennai (600001)</span>
                </div>
              </div>

              <div className="gps-row">
                <button type="button" className="gps-btn" onClick={handleDetectGPS}>
                  🎯 Detect My Location via GPS
                </button>
              </div>
            </form>
          ) : (
            <form onSubmit={handleAddressSubmit} className="address-form">
              <p className="tab-desc">Save a new customer delivery address for seamless checkout.</p>

              <div className="form-row-2">
                <input
                  type="text"
                  placeholder="Full Name *"
                  value={addressForm.name}
                  onChange={(e) => setAddressForm({ ...addressForm, name: e.target.value })}
                  required
                />
                <input
                  type="tel"
                  placeholder="Mobile Number *"
                  value={addressForm.mobile}
                  onChange={(e) => setAddressForm({ ...addressForm, mobile: e.target.value })}
                  required
                />
              </div>

              <div className="form-row-2">
                <input
                  type="text"
                  maxLength={6}
                  placeholder="Pincode *"
                  value={addressForm.pincode}
                  onChange={(e) => setAddressForm({ ...addressForm, pincode: e.target.value })}
                  required
                />
                <input
                  type="text"
                  placeholder="Flat, House No, Building *"
                  value={addressForm.houseNo}
                  onChange={(e) => setAddressForm({ ...addressForm, houseNo: e.target.value })}
                  required
                />
              </div>

              <input
                type="text"
                placeholder="Street Name, Area, Colony"
                value={addressForm.street}
                onChange={(e) => setAddressForm({ ...addressForm, street: e.target.value })}
                className="full-width-field"
              />

              <div className="form-row-2">
                <input
                  type="text"
                  placeholder="City"
                  value={addressForm.city}
                  onChange={(e) => setAddressForm({ ...addressForm, city: e.target.value })}
                />
                <input
                  type="text"
                  placeholder="State"
                  value={addressForm.state}
                  onChange={(e) => setAddressForm({ ...addressForm, state: e.target.value })}
                />
              </div>

              <div className="address-type-selector">
                <label>Address Type:</label>
                <div className="radio-group">
                  <button
                    type="button"
                    className={`type-chip ${addressForm.type === "Home" ? "active" : ""}`}
                    onClick={() => setAddressForm({ ...addressForm, type: "Home" })}
                  >
                    🏠 Home
                  </button>
                  <button
                    type="button"
                    className={`type-chip ${addressForm.type === "Work" ? "active" : ""}`}
                    onClick={() => setAddressForm({ ...addressForm, type: "Work" })}
                  >
                    🏢 Work
                  </button>
                </div>
              </div>

              <button type="submit" className="save-address-btn">
                Save & Set Location 📍
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}

export default LocationModal;
