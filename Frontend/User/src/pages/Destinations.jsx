import "../styles/Destinations.css";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getAllDestinations } from "../services/DestinationService";
import {
  FaSearch,
  FaFilter,
  FaStar,
  FaPlaneDeparture,
  FaMapMarkerAlt,
  FaHeart,
  FaShare,
  FaCalendarAlt,
  FaUsers,
  FaClock,
  FaChevronDown,
  FaThLarge,
  FaList,
  FaArrowRight
} from "react-icons/fa";

export default function Destinations() {
  const navigate = useNavigate();
  const [destinations, setDestinations] = useState([]);
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const [viewMode, setViewMode] = useState("grid");
  const [likedDestinations, setLikedDestinations] = useState([]);

  useEffect(() => {
    loadDestinations();
  }, []);

  const loadDestinations = async () => {
    try {
      const response = await getAllDestinations();
      // Add some additional fields for demo
      const enhancedData = response.data.map((item, index) => ({
        ...item,
        imageUrl: item.imageUrl || getDemoImage(index),
        description: item.description || "Experience the beauty and culture of this amazing destination.",
        duration: `${Math.floor(Math.random() * 10) + 3} days`,
        groupSize: `${Math.floor(Math.random() * 15) + 2}-${Math.floor(Math.random() * 20) + 15} people`,
        bestTime: ["Jan-Mar", "Apr-Jun", "Jul-Sep", "Oct-Dec"][Math.floor(Math.random() * 4)],
        featured: index < 3,
        trending: Math.random() > 0.7,
        reviews: Math.floor(Math.random() * 500) + 50
      }));
      setDestinations(enhancedData);
    } catch (error) {
      console.log(error);
      // Fallback demo data
      setDestinations(getDemoDestinations());
    }
  };

  const getDemoImage = (index) => {
    const images = [
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=600&h=400&fit=crop",
      "https://images.unsplash.com/photo-1516483638261-f4dbaf036963?w=600&h=400&fit=crop",
      "https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=600&h=400&fit=crop",
      "https://images.unsplash.com/photo-1519501025264-65ba15a82390?w=600&h=400&fit=crop",
      "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&h=400&fit=crop",
      "https://images.unsplash.com/photo-1433086966358-54859d0ed716?w=600&h=400&fit=crop",
      "https://images.unsplash.com/photo-1470071459604-7b8ec44ffd7f?w=600&h=400&fit=crop",
      "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=600&h=400&fit=crop",
      "https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=600&h=400&fit=crop",
      "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=600&h=400&fit=crop",
      "https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=600&h=400&fit=crop",
      "https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=600&h=400&fit=crop"
    ];
    return images[index % images.length];
  };

  const getDemoDestinations = () => {
    const names = ["Bali", "Paris", "Maldives", "Switzerland", "Greece", "Japan", "Iceland", "New Zealand", "Thailand", "Italy"];
    const countries = ["Indonesia", "France", "Maldives", "Switzerland", "Greece", "Japan", "Iceland", "New Zealand", "Thailand", "Italy"];
    const prices = [25000, 45000, 80000, 60000, 35000, 55000, 70000, 50000, 28000, 40000];
    
    return names.map((name, index) => ({
      id: index + 1,
      name,
      country: countries[index],
      price: prices[index],
      rating: (4 + Math.random()).toFixed(1),
      imageUrl: getDemoImage(index),
      description: `Experience the beauty of ${name} with its stunning landscapes and rich culture.`,
      duration: `${Math.floor(Math.random() * 10) + 3} days`,
      groupSize: `${Math.floor(Math.random() * 15) + 2}-${Math.floor(Math.random() * 20) + 15} people`,
      bestTime: ["Jan-Mar", "Apr-Jun", "Jul-Sep", "Oct-Dec"][Math.floor(Math.random() * 4)],
      featured: index < 3,
      trending: Math.random() > 0.7,
      reviews: Math.floor(Math.random() * 500) + 50
    }));
  };

  const categories = [
    "All", "🏖️ Beach", "⛰️ Mountains", "🏙️ Cities", "🌿 Adventure", "🏛️ Heritage", "🌊 Islands"
  ];

  const toggleLike = (id) => {
    if (likedDestinations.includes(id)) {
      setLikedDestinations(likedDestinations.filter(item => item !== id));
    } else {
      setLikedDestinations([...likedDestinations, id]);
    }
  };

  const filteredDestinations = destinations.filter((item) => {
    const matchesSearch = item.name.toLowerCase().includes(search.toLowerCase()) ||
                         item.country.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = activeCategory === "All" || 
                           item.category === activeCategory ||
                           (activeCategory === "🏖️ Beach" && item.type === "beach") ||
                           (activeCategory === "⛰️ Mountains" && item.type === "mountain") ||
                           (activeCategory === "🏙️ Cities" && item.type === "city") ||
                           (activeCategory === "🌿 Adventure" && item.type === "adventure");
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="destinations-page">
      {/* Hero Section with Background */}
      <div className="hero-section">
        <div className="hero-overlay">
          <div className="hero-content">
            <div className="hero-badge">
              <FaPlaneDeparture /> Explore the World
            </div>
            <h1>Discover Your Next Adventure</h1>
            <p>Find the perfect destination for your next journey</p>
            
            <div className="hero-search-container">
              <div className="hero-search-box">
                <FaSearch className="search-icon" />
                <input
                  type="text"
                  placeholder="Search destinations, countries, or activities..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
                <button className="search-btn">Explore</button>
              </div>
            </div>

            <div className="hero-stats">
              <div className="stat-item">
                <span className="stat-number">500+</span>
                <span className="stat-label">Destinations</span>
              </div>
              <div className="stat-divider"></div>
              <div className="stat-item">
                <span className="stat-number">100+</span>
                <span className="stat-label">Countries</span>
              </div>
              <div className="stat-divider"></div>
              <div className="stat-item">
                <span className="stat-number">50K+</span>
                <span className="stat-label">Happy Travelers</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Categories Section */}
      <div className="categories-section">
        <div className="section-header">
          <h2>Explore by Category</h2>
          <p>Find destinations that match your travel style</p>
        </div>
        <div className="category-buttons">
          {categories.map((category) => (
            <button
              key={category}
              className={`category-btn ${activeCategory === category ? 'active' : ''}`}
              onClick={() => setActiveCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      {/* Results Header */}
      <div className="results-header">
        <div className="results-left">
          <h3>
            <span className="highlight">{filteredDestinations.length}</span> Destinations Found
          </h3>
          <p>Showing the best travel experiences</p>
        </div>
        <div className="results-right">
          <div className="view-toggle">
            <button 
              className={`view-btn ${viewMode === 'grid' ? 'active' : ''}`}
              onClick={() => setViewMode('grid')}
            >
              <FaThLarge />
            </button>
            <button 
              className={`view-btn ${viewMode === 'list' ? 'active' : ''}`}
              onClick={() => setViewMode('list')}
            >
              <FaList />
            </button>
          </div>
          <div className="filter-wrapper">
            <button className="filter-btn">
              <FaFilter /> Filter
            </button>
            <FaChevronDown className="filter-arrow" />
          </div>
        </div>
      </div>

      {/* Destination Cards */}
      <div className={`destination-grid ${viewMode === 'list' ? 'list-view' : ''}`}>
        {filteredDestinations.map((destination) => (
          <div
            className={`destination-card ${destination.featured ? 'featured' : ''}`}
            key={destination.id}
            onClick={() => navigate(`/destination/${destination.id}`)}
          >
            <div className="card-image-wrapper">
              <img
                src={destination.imageUrl}
                alt={destination.name}
                onError={(e) => {
                  e.target.src = "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=600&h=400&fit=crop";
                }}
              />
              {destination.trending && (
                <div className="trending-badge">🔥 Trending</div>
              )}
              {destination.featured && (
                <div className="featured-badge">⭐ Featured</div>
              )}
              <div className="card-actions">
                <button 
                  className={`like-btn ${likedDestinations.includes(destination.id) ? 'liked' : ''}`}
                  onClick={(e) => {
                    e.stopPropagation();
                    toggleLike(destination.id);
                  }}
                >
                  <FaHeart />
                </button>
                <button 
                  className="share-btn"
                  onClick={(e) => {
                    e.stopPropagation();
                    alert(`Share ${destination.name} with your friends!`);
                  }}
                >
                  <FaShare />
                </button>
              </div>
            </div>

            <div className="card-content">
              <div className="card-header">
                <div className="destination-info">
                  <h3>{destination.name}</h3>
                  <p className="country">
                    <FaMapMarkerAlt className="location-icon" />
                    {destination.country}
                  </p>
                </div>
                <div className="rating">
                  <FaStar className="star" />
                  <span className="rating-value">{destination.rating}</span>
                  <span className="reviews">({destination.reviews || 0} reviews)</span>
                </div>
              </div>

              <p className="description">{destination.description}</p>

              <div className="card-details">
                <div className="detail-item">
                  <FaClock />
                  <span>{destination.duration || "4-7 days"}</span>
                </div>
                <div className="detail-item">
                  <FaUsers />
                  <span>{destination.groupSize || "2-10 people"}</span>
                </div>
                <div className="detail-item">
                  <FaCalendarAlt />
                  <span>{destination.bestTime || "All year"}</span>
                </div>
              </div>

              <div className="card-footer">
                <div className="price-section">
                  <span className="price-amount">₹{destination.price.toLocaleString()}</span>
                  <span className="price-label">per person</span>
                </div>
                <button className="view-details-btn" onClick={(e) => {
                  e.stopPropagation();
                  navigate(`/destination/${destination.id}`);
                }}>
                  View Details <FaArrowRight className="arrow-icon" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {filteredDestinations.length === 0 && (
        <div className="no-results">
          <div className="no-results-icon">🔍</div>
          <h3>No destinations found</h3>
          <p>Try adjusting your search or filters</p>
          <button className="clear-search-btn" onClick={() => {
            setSearch("");
            setActiveCategory("All");
          }}>
            Clear Filters
          </button>
        </div>
      )}

      {/* Footer CTA */}
      <div className="cta-section">
        <div className="cta-content">
          <h2>Ready to Explore?</h2>
          <p>Book your dream destination and start your journey today</p>
          <button className="cta-btn">View All Destinations</button>
        </div>
      </div>
    </div>
  );
}