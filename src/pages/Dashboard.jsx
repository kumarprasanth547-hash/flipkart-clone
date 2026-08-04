import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { useCart } from "../context/CartContext";
import "./Dashboard.css";

function Dashboard() {
  const navigate = useNavigate();
  const { cart, orders, user, logout, cancelOrder, showToast } = useCart();
  const [filterType, setFilterType] = useState("all");

  const [selectedOrderToCancel, setSelectedOrderToCancel] = useState(null);
  const [cancelReason, setCancelReason] = useState("Change of travel plans");

  const handleLogout = () => {
    logout();
    showToast("Logged out successfully");
    navigate("/login");
  };

  const currentUser = user || { name: "Valued Customer", username: "User", role: "user" };
  const userOrders = orders || [];

  const filteredOrders = userOrders.filter((ord) => {
    if (filterType === "flight") return ord.itemTitle?.toLowerCase().includes("flight") || ord.type === "flight";
    if (filterType === "product") return !ord.itemTitle?.toLowerCase().includes("flight") && ord.type !== "flight";
    return true;
  });

  const handleConfirmCancel = () => {
    if (!selectedOrderToCancel) return;
    cancelOrder(selectedOrderToCancel.id, cancelReason);
    setSelectedOrderToCancel(null);
  };

  return (
    <div className="dashboard-page">
      <Navbar />

      <main className="dashboard-container">
        {/* DASHBOARD USER HEADER */}
        <div className="dashboard-header">
          <div className="user-welcome">
            <h2>Welcome, {currentUser.name || currentUser.username}! 👋</h2>
            <p>Manage your active orders, flight bookings, and account details.</p>
          </div>

          <button className="logout-btn" onClick={handleLogout}>
            Logout 🚪
          </button>
        </div>

        {/* QUICK STATS CARDS */}
        <div className="dashboard-grid">
          <div className="dash-card">
            <div className="card-icon">📦</div>
            <h3>Total Orders</h3>
            <p>All completed bookings & purchases</p>
            <span className="card-badge">{userOrders.length} Total</span>
          </div>

          <div className="dash-card">
            <div className="card-icon">✈️</div>
            <h3>Flight Bookings</h3>
            <p>Travel tickets & boarding details</p>
            <span className="card-badge">
              {userOrders.filter((o) => o.itemTitle?.toLowerCase().includes("flight")).length} Booked
            </span>
          </div>

          <div className="dash-card">
            <div className="card-icon">🛒</div>
            <h3>Active Cart</h3>
            <p>Items currently in shopping cart</p>
            <span className="card-badge">{cart.length} Items</span>
          </div>
        </div>

        {/* ORDERS & BOOKINGS STATUS SECTION */}
        <div className="orders-section">
          <div className="orders-section-header">
            <h3>My Orders & Booking Status</h3>

            <div className="order-filter-tabs">
              <button
                className={`filter-tab ${filterType === "all" ? "active" : ""}`}
                onClick={() => setFilterType("all")}
              >
                All Orders ({userOrders.length})
              </button>
              <button
                className={`filter-tab ${filterType === "flight" ? "active" : ""}`}
                onClick={() => setFilterType("flight")}
              >
                Flight Bookings ✈️
              </button>
              <button
                className={`filter-tab ${filterType === "product" ? "active" : ""}`}
                onClick={() => setFilterType("product")}
              >
                Products 📦
              </button>
            </div>
          </div>

          {filteredOrders.length === 0 ? (
            <div className="no-orders">
              <p>No completed orders found in this category.</p>
              <Link to="/" className="shop-link-btn">
                Start Shopping
              </Link>
            </div>
          ) : (
            <div className="orders-list">
              {filteredOrders.map((order) => {
                const isCancelled = order.status?.includes("Cancelled");
                const isFlight = order.itemTitle?.toLowerCase().includes("flight");

                return (
                  <div key={order.id} className={`order-card ${isCancelled ? "cancelled-card" : ""}`}>
                    <div className="order-card-header">
                      <div className="order-id-date">
                        <span className="order-id-badge">Order ID: {order.id}</span>
                        <span className="order-date">Date: {order.date}</span>
                      </div>
                      <span className={`order-status-pill ${isCancelled ? "cancelled-pill" : ""}`}>
                        {order.status || "Confirmed 🟢"}
                      </span>
                    </div>

                    <div className="order-card-body">
                      <div className="order-item-icon">
                        {isFlight ? "✈️" : "📦"}
                      </div>
                      <div className="order-item-details">
                        <h4 className="order-item-title">{order.itemTitle}</h4>
                        <p className="order-customer-info">
                          Booked for: <strong>{order.customer || currentUser.name || "Customer"}</strong>
                        </p>
                        {isCancelled && order.cancellationReason && (
                          <p className="cancel-reason-text">
                            Reason: <em>{order.cancellationReason}</em>
                          </p>
                        )}
                      </div>
                      <div className="order-price-box">
                        <span className="order-price">₹{order.amount?.toLocaleString("en-IN")}</span>
                        <span className="payment-mode-tag">Paid via {order.paymentMethod || "ONLINE"}</span>
                      </div>
                    </div>

                    <div className="order-card-actions">
                      <button
                        className="track-btn"
                        onClick={() =>
                          alert(
                            `Status for ${order.id}:\n${order.status}\nItem: ${order.itemTitle}`
                          )
                        }
                      >
                        Track Status 📍
                      </button>

                      <button
                        className="receipt-btn"
                        onClick={() => alert(`Invoice Receipt downloaded for ${order.id}`)}
                      >
                        Download Receipt 📄
                      </button>

                      {!isCancelled && (
                        <button
                          className="cancel-btn"
                          onClick={() => setSelectedOrderToCancel(order)}
                        >
                          {isFlight ? "Cancel Trip ❌" : "Cancel Order ❌"}
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </main>

      {/* CANCELLATION MODAL */}
      {selectedOrderToCancel && (
        <div className="modal-overlay">
          <div className="cancel-modal">
            <h3>Cancel {selectedOrderToCancel.itemTitle?.toLowerCase().includes("flight") ? "Flight Trip" : "Order"}?</h3>
            <p className="modal-sub">
              Order ID: <strong>{selectedOrderToCancel.id}</strong> | Total Refund: <strong>₹{selectedOrderToCancel.amount?.toLocaleString("en-IN")}</strong>
            </p>

            <div className="form-group">
              <label>Reason for Cancellation:</label>
              <select
                value={cancelReason}
                onChange={(e) => setCancelReason(e.target.value)}
                className="cancel-select-input"
              >
                <option value="Change of travel plans">Change of travel plans</option>
                <option value="Booked by mistake">Booked by mistake</option>
                <option value="Found better flight time/price">Found better flight time/price</option>
                <option value="Personal reasons">Personal reasons</option>
              </select>
            </div>

            <p className="refund-note">
              💸 Full refund of ₹{selectedOrderToCancel.amount?.toLocaleString("en-IN")} will be credited back to your original payment method within 3-5 business days.
            </p>

            <div className="modal-btn-row">
              <button
                className="modal-secondary-btn"
                onClick={() => setSelectedOrderToCancel(null)}
              >
                Keep Booking
              </button>
              <button
                className="modal-danger-btn"
                onClick={handleConfirmCancel}
              >
                Confirm Cancellation ❌
              </button>
            </div>
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
}

export default Dashboard;
