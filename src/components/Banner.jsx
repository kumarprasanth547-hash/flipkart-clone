import { useState, useEffect } from "react";
import "./Banner.css";

function Banner() {
  const [currentSlide, setCurrentSlide] = useState(0);

  const banners = [
    {
      id: 1,
      theme: "tv-theme",
      badge: "⚡ BIG BACHAT DAYS",
      title: '55" 4K smart TVs',
      priceText: "From ₹2,352/m*",
      subtext: "Upgrade to a bigger screen",
      image: "https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=800&auto=format&fit=crop&q=80",
      ctaText: "Shop TVs Now"
    },
    {
      id: 2,
      theme: "phone-theme",
      badge: "boltt | Flipkart Unique",
      title: "Next smartphone revolution",
      priceText: "Launching 25th Aug, 12 PM",
      subtext: "Built for innovation, trusted by millions",
      image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=800&auto=format&fit=crop&q=80",
      isAd: true,
      ctaText: "Notify Me"
    },
    {
      id: 3,
      theme: "poco-theme",
      badge: "POCO",
      title: "POCO M8 POWER 5G",
      priceText: "Launch tomorrow, 12 PM",
      subtext: "3 days battery | AMOLED display",
      image: "https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=800&auto=format&fit=crop&q=80",
      ctaText: "Explore POCO"
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % banners.length);
    }, 4000);
    return () => clearInterval(timer);
  }, [banners.length]);

  return (
    <div className="hero-banner-section">
      <div className="banner-grid-container">
        {banners.map((b, idx) => (
          <div key={b.id} className={`banner-card ${b.theme} ${idx === currentSlide ? "featured" : ""}`}>
            <div className="banner-content">
              <span className="banner-badge">{b.badge}</span>
              <h2 className="banner-title">{b.title}</h2>
              <div className="banner-price">{b.priceText}</div>
              <p className="banner-subtext">{b.subtext}</p>
            </div>
            <div className="banner-image-box">
              <img src={b.image} alt={b.title} />
              {b.isAd && <span className="ad-tag">AD</span>}
            </div>
          </div>
        ))}
      </div>

      <div className="banner-dots">
        {banners.map((_, idx) => (
          <span
            key={idx}
            className={`dot ${idx === currentSlide ? "active" : ""}`}
            onClick={() => setCurrentSlide(idx)}
          ></span>
        ))}
      </div>
    </div>
  );
}

export default Banner;
