// src/pages/DestinationDetails.jsx
import "../styles/DestinationDetails.css";
import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getDestinationById } from "../services/DestinationService";
import {
  FaArrowLeft,
  FaStar,
  FaMapMarkerAlt,
  FaCalendarAlt,
  FaClock,
  FaUsers,
  FaHeart,
  FaShare,
  FaPlane,
  FaHotel,
  FaUtensils,
  FaCamera,
  FaSun,
  FaCloud,
  FaUmbrella,
  FaCheckCircle,
  FaWhatsapp,
  FaInstagram,
  FaTwitter,
  FaLink,
  FaChevronLeft,
  FaChevronRight,
  FaQuoteLeft,
  FaUserCircle
} from "react-icons/fa";

export default function DestinationDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [destination, setDestination] = useState(null);
  const [loading, setLoading] = useState(true);
  const [liked, setLiked] = useState(false);
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [showFullDescription, setShowFullDescription] = useState(false);

  useEffect(() => {
    loadDestination();
  }, [id]);

  const loadDestination = async () => {
    try {
      setLoading(true);
      const response = await getDestinationById(id);
      // If API returns data, use it, otherwise use fallback
      if (response.data) {
        setDestination(response.data);
      } else {
        // Fallback demo data
        setDestination(getDemoDestination());
      }
    } catch (error) {
      console.log("Error loading destination:", error);
      setDestination(getDemoDestination());
    } finally {
      setLoading(false);
    }
  };

  const getDemoDestination = () => {
    const destinations = {
      1: {
        id: 1,
        name: "Bali",
        country: "Indonesia",
        description: "Bali is a beautiful Indonesian island known for its forested volcanic mountains, iconic rice paddies, beaches, and coral reefs. The island is home to a rich cultural heritage with thousands of temples, traditional dances, and vibrant arts scene.",
        longDescription: "Bali offers an unforgettable experience with its stunning landscapes, rich culture, and warm hospitality. From the bustling streets of Kuta to the serene rice terraces of Ubud, every corner of Bali tells a unique story. The island's spiritual atmosphere, beautiful beaches, and world-class surfing make it a perfect destination for both relaxation and adventure.",
        price: 25000,
        rating: 4.8,
        reviews: 1250,
        imageUrl: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1200&h=600&fit=crop",
        images: [
          "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&h=500&fit=crop",
          "https://images.unsplash.com/photo-1516483638261-f4dbaf036963?w=800&h=500&fit=crop",
          "https://images.unsplash.com/photo-1533105079780-92b9be482077?w=800&h=500&fit=crop",
          "https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=800&h=500&fit=crop",
          "https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=800&h=500&fit=crop"
        ],
        bestTime: "April to October",
        duration: "5-7 days",
        groupSize: "2-10 people",
        weather: "Tropical, 27-32°C",
        activities: ["Surfing", "Temple Tours", "Rice Terrace Walks", "Snorkeling", "Cooking Classes"],
        highlights: [
          "Ubud Monkey Forest",
          "Tanah Lot Temple",
          "Tegallalang Rice Terraces",
          "Mount Batur Sunrise Trek",
          "Nusa Penida Island"
        ],
        amenities: ["Free WiFi", "Airport Transfer", "Guide Included", "Insurance", "24/7 Support"]
      },
      // Add more destinations as needed
    };
    return destinations[id] || destinations[1];
  };

  if (loading) {
    return (
      <div className="details-loading">
        <div className="loading-spinner"></div>
        <p>Loading destination details...</p>
      </div>
    );
  }

  if (!destination) {
    return (
      <div className="details-error">
        <h2>Destination not found</h2>
        <button onClick={() => navigate("/destinations")}>Back to Destinations</button>
      </div>
    );
  }

  const nextImage = () => {
    setActiveImageIndex((prev) => (prev + 1) % destination.images.length);
  };

  const prevImage = () => {
    setActiveImageIndex((prev) => (prev - 1 + destination.images.length) % destination.images.length);
  };

  return (
    <div className="destination-details-page">
      {/* Back Button */}
      <button className="back-btn" onClick={() => navigate("/destinations")}>
        <FaArrowLeft /> Back to Destinations
      </button>

      {/* Hero Section */}
      <div className="details-hero">
        <div className="hero-image-container">
          <img 
            src={destination.images?.[activeImageIndex] || destination.imageUrl} 
            alt={destination.name}
            className="hero-image"
          />
          <div className="hero-overlay">
            <button className="hero-nav-btn prev" onClick={prevImage}>
              <FaChevronLeft />
            </button>
            <button className="hero-nav-btn next" onClick={nextImage}>
              <FaChevronRight />
            </button>
            <div className="image-dots">
              {destination.images?.map((_, index) => (
                <span 
                  key={index} 
                  className={`dot ${index === activeImageIndex ? 'active' : ''}`}
                  onClick={() => setActiveImageIndex(index)}
                />
              ))}
            </div>
          </div>
        </div>
        <div className="hero-actions">
          <button className={`like-btn ${liked ? 'liked' : ''}`} onClick={() => setLiked(!liked)}>
            <FaHeart /> {liked ? 'Liked' : 'Like'}
          </button>
          <button className="share-btn">
            <FaShare /> Share
          </button>
        </div>
      </div>

      {/* Content Grid */}
      <div className="details-content">
        {/* Left Column - Main Content */}
        <div className="details-main">
          <div className="details-header">
            <div className="header-left">
              <h1>{destination.name}</h1>
              <p className="location">
                <FaMapMarkerAlt /> {destination.country}
              </p>
              <div className="rating-reviews">
                <span className="rating">
                  <FaStar className="star" /> {destination.rating}
                </span>
                <span className="reviews">({destination.reviews || 0} reviews)</span>
              </div>
            </div>
            <div className="price-badge">
              <span className="price-amount">₹{destination.price.toLocaleString()}</span>
              <span className="price-label">per person</span>
            </div>
          </div>

          {/* Quick Info */}
          <div className="quick-info">
            <div className="info-item">
              <FaCalendarAlt />
              <div>
                <span className="info-label">Best Time</span>
                <span className="info-value">{destination.bestTime}</span>
              </div>
            </div>
            <div className="info-item">
              <FaClock />
              <div>
                <span className="info-label">Duration</span>
                <span className="info-value">{destination.duration}</span>
              </div>
            </div>
            <div className="info-item">
              <FaUsers />
              <div>
                <span className="info-label">Group Size</span>
                <span className="info-value">{destination.groupSize}</span>
              </div>
            </div>
            <div className="info-item">
              <FaSun />
              <div>
                <span className="info-label">Weather</span>
                <span className="info-value">{destination.weather}</span>
              </div>
            </div>
          </div>

          {/* Description */}
          <div className="description-section">
            <h2>About {destination.name}</h2>
            <p className={`description-text ${showFullDescription ? 'expanded' : ''}`}>
              {showFullDescription ? destination.longDescription || destination.description : destination.description}
            </p>
            {destination.longDescription && (
              <button 
                className="read-more-btn"
                onClick={() => setShowFullDescription(!showFullDescription)}
              >
                {showFullDescription ? 'Read Less' : 'Read More'}
              </button>
            )}
          </div>

          {/* Highlights */}
          <div className="highlights-section">
            <h2>✨ Highlights</h2>
            <div className="highlights-grid">
              {destination.highlights?.map((highlight, index) => (
                <div key={index} className="highlight-item">
                  <FaCheckCircle className="check-icon" />
                  {highlight}
                </div>
              ))}
            </div>
          </div>

          {/* Activities */}
          <div className="activities-section">
            <h2>🎯 Activities</h2>
            <div className="activities-grid">
              {destination.activities?.map((activity, index) => (
                <div key={index} className="activity-item">
                  <div className="activity-icon">🎯</div>
                  <span>{activity}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Amenities */}
          <div className="amenities-section">
            <h2>✅ What's Included</h2>
            <div className="amenities-grid">
              {destination.amenities?.map((amenity, index) => (
                <div key={index} className="amenity-item">
                  <FaCheckCircle className="amenity-check" />
                  {amenity}
                </div>
              ))}
            </div>
          </div>

          {/* Reviews */}
          <div className="reviews-section">
            <h2>💬 Reviews</h2>
            <div className="review-card">
              <div className="review-header">
                <FaUserCircle className="user-icon" />
                <div>
                  <h4>Sarah Johnson</h4>
                  <div className="review-rating">
                    <FaStar className="star" />
                    <FaStar className="star" />
                    <FaStar className="star" />
                    <FaStar className="star" />
                    <FaStar className="star" />
                  </div>
                </div>
              </div>
              <p>"Amazing experience! The guides were incredibly knowledgeable and the scenery was breathtaking. Highly recommend this destination!"</p>
              <span className="review-date">2 weeks ago</span>
            </div>
            <div className="review-card">
              <div className="review-header">
                <FaUserCircle className="user-icon" />
                <div>
                  <h4>Mike Thompson</h4>
                  <div className="review-rating">
                    <FaStar className="star" />
                    <FaStar className="star" />
                    <FaStar className="star" />
                    <FaStar className="star" />
                    <FaStar className="star" />
                  </div>
                </div>
              </div>
              <p>"Everything was perfectly organized. The accommodations were comfortable and the food was delicious. Can't wait to come back!"</p>
              <span className="review-date">1 month ago</span>
            </div>
          </div>
        </div>

        {/* Right Column - Sidebar */}
        <div className="details-sidebar">
          <div className="sidebar-card booking-card">
            <h3>Book This Trip</h3>
            <div className="booking-price">
              <span className="price-amount">₹{destination.price.toLocaleString()}</span>
              <span className="price-label">per person</span>
            </div>
            
            <div className="booking-form">
              <div className="form-group">
                <label>Travel Date</label>
                <input type="date" className="form-input" />
              </div>
              <div className="form-group">
                <label>Number of Travelers</label>
                <select className="form-input">
                  <option>1 Traveler</option>
                  <option>2 Travelers</option>
                  <option>3 Travelers</option>
                  <option>4 Travelers</option>
                  <option>5+ Travelers</option>
                </select>
              </div>
              <button className="book-now-btn">Book Now</button>
            </div>

            <div className="booking-features">
              <div className="feature">
                <FaCheckCircle className="feature-icon" />
                Free Cancellation
              </div>
              <div className="feature">
                <FaCheckCircle className="feature-icon" />
                Best Price Guarantee
              </div>
              <div className="feature">
                <FaCheckCircle className="feature-icon" />
                Reserve Now & Pay Later
              </div>
            </div>
          </div>

          <div className="sidebar-card share-card">
            <h3>Share This Trip</h3>
            <div className="share-buttons">
              <button className="share-platform whatsapp"><FaWhatsapp /></button>
              <button className="share-platform instagram"><FaInstagram /></button>
              <button className="share-platform twitter"><FaTwitter /></button>
              <button className="share-platform link"><FaLink /></button>
            </div>
          </div>

          <div className="sidebar-card weather-card">
            <h3>🌤 Weather</h3>
            <div className="weather-info">
              <div className="weather-temp">
                <span className="temp">28°C</span>
                <span className="condition">Sunny</span>
              </div>
              <div className="weather-details">
                <div className="weather-detail">
                  <span>💧 Humidity</span>
                  <span>65%</span>
                </div>
                <div className="weather-detail">
                  <span>💨 Wind</span>
                  <span>12 km/h</span>
                </div>
                <div className="weather-detail">
                  <span>🌡️ Feels Like</span>
                  <span>30°C</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Similar Destinations */}
      <div className="similar-destinations">
        <h2>You Might Also Like</h2>
        <div className="similar-grid">
          {[1, 2, 3].map((item) => (
            <div key={item} className="similar-card" onClick={() => navigate(`/destination/${item}`)}>
              <img 
                src={`https://images.unsplash.com/photo-${item === 1 ? '1507525428034-b723cf961d3e' : item === 2 ? '1516483638261-f4dbaf036963' : '1501785888041-af3ef285b470'}?w=400&h=300&fit=crop`}
                alt="Similar destination"
              />
              <div className="similar-info">
                <h4>{item === 1 ? 'Maldives' : item === 2 ? 'Switzerland' : 'Greece'}</h4>
                <p className="similar-country">{item === 1 ? 'Maldives' : item === 2 ? 'Switzerland' : 'Greece'}</p>
                <div className="similar-rating">
                  <FaStar className="star" /> {(4 + Math.random()).toFixed(1)}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}