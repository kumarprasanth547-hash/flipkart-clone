import { useState } from "react";
import "./Footer.css";

function Footer() {
  const [activeTopic, setActiveTopic] = useState(null);

  const topicData = {
    "about-us": {
      title: "About Us — Flipkart",
      icon: "🏢",
      content: (
        <div>
          <p>
            Welcome to <strong>Flipkart Clone</strong>, India's favorite online shopping and travel destination.
            Our mission is to empower millions of shoppers across India with seamless access to high-quality products,
            unbeatable prices, and ultra-fast delivery.
          </p>
          <h4>Why Choose Flipkart?</h4>
          <ul>
            <li>🛍️ <strong>Millions of Products</strong> across Electronics, Fashion, Home Decor & Groceries.</li>
            <li>✈️ <strong>Flipkart Travel</strong> for guaranteed lowest flight ticket prices.</li>
            <li>⚡ <strong>Flipkart Assured</strong> quality checks and fast delivery.</li>
            <li>🛡️ <strong>100% Buyer Protection</strong> and secure payments.</li>
          </ul>
        </div>
      )
    },
    "careers": {
      title: "Careers at Flipkart",
      icon: "💼",
      content: (
        <div>
          <p>Building the future of e-commerce & technology in India. Join our innovative team!</p>
          <h4>Current Openings:</h4>
          <div className="career-jobs-list">
            <div className="job-card">
              <h5>Senior React & Frontend Engineer</h5>
              <p>Location: Bengaluru / Remote | Exp: 3+ Years</p>
              <button className="apply-btn" onClick={() => alert("Application submitted for Frontend Engineer!")}>
                Apply Now ➔
              </button>
            </div>

            <div className="job-card">
              <h5>Product Manager — E-commerce & Travel</h5>
              <p>Location: Mumbai | Exp: 4+ Years</p>
              <button className="apply-btn" onClick={() => alert("Application submitted for Product Manager!")}>
                Apply Now ➔
              </button>
            </div>

            <div className="job-card">
              <h5>UI/UX Product Designer</h5>
              <p>Location: Delhi NCR | Exp: 2+ Years</p>
              <button className="apply-btn" onClick={() => alert("Application submitted for UI/UX Designer!")}>
                Apply Now ➔
              </button>
            </div>
          </div>
        </div>
      )
    },
    "contact-us": {
      title: "Contact Us & Customer Support",
      icon: "📞",
      content: (
        <div>
          <p>We are available 24/7 to assist you with your orders, flight bookings, and queries.</p>
          <div className="contact-details-box">
            <p><strong>📞 Toll-Free Helpline:</strong> 1800-208-9898 / 1800-3000-9023</p>
            <p><strong>✉️ Customer Email:</strong> support@flipkart-clone.com</p>
            <p><strong>🏢 Registered Office:</strong> Flipkart Internet Private Limited, Buildings Alyssa, Begonia & Clove Embassy Tech Village, Outer Ring Road, Devarabeesanahalli Village, Bengaluru, 560103, Karnataka, India.</p>
          </div>
        </div>
      )
    },
    "payments": {
      title: "Payments & Safe Checkout",
      icon: "💳",
      content: (
        <div>
          <p>Flipkart uses 256-bit bank-grade SSL encryption for 100% safe & secure transactions.</p>
          <h4>Supported Payment Methods:</h4>
          <ul>
            <li>📱 <strong>UPI Apps:</strong> Google Pay, PhonePe, Paytm, BHIM UPI.</li>
            <li>💳 <strong>Credit & Debit Cards:</strong> Visa, Mastercard, RuPay, Maestro.</li>
            <li>🏦 <strong>Net Banking:</strong> SBI, HDFC, ICICI, Axis Bank & 50+ Indian banks.</li>
            <li>💵 <strong>Cash on Delivery (COD):</strong> Pay cash when your order arrives.</li>
            <li>⚡ <strong>Flipkart Pay Later & No-Cost EMI</strong> up to 12 months.</li>
          </ul>
        </div>
      )
    },
    "shipping": {
      title: "Shipping & Delivery Policy",
      icon: "🚚",
      content: (
        <div>
          <p>We deliver across 20,000+ pincodes in India with Flipkart Express logistics.</p>
          <ul>
            <li>⚡ <strong>Same-Day & Next-Day Delivery</strong> available in select metro cities.</li>
            <li>📦 <strong>Free Delivery</strong> on orders above ₹500.</li>
            <li>📍 <strong>Live GPS Order Tracking</strong> inside your My Orders Dashboard.</li>
          </ul>
        </div>
      )
    },
    "returns": {
      title: "Returns & Replacement Policy",
      icon: "🔄",
      content: (
        <div>
          <p>Hassle-free 7-day easy return policy for products.</p>
          <h4>How to Request a Return:</h4>
          <ol>
            <li>Go to <strong>My Orders Dashboard</strong>.</li>
            <li>Select the delivered item and click <strong>Return / Replace</strong>.</li>
            <li>Our delivery agent will pick up the item from your doorstep.</li>
            <li>Refund is processed instantly to your payment account.</li>
          </ol>
        </div>
      )
    },
    "cancellation": {
      title: "Cancellation Policy",
      icon: "❌",
      content: (
        <div>
          <p>Cancel your product orders or travel flight tickets anytime before dispatch/departure.</p>
          <ul>
            <li><strong>Product Cancellation:</strong> 100% instant refund before order dispatch.</li>
            <li><strong>Flight Booking Cancellation:</strong> Zero convenience penalty for Flipkart Travel bookings.</li>
            <li>Refunds credited back to original payment method within 24-48 hours.</li>
          </ul>
        </div>
      )
    },
    "terms": {
      title: "Terms & Conditions",
      icon: "📜",
      content: (
        <div>
          <p>
            By using Flipkart Clone, you agree to comply with our Terms of Use, merchant guidelines,
            and service standards. All products are backed by brand warranties and Flipkart Assured protection.
          </p>
        </div>
      )
    },
    "privacy": {
      title: "Privacy Policy",
      icon: "🔒",
      content: (
        <div>
          <p>
            Your privacy is paramount to us. Flipkart Clone never sells or shares your personal information,
            phone numbers, or payment data with unauthorized third parties.
          </p>
        </div>
      )
    }
  };

  return (
    <>
      <footer className="footer">
        <div className="footer-container">
          {/* ABOUT COLUMN */}
          <div className="footer-section">
            <h3>About</h3>
            <p onClick={() => setActiveTopic("about-us")}>About Us</p>
            <p onClick={() => setActiveTopic("careers")}>Careers</p>
            <p onClick={() => setActiveTopic("contact-us")}>Contact Us</p>
          </div>

          {/* HELP COLUMN */}
          <div className="footer-section">
            <h3>Help</h3>
            <p onClick={() => setActiveTopic("payments")}>Payments</p>
            <p onClick={() => setActiveTopic("shipping")}>Shipping</p>
            <p onClick={() => setActiveTopic("returns")}>Returns</p>
          </div>

          {/* CONSUMER POLICY COLUMN */}
          <div className="footer-section">
            <h3>Consumer Policy</h3>
            <p onClick={() => setActiveTopic("cancellation")}>Cancellation</p>
            <p onClick={() => setActiveTopic("terms")}>Terms & Conditions</p>
            <p onClick={() => setActiveTopic("privacy")}>Privacy Policy</p>
          </div>

          {/* SOCIAL COLUMN */}
          <div className="footer-section">
            <h3>Social</h3>
            <p onClick={() => window.open("https://facebook.com", "_blank")}>Facebook</p>
            <p onClick={() => window.open("https://instagram.com", "_blank")}>Instagram</p>
            <p onClick={() => window.open("https://twitter.com", "_blank")}>Twitter</p>
          </div>
        </div>

        <hr className="footer-divider" />

        <p className="copyright">
          © 2026 Flipkart Clone. All Rights Reserved.
        </p>
      </footer>

      {/* FOOTER INFO MODAL POPUP */}
      {activeTopic && topicData[activeTopic] && (
        <div className="footer-modal-overlay" onClick={() => setActiveTopic(null)}>
          <div className="footer-modal-card" onClick={(e) => e.stopPropagation()}>
            <div className="footer-modal-header">
              <h3>
                <span>{topicData[activeTopic].icon}</span> {topicData[activeTopic].title}
              </h3>
              <button className="footer-close-btn" onClick={() => setActiveTopic(null)}>
                ✕
              </button>
            </div>
            <div className="footer-modal-body">
              {topicData[activeTopic].content}
            </div>
            <div className="footer-modal-footer">
              <button className="footer-modal-close-action" onClick={() => setActiveTopic(null)}>
                Close Window
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default Footer;