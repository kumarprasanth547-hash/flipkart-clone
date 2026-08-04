import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import ProductCard from "../components/ProductCard";
import { useCart } from "../context/CartContext";
import "./Wishlist.css";

function Wishlist() {
  const { wishlist } = useCart();

  return (
    <div className="wishlist-page">
      <Navbar />

      <main className="wishlist-container">
        <div className="wishlist-header">
          <h2>My Wishlist ({wishlist.length} Items) ❤️</h2>
        </div>

        {wishlist.length === 0 ? (
          <div className="empty-wishlist">
            <div className="empty-icon">💔</div>
            <h3>Your Wishlist is Empty!</h3>
            <p>Explore more and save items to your wishlist for later.</p>
            <Link to="/" className="shop-now-btn">
              Continue Shopping
            </Link>
          </div>
        ) : (
          <div className="products-grid">
            {wishlist.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}

export default Wishlist;
