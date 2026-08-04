import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import Categories from "../components/Categories";
import Banner from "../components/Banner";
import ProductCard from "../components/ProductCard";
import Footer from "../components/Footer";
import { useCart } from "../context/CartContext";
import { localProducts } from "../data/Products";
import "./Home.css";

function Home() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const { searchQuery, setSearchQuery, selectedCategory } = useCart();

  useEffect(() => {
    fetch("https://dummyjson.com/products?limit=100")
      .then((response) => {
        if (!response.ok) {
          throw new Error("Failed to fetch products");
        }
        return response.json();
      })
      .then((data) => {
        const fetched = data.products || [];
        setProducts([...localProducts, ...fetched]);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching products:", err);
        setProducts(localProducts);
        setLoading(false);
      });
  }, []);

  const filteredProducts = products.filter((product) => {
    const prodCat = (product.category || "").toLowerCase();
    const selCat = (selectedCategory || "All").toLowerCase();

    let matchesCategory = false;
    if (selCat === "all") {
      matchesCategory = true;
    } else if (selCat === "fashion") {
      matchesCategory = prodCat.includes("fashion") || prodCat.includes("clothing") || prodCat.includes("dress") || prodCat.includes("shirt") || prodCat.includes("shoe") || prodCat.includes("tops") || prodCat.includes("apparel") || prodCat.includes("bag");
    } else if (selCat === "smartphones") {
      matchesCategory = prodCat.includes("smartphone") || prodCat.includes("mobile") || prodCat.includes("phone");
    } else if (selCat === "laptops") {
      matchesCategory = prodCat.includes("laptop") || prodCat.includes("computer") || prodCat.includes("tablet") || prodCat.includes("electronic");
    } else if (selCat === "beauty") {
      matchesCategory = prodCat.includes("beauty") || prodCat.includes("skincare") || prodCat.includes("fragrance") || prodCat.includes("skin") || prodCat.includes("cosmetic");
    } else if (selCat === "home-decoration") {
      matchesCategory = prodCat.includes("home") || prodCat.includes("decor") || prodCat.includes("kitchen");
    } else if (selCat === "appliances") {
      matchesCategory = prodCat.includes("appliance") || prodCat.includes("tv") || prodCat.includes("washing") || prodCat.includes("refrigerator");
    } else if (selCat === "toys") {
      matchesCategory = prodCat.includes("toy") || prodCat.includes("baby") || prodCat.includes("kids");
    } else if (selCat === "groceries") {
      matchesCategory = prodCat.includes("grocery") || prodCat.includes("groceries") || prodCat.includes("food");
    } else if (selCat === "auto") {
      matchesCategory = prodCat.includes("auto") || prodCat.includes("automotive") || prodCat.includes("car") || prodCat.includes("helmet");
    } else if (selCat === "sports") {
      matchesCategory = prodCat.includes("sport") || prodCat.includes("fitness") || prodCat.includes("gym") || prodCat.includes("cricket");
    } else if (selCat === "furniture") {
      matchesCategory = prodCat.includes("furniture") || prodCat.includes("sofa") || prodCat.includes("chair") || prodCat.includes("table");
    } else if (selCat === "books") {
      matchesCategory = prodCat.includes("book") || prodCat.includes("stationery") || prodCat.includes("novel");
    } else if (selCat === "2wheelers") {
      matchesCategory = prodCat.includes("2wheeler") || prodCat.includes("motorcycle") || prodCat.includes("scooter") || prodCat.includes("bike");
    } else {
      matchesCategory = prodCat.includes(selCat);
    }


    if (!matchesCategory) return false;
    if (!searchQuery || !searchQuery.trim()) return true;

    const query = searchQuery.toLowerCase().trim();
    const title = (product.title || product.name || "").toLowerCase();
    const category = (product.category || "").toLowerCase();
    const description = (product.description || "").toLowerCase();
    const brand = (product.brand || "").toLowerCase();

    const isMobileQuery = ["mobile", "mobiles", "phone", "phones", "smartphone", "smartphones"].some((term) => query.includes(term));
    const isLaptopQuery = ["laptop", "laptops", "macbook", "computer", "computers", "notebook"].some((term) => query.includes(term));
    const isBeautyQuery = ["beauty", "makeup", "skincare", "fragrance", "fragrances", "lipstick", "cosmetics"].some((term) => query.includes(term));

    if (isMobileQuery && (category.includes("smartphone") || category.includes("mobile") || title.includes("iphone") || title.includes("galaxy") || title.includes("pixel") || title.includes("phone"))) {
      return true;
    }
    if (isLaptopQuery && (category.includes("laptop") || category.includes("computer") || title.includes("laptop") || title.includes("macbook") || title.includes("dell"))) {
      return true;
    }
    if (isBeautyQuery && (category.includes("beauty") || category.includes("skincare") || category.includes("fragrance") || title.includes("beauty") || title.includes("lipstick") || title.includes("perfume") || title.includes("essence"))) {
      return true;
    }

    return (
      title.includes(query) ||
      category.includes(query) ||
      description.includes(query) ||
      brand.includes(query)
    );
  });

  const getSectionTitle = () => {
    if (searchQuery) return `Search Results for "${searchQuery}"`;
    if (selectedCategory && selectedCategory !== "All") {
      return `Category: ${selectedCategory.toUpperCase().replace("-", " ")}`;
    }
    return "Trends you may like";
  };

  return (
    <div className="home-page">
      <Navbar />
      <Categories />
      <Banner />

      <main className="home-content">
        <div className="trends-section-wrapper">
          <div className="section-header">
            <div className="title-area">
              <h2>{getSectionTitle()}</h2>
              <span className="products-count">({filteredProducts.length} items)</span>
            </div>
            {searchQuery && (
              <button
                className="clear-search-btn"
                onClick={() => setSearchQuery("")}
              >
                ✕ Clear Search
              </button>
            )}
          </div>

          {loading ? (
            <div className="loading-container">
              <div className="spinner"></div>
              <p>Loading Products...</p>
            </div>
          ) : filteredProducts.length === 0 ? (
            <div className="no-results">
              <p>No products found matching "<strong>{searchQuery}</strong>".</p>
              <button className="clear-search-btn" onClick={() => setSearchQuery("")}>
                Show All Products
              </button>
            </div>
          ) : (
            <div className="products-grid">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}

export default Home;
