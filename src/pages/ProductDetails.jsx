import { useState, useEffect } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import PaymentModal from "../components/PaymentModal";
import { useCart } from "../context/CartContext";
import { localProducts } from "../data/Products";
import "./ProductDetails.css";

function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { cart, addToCart, toggleWishlist, isInWishlist, showToast } = useCart();
  const [isPaymentOpen, setIsPaymentOpen] = useState(false);

  // Find local product synchronously if available
  const foundLocal = localProducts.find((p) => String(p.id) === String(id));

  const [apiProduct, setApiProduct] = useState(null);
  const [loadingApi, setLoadingApi] = useState(!foundLocal);
  const [selectedImageState, setSelectedImageState] = useState("");
  const [activeTab, setActiveTab] = useState("specifications");

  useEffect(() => {
    window.scrollTo(0, 0);

    if (!foundLocal) {
      fetch(`https://dummyjson.com/products/${id}`)
        .then((res) => {
          if (!res.ok) throw new Error("Product not found");
          return res.json();
        })
        .then((data) => {
          const formatted = {
            id: data.id,
            title: data.title,
            brand: data.brand || "Brand",
            category: data.category || "General",
            price: Math.round(data.price * 80),
            originalPrice: Math.round(data.price * 80 * 1.15),
            rating: data.rating || 4.2,
            ratingsCount: data.stock ? data.stock * 42 : 1250,
            reviewsCount: data.stock ? data.stock * 5 : 180,
            discountPercentage: Math.round(data.discountPercentage || 12),
            image: data.thumbnail,
            images: data.images && data.images.length > 0 ? data.images : [data.thumbnail],
            description: data.description,
            highlights: [
              `Official ${data.brand || "Brand"} Product`,
              `High-rated item in ${data.category || "category"}`,
              `In Stock: ${data.stock || "Available"} units`,
              `Return Policy: ${data.returnPolicy || "7 Days Replacement"}`,
              `Warranty: ${data.warrantyInformation || "1 Year Warranty"}`
            ],
            offers: [
              "Bank Offer 5% Cashback on Flipkart Axis Bank Card",
              "Special Price Get extra 10% off with coupon",
              "No Cost EMI options available"
            ],
            specifications: {
              "General": {
                "Title": data.title,
                "Brand": data.brand || "N/A",
                "Category": data.category || "N/A",
                "Stock": `${data.stock || 10} Units`
              },
              "Product Details": {
                "Description": data.description,
                "Shipping Information": data.shippingInformation || "Standard Shipping Available",
                "Availability": data.availabilityStatus || "In Stock"
              }
            }
          };
          setApiProduct(formatted);
          setLoadingApi(false);
        })
        .catch(() => {
          setApiProduct(null);
          setLoadingApi(false);
        });
    }
  }, [id, foundLocal]);

  const product = foundLocal || apiProduct;
  const loading = !foundLocal && loadingApi;
  const selectedImage = selectedImageState || (product ? product.image : "");

  if (loading) {
    return (
      <div className="product-details-page">
        <Navbar />
        <div className="pd-loading">
          <div className="spinner"></div>
          <p>Loading Product Details...</p>
        </div>
        <Footer />
      </div>
    );
  }

  if (!product) {
    return (
      <div className="product-details-page">
        <Navbar />
        <div className="pd-not-found">
          <h2>Product Not Found</h2>
          <p>The product you are looking for does not exist or has been removed.</p>
          <Link to="/" className="pd-back-btn">
            Back to Home
          </Link>
        </div>
        <Footer />
      </div>
    );
  }

  const isInCart = cart.some((item) => String(item.id) === String(product.id));

  const handleBuyNow = () => {
    setIsPaymentOpen(true);
  };

  const imagesList = product.images && product.images.length > 0 ? product.images : [product.image];

  return (
    <div className="product-details-page">
      <Navbar />

      <main className="pd-main-container">
        {/* Breadcrumb Navigation */}
        <div className="pd-breadcrumb">
          <Link to="/">Home</Link> &gt;{" "}
          <span className="pd-bc-cat">{product.category}</span> &gt;{" "}
          <span className="pd-bc-title">{product.title}</span>
        </div>

        <div className="pd-grid">
          {/* LEFT COLUMN: Gallery & Actions */}
          <div className="pd-left-col">
            <div className="pd-gallery-wrapper">
              <div className="pd-thumbnails">
                {imagesList.map((imgUrl, index) => (
                  <button
                    key={index}
                    className={`pd-thumb-btn ${selectedImage === imgUrl ? "active" : ""}`}
                    onClick={() => setSelectedImageState(imgUrl)}
                  >
                    <img src={imgUrl} alt={`Thumbnail ${index + 1}`} />
                  </button>
                ))}
              </div>

              <div className="pd-main-image-container">
                <img src={selectedImage} alt={product.title} className="pd-main-image" />
              </div>
            </div>

            <div className="pd-cta-buttons">
              <button
                className={`pd-btn pd-add-cart-btn ${isInCart ? "added" : ""}`}
                onClick={() => {
                  if (isInCart) {
                    navigate("/cart");
                  } else {
                    addToCart(product);
                  }
                }}
              >
                🛒 {isInCart ? "GO TO CART" : "ADD TO CART"}
              </button>
              <button className="pd-btn pd-buy-now-btn" onClick={handleBuyNow}>
                ⚡ BUY NOW
              </button>
              <button
                className={`pd-btn pd-wishlist-btn ${isInWishlist(product.id) ? "active" : ""}`}
                onClick={() => toggleWishlist(product)}
              >
                {isInWishlist(product.id) ? "❤️ WISHLISTED" : "♡ WISHLIST"}
              </button>
            </div>
          </div>

          {/* RIGHT COLUMN: Product Info & Specifications */}
          <div className="pd-right-col">
            <div className="pd-header-info">
              <span className="pd-brand-badge">{product.brand || "FLIPKART VERIFIED"}</span>
              <h1 className="pd-title">{product.title}</h1>

              <div className="pd-rating-row">
                <span className="pd-rating-badge">{product.rating} ★</span>
                <span className="pd-rating-counts">
                  {product.ratingsCount?.toLocaleString()} Ratings & {product.reviewsCount?.toLocaleString()} Reviews
                </span>
                <span className="pd-assured-tag">⚡ Assured</span>
              </div>
            </div>

            {/* Price Section */}
            <div className="pd-price-section">
              <div className="pd-price-row">
                <span className="pd-current-price">₹{product.price.toLocaleString("en-IN")}</span>
                {product.originalPrice && (
                  <span className="pd-original-price">₹{product.originalPrice.toLocaleString("en-IN")}</span>
                )}
                {product.discountPercentage && (
                  <span className="pd-discount-badge">{product.discountPercentage}% off</span>
                )}
              </div>
              <p className="pd-taxes-text">Inclusive of all taxes</p>
            </div>

            {/* Bank Offers Section */}
            {product.offers && product.offers.length > 0 && (
              <div className="pd-offers-box">
                <h3>Available Offers</h3>
                <ul>
                  {product.offers.map((offer, idx) => (
                    <li key={idx}>
                      <span className="pd-offer-tag">🏷️ Bank Offer</span> {offer}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Highlights Section */}
            {product.highlights && product.highlights.length > 0 && (
              <div className="pd-section pd-highlights-section">
                <h3>Highlights</h3>
                <ul className="pd-highlights-list">
                  {product.highlights.map((item, idx) => (
                    <li key={idx}>{item}</li>
                  ))}
                </ul>
              </div>
            )}

            {/* Description Section */}
            <div className="pd-section pd-description-section">
              <h3>Description</h3>
              <p>{product.description}</p>
            </div>

            {/* Tabs for Specifications & Reviews */}
            <div className="pd-tabs-container">
              <div className="pd-tabs-header">
                <button
                  className={`pd-tab-btn ${activeTab === "specifications" ? "active" : ""}`}
                  onClick={() => setActiveTab("specifications")}
                >
                  Specifications & Features
                </button>
                <button
                  className={`pd-tab-btn ${activeTab === "reviews" ? "active" : ""}`}
                  onClick={() => setActiveTab("reviews")}
                >
                  Ratings & Customer Reviews
                </button>
              </div>

              <div className="pd-tabs-content">
                {activeTab === "specifications" && product.specifications && (
                  <div className="pd-specs-table-wrapper">
                    {Object.entries(product.specifications).map(([groupTitle, specsObj], groupIdx) => (
                      <div key={groupIdx} className="pd-spec-group">
                        <h4 className="pd-spec-group-title">{groupTitle}</h4>
                        <table className="pd-spec-table">
                          <tbody>
                            {Object.entries(specsObj).map(([key, val], rowIdx) => (
                              <tr key={rowIdx}>
                                <td className="pd-spec-name">{key}</td>
                                <td className="pd-spec-val">{val}</td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    ))}
                  </div>
                )}

                {activeTab === "reviews" && (
                  <div className="pd-reviews-wrapper">
                    <div className="pd-rating-summary">
                      <div className="pd-big-rating">
                        <span>{product.rating} ★</span>
                        <p>Overall Score</p>
                      </div>
                      <div className="pd-rating-bars">
                        <div className="pd-bar-row">
                          <span>5 ★</span>
                          <div className="bar-track"><div className="bar-fill" style={{ width: "75%" }}></div></div>
                          <span>75%</span>
                        </div>
                        <div className="pd-bar-row">
                          <span>4 ★</span>
                          <div className="bar-track"><div className="bar-fill" style={{ width: "18%" }}></div></div>
                          <span>18%</span>
                        </div>
                        <div className="pd-bar-row">
                          <span>3 ★</span>
                          <div className="bar-track"><div className="bar-fill" style={{ width: "5%" }}></div></div>
                          <span>5%</span>
                        </div>
                      </div>
                    </div>

                    <div className="pd-sample-reviews">
                      <div className="pd-review-card">
                        <div className="pd-rev-header">
                          <span className="pd-rev-badge">5 ★ Excellent Mobile!</span>
                          <span className="pd-rev-author">Verified Buyer - Rahul S.</span>
                        </div>
                        <p>Top notch camera performance and superb battery life. Worth every rupee!</p>
                      </div>
                      <div className="pd-review-card">
                        <div className="pd-rev-header">
                          <span className="pd-rev-badge">5 ★ Outstanding Performance</span>
                          <span className="pd-rev-author">Verified Buyer - Priya M.</span>
                        </div>
                        <p>Smooth 120Hz display and build quality feels premium. Super fast delivery by Flipkart!</p>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </main>

      <PaymentModal
        isOpen={isPaymentOpen}
        onClose={() => setIsPaymentOpen(false)}
        itemDetails={product}
        onPaymentSuccess={(orderId) => {
          showToast(`🎉 Order ${orderId} placed successfully!`);
        }}
      />

      <Footer />
    </div>
  );
}

export default ProductDetails;
