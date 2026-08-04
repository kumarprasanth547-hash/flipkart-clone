import { useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import PaymentModal from "../components/PaymentModal";
import { useCart } from "../context/CartContext";
import "./Cart.css";

function Cart() {
  const { cart, updateQuantity, removeFromCart, getCartTotal, clearCart, showToast } = useCart();
  const [isPaymentOpen, setIsPaymentOpen] = useState(false);

  const totalAmount = getCartTotal();
  const discount = Math.round(totalAmount * 0.1); // 10% promotional discount
  const deliveryCharge = totalAmount > 500 ? 0 : 40;
  const finalPayable = totalAmount - discount + deliveryCharge;

  return (
    <div className="cart-page">
      <Navbar />

      <main className="cart-container">
        {cart.length === 0 ? (
          <div className="empty-cart-card">
            <img
              src="https://ukrmanezh.com.ua/wp-content/uploads/2022/03/empty-cart.png"
              alt="Empty Cart"
              className="empty-cart-img"
              onError={(e) => {
                e.target.style.display = "none";
              }}
            />
            <h2>Your cart is empty!</h2>
            <p>Explore our wide selection of products and add items to your cart.</p>
            <Link to="/" className="shop-now-btn">
              Shop Now
            </Link>
          </div>
        ) : (
          <div className="cart-layout">
            <div className="cart-items-section">
              <div className="cart-header">
                <h2>My Cart ({cart.length})</h2>
                <button className="clear-cart-btn" onClick={clearCart}>
                  Clear Cart
                </button>
              </div>

              <div className="cart-items-list">
                {cart.map((item) => {
                  const title = item.title || item.name || "Product Item";
                  const image = item.thumbnail || item.image || "https://via.placeholder.com/100";
                  const price = item.price || 0;
                  const qty = item.quantity || 1;

                  return (
                    <div className="cart-item" key={item.id}>
                      <div className="item-image-box">
                        <img src={image} alt={title} />
                      </div>

                      <div className="item-details">
                        <h3 className="item-title">{title}</h3>
                        <p className="item-seller">Seller: Flipkart Retail</p>
                        <div className="item-price-row">
                          <span className="item-price">₹{(price * qty).toLocaleString("en-IN")}</span>
                          <span className="item-unit-price">(₹{price} / item)</span>
                        </div>

                        <div className="item-actions">
                          <div className="quantity-controls">
                            <button
                              className="qty-btn"
                              onClick={() => updateQuantity(item.id, -1)}
                            >
                              -
                            </button>
                            <span className="qty-val">{qty}</span>
                            <button
                              className="qty-btn"
                              onClick={() => updateQuantity(item.id, 1)}
                            >
                              +
                            </button>
                          </div>

                          <button
                            className="remove-btn"
                            onClick={() => removeFromCart(item.id)}
                          >
                            Remove
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="place-order-bar">
                <Link to="/" className="continue-shopping">
                  ← Continue Shopping
                </Link>
                <button
                  className="place-order-btn"
                  onClick={() => setIsPaymentOpen(true)}
                >
                  Place Order
                </button>
              </div>
            </div>

            <div className="price-details-section">
              <div className="price-details-card">
                <h3 className="price-title">PRICE DETAILS</h3>
                <hr className="divider" />

                <div className="price-row">
                  <span>Price ({cart.length} items)</span>
                  <span>₹{totalAmount.toLocaleString("en-IN")}</span>
                </div>

                <div className="price-row green">
                  <span>Discount</span>
                  <span>- ₹{discount.toLocaleString("en-IN")}</span>
                </div>

                <div className="price-row">
                  <span>Delivery Charges</span>
                  <span>
                    {deliveryCharge === 0 ? (
                      <span className="green">FREE</span>
                    ) : (
                      `₹${deliveryCharge}`
                    )}
                  </span>
                </div>

                <hr className="divider" />

                <div className="price-row total-row">
                  <span>Total Amount</span>
                  <span>₹{finalPayable.toLocaleString("en-IN")}</span>
                </div>

                <div className="savings-msg">
                  You will save ₹{discount.toLocaleString("en-IN")} on this order
                </div>
              </div>
            </div>
          </div>
        )}
      </main>

      <PaymentModal
        isOpen={isPaymentOpen}
        onClose={() => setIsPaymentOpen(false)}
        itemDetails={{
          title: `Cart Items (${cart.length} Products)`,
          price: finalPayable
        }}
        onPaymentSuccess={(orderId) => {
          clearCart();
          showToast(`🎉 Order ${orderId} placed successfully!`);
        }}
      />

      <Footer />
    </div>
  );
}

export default Cart;
