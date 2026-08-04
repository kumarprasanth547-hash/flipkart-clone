import { useState } from "react";
import { useCart } from "../context/CartContext";
import "./PaymentModal.css";

function PaymentModal({ isOpen, onClose, itemDetails, onPaymentSuccess }) {
  const { addOrder } = useCart();
  const [step, setStep] = useState(1); // 1: Details/Address, 2: Payment Method, 3: Success
  const [passengerName, setPassengerName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [paymentMethod, setPaymentMethod] = useState("upi");
  const [upiId, setUpiId] = useState("");
  const [cardNumber, setCardNumber] = useState("");
  const [cardExpiry, setCardExpiry] = useState("");
  const [cardCvv, setCardCvv] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);
  const [bookingId, setBookingId] = useState("");

  if (!isOpen) return null;

  const itemTitle = itemDetails?.title || itemDetails?.airline || "Flipkart Order";
  const itemPrice = itemDetails?.price || 0;

  const handleProceedToPayment = (e) => {
    e.preventDefault();
    if (!passengerName.trim() || !phone.trim()) {
      alert("Please fill in your contact details.");
      return;
    }
    setStep(2);
  };

  const handlePayNow = (e) => {
    e.preventDefault();
    setIsProcessing(true);

    setTimeout(() => {
      setIsProcessing(false);
      const randomBookingId = "FK-" + Math.floor(100000 + Math.random() * 900000);
      setBookingId(randomBookingId);
      setStep(3);

      // Save order to history
      if (addOrder) {
        addOrder({
          id: randomBookingId,
          date: new Date().toLocaleDateString(),
          itemTitle: itemTitle,
          amount: itemPrice,
          status: "Confirmed 🟢",
          paymentMethod: paymentMethod.toUpperCase(),
          customer: passengerName.trim() || "Customer"
        });
      }

      if (onPaymentSuccess) {
        onPaymentSuccess(randomBookingId);
      }
    }, 1500);
  };

  const handleClose = () => {
    setStep(1);
    setIsProcessing(false);
    onClose();
  };

  return (
    <div className="payment-modal-overlay">
      <div className="payment-modal-container">
        {/* MODAL HEADER */}
        <div className="payment-modal-header">
          <h3>
            {step === 3
              ? "🎉 Booking Confirmed!"
              : step === 2
              ? "Select Payment Option"
              : "Passenger / Customer Details"}
          </h3>
          <button className="close-modal-btn" onClick={handleClose}>
            ✕
          </button>
        </div>

        {/* STEP BREADCRUMBS */}
        {step < 3 && (
          <div className="payment-steps">
            <div className={`step-item ${step >= 1 ? "active" : ""}`}>
              <span className="step-num">1</span> Customer Details
            </div>
            <div className="step-line"></div>
            <div className={`step-item ${step >= 2 ? "active" : ""}`}>
              <span className="step-num">2</span> Payment Method
            </div>
          </div>
        )}

        {/* ORDER / ITEM SUMMARY */}
        {step < 3 && (
          <div className="modal-item-summary">
            <div className="summary-info">
              <span className="summary-label">Item / Booking:</span>
              <strong className="summary-title">{itemTitle}</strong>
            </div>
            <div className="summary-price">
              <span>Total Payable: </span>
              <strong className="price-amount">₹{itemPrice.toLocaleString("en-IN")}</strong>
            </div>
          </div>
        )}

        {/* STEP 1: CUSTOMER DETAILS FORM */}
        {step === 1 && (
          <form className="payment-form" onSubmit={handleProceedToPayment}>
            <div className="form-group">
              <label>Full Name *</label>
              <input
                type="text"
                placeholder="Enter Full Name"
                value={passengerName}
                onChange={(e) => setPassengerName(e.target.value)}
                className="payment-input"
                required
              />
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Mobile Number *</label>
                <input
                  type="tel"
                  placeholder="10-digit mobile number"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="payment-input"
                  required
                />
              </div>

              <div className="form-group">
                <label>Email Address</label>
                <input
                  type="email"
                  placeholder="name@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="payment-input"
                />
              </div>
            </div>

            <button type="submit" className="payment-primary-btn">
              PROCEED TO PAYMENT ➔
            </button>
          </form>
        )}

        {/* STEP 2: PAYMENT METHOD SELECTION */}
        {step === 2 && (
          <form className="payment-form" onSubmit={handlePayNow}>
            <div className="payment-options-list">
              {/* UPI */}
              <label className={`payment-option ${paymentMethod === "upi" ? "selected" : ""}`}>
                <input
                  type="radio"
                  name="paymentMethod"
                  value="upi"
                  checked={paymentMethod === "upi"}
                  onChange={() => setPaymentMethod("upi")}
                />
                <div className="option-info">
                  <div className="option-title">📱 UPI / QR Code (Google Pay, PhonePe, Paytm)</div>
                  <div className="option-sub">Pay instantly using any UPI app</div>
                </div>
              </label>

              {paymentMethod === "upi" && (
                <div className="method-details-box">
                  <input
                    type="text"
                    placeholder="Enter UPI ID (e.g. 9876543210@paytm)"
                    value={upiId}
                    onChange={(e) => setUpiId(e.target.value)}
                    className="payment-input"
                    required
                  />
                  <p className="qr-hint">Or scan QR code at checkout step</p>
                </div>
              )}

              {/* CARD */}
              <label className={`payment-option ${paymentMethod === "card" ? "selected" : ""}`}>
                <input
                  type="radio"
                  name="paymentMethod"
                  value="card"
                  checked={paymentMethod === "card"}
                  onChange={() => setPaymentMethod("card")}
                />
                <div className="option-info">
                  <div className="option-title">💳 Credit / Debit Card</div>
                  <div className="option-sub">Visa, Mastercard, RuPay, Maestro</div>
                </div>
              </label>

              {paymentMethod === "card" && (
                <div className="method-details-box">
                  <input
                    type="text"
                    placeholder="Card Number (16 digits)"
                    value={cardNumber}
                    onChange={(e) => setCardNumber(e.target.value)}
                    className="payment-input"
                    maxLength={16}
                    required
                  />
                  <div className="form-row mt-10">
                    <input
                      type="text"
                      placeholder="MM/YY"
                      value={cardExpiry}
                      onChange={(e) => setCardExpiry(e.target.value)}
                      className="payment-input"
                      required
                    />
                    <input
                      type="password"
                      placeholder="CVV"
                      value={cardCvv}
                      onChange={(e) => setCardCvv(e.target.value)}
                      className="payment-input"
                      maxLength={3}
                      required
                    />
                  </div>
                </div>
              )}

              {/* NETBANKING */}
              <label className={`payment-option ${paymentMethod === "netbanking" ? "selected" : ""}`}>
                <input
                  type="radio"
                  name="paymentMethod"
                  value="netbanking"
                  checked={paymentMethod === "netbanking"}
                  onChange={() => setPaymentMethod("netbanking")}
                />
                <div className="option-info">
                  <div className="option-title">🏦 Net Banking</div>
                  <div className="option-sub">SBI, HDFC, ICICI, Axis & All Major Banks</div>
                </div>
              </label>

              {/* CASH ON DELIVERY / AT ARRIVAL */}
              <label className={`payment-option ${paymentMethod === "cod" ? "selected" : ""}`}>
                <input
                  type="radio"
                  name="paymentMethod"
                  value="cod"
                  checked={paymentMethod === "cod"}
                  onChange={() => setPaymentMethod("cod")}
                />
                <div className="option-info">
                  <div className="option-title">💵 Cash on Delivery / Pay on Airport</div>
                  <div className="option-sub">Pay cash when receiving order</div>
                </div>
              </label>
            </div>

            <div className="modal-actions-row">
              <button type="button" className="payment-back-btn" onClick={() => setStep(1)}>
                ← Back
              </button>
              <button type="submit" className="payment-primary-btn" disabled={isProcessing}>
                {isProcessing ? "Processing Payment..." : `PAY ₹${itemPrice.toLocaleString("en-IN")}`}
              </button>
            </div>
          </form>
        )}

        {/* STEP 3: PAYMENT & BOOKING CONFIRMATION SCREEN */}
        {step === 3 && (
          <div className="payment-success-view">
            <div className="success-icon-animated">✓</div>
            <h2>Booking Successful!</h2>
            <p className="booking-id-text">
              Booking ID: <strong>{bookingId}</strong>
            </p>
            <div className="confirmed-details">
              <p>
                <strong>Customer:</strong> {passengerName} ({phone})
              </p>
              <p>
                <strong>Item:</strong> {itemTitle}
              </p>
              <p>
                <strong>Amount Paid:</strong> ₹{itemPrice.toLocaleString("en-IN")} via {paymentMethod.toUpperCase()}
              </p>
            </div>
            <p className="confirmation-email-hint">
              A confirmation invoice has been sent to your registered contact number/email.
            </p>
            <button className="payment-primary-btn" onClick={handleClose}>
              DONE & CONTINUE
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default PaymentModal;
