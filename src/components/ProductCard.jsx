import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import "./ProductCard.css";

function ProductCard({ product }) {
  const { cart, addToCart, toggleWishlist, isInWishlist } = useCart();

  const title = product.title || product.name || "Product Item";
  const image = product.thumbnail || product.image || "https://via.placeholder.com/150";
  const price = product.price || 0;
  const rating = product.rating || 4.2;
  const discount = product.discountPercentage ? Math.round(product.discountPercentage) : 10;

  const isInCart = cart.some((item) => String(item.id) === String(product.id));
  const isWishlisted = isInWishlist(product.id);

  const handleAddToCart = (e) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product);
  };

  const handleToggleWishlist = (e) => {
    e.preventDefault();
    e.stopPropagation();
    toggleWishlist(product);
  };

  return (
    <div className="product-card">
      <button
        className={`wishlist-btn ${isWishlisted ? "active" : ""}`}
        onClick={handleToggleWishlist}
        title={isWishlisted ? "Remove from Wishlist" : "Save to Wishlist"}
      >
        {isWishlisted ? "❤️" : "♡"}
      </button>

      <Link to={`/product/${product.id}`} className="product-card-link">
        <div className="product-image-wrapper">
          <img src={image} alt={title} className="product-image" />
        </div>
        <div className="product-info">
          <h3 className="product-title" title={title}>
            {title}
          </h3>
          <div className="product-rating-badge">
            <span>{rating} ★</span>
          </div>
          <div className="product-price-row">
            <span className="product-price">₹{price.toLocaleString("en-IN")}</span>
            <span className="product-discount">{discount}% off</span>
          </div>
        </div>
      </Link>

      <div className="product-action-row">
        <button
          className={`add-to-cart-btn ${isInCart ? "added" : ""}`}
          onClick={handleAddToCart}
        >
          {isInCart ? "Added to Cart ✓" : "Add To Cart"}
        </button>
      </div>
    </div>
  );
}

export default ProductCard;
