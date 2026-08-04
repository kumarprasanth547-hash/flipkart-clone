import { useNavigate, useLocation } from "react-router-dom";
import { useCart } from "../context/CartContext";
import "./Categories.css";

function Categories() {
  const { selectedCategory, setSelectedCategory, setSearchQuery } = useCart();
  const navigate = useNavigate();
  const location = useLocation();

  const categoriesList = [
    { id: "All", label: "For You", icon: "🛍️" },
    { id: "fashion", label: "Fashion", icon: "👗" },
    { id: "smartphones", label: "Mobiles", icon: "📱" },
    { id: "laptops", label: "Electronics", icon: "💻" },
    { id: "beauty", label: "Beauty", icon: "💄" },
    { id: "home-decoration", label: "Home", icon: "🏠" },
    { id: "appliances", label: "Appliances", icon: "📺" },
    { id: "toys", label: "Toys, baby...", icon: "🧸" },
    { id: "groceries", label: "Food & H...", icon: "🧴" },
    { id: "auto", label: "Auto Acc...", icon: "🛞" },
    { id: "sports", label: "Sports & ...", icon: "🏏" },
    { id: "furniture", label: "Furniture", icon: "🛋️" },
    { id: "books", label: "Books & ...", icon: "📚" },
    { id: "2wheelers", label: "2 Wheele...", icon: "🛵" },
  ];

  const handleCategoryClick = (catId) => {
    setSelectedCategory(catId);
    setSearchQuery("");
    if (location.pathname !== "/") {
      navigate("/");
    }
  };

  return (
    <div className="categories-wrapper">
      <div className="categories-inner">
        {categoriesList.map((cat) => {
          const isActive = selectedCategory === cat.id;
          return (
            <button
              key={cat.id}
              className={`cat-item-btn ${isActive ? "active-cat" : ""}`}
              onClick={() => handleCategoryClick(cat.id)}
            >
              <div className="cat-icon-box">{cat.icon}</div>
              <span className="cat-label">{cat.label}</span>
              {isActive && <div className="active-blue-bar"></div>}
            </button>
          );
        })}
      </div>
    </div>
  );
}

export default Categories;
