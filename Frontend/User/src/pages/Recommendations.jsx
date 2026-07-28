// TravelRecommendations.jsx
import React, { useState } from 'react';
import "../styles/TravelRecommendations.css";

const TravelRecommendations = () => {
  const [activeTab, setActiveTab] = useState('top-picks');
  const [selectedDestination, setSelectedDestination] = useState('paris');
  const [showAddToItinerary, setShowAddToItinerary] = useState({});
  const [bookmarkedGems, setBookmarkedGems] = useState([]);
  const [claimedOffers, setClaimedOffers] = useState([]);
  const [addedItems, setAddedItems] = useState([]);

  const tabs = [
    { id: 'top-picks', label: '⭐ Top Picks' },
    { id: 'attractions', label: '📍 Attractions' },
    { id: 'restaurants', label: '🍽 Restaurants' },
    { id: 'hotels', label: '🏨 Hotels' },
    { id: 'events', label: '🎉 Events' },
    { id: 'shopping', label: '🛍 Shopping' }
  ];

  const destinations = [
    { id: 'paris', label: 'Paris, France' },
    { id: 'dubai', label: 'Dubai, UAE' },
    { id: 'tokyo', label: 'Tokyo, Japan' },
    { id: 'bali', label: 'Bali, Indonesia' },
    { id: 'newyork', label: 'New York, USA' }
  ];

  const featuredDestination = {
    name: 'Paris, France',
    rating: 4.9,
    image: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=1200&h=600&fit=crop',
    description: 'The City of Light offers timeless elegance, world-class art, and unforgettable cuisine.',
    bestTime: 'April to October',
    budget: '$$$ (Luxury)',
    weather: '🌤 22°C / 72°F'
  };

  const attractions = [
    {
      id: 1,
      name: 'Eiffel Tower',
      image: 'https://images.unsplash.com/photo-1543349689-9a4d426bee8e?w=400&h=300&fit=crop',
      distance: '0.5 km',
      rating: 4.8,
      fee: '€25',
      open: true
    },
    {
      id: 2,
      name: 'Louvre Museum',
      image: 'https://images.unsplash.com/photo-1564918206569-9e3d7f0def1f?w=400&h=300&fit=crop',
      distance: '1.2 km',
      rating: 4.9,
      fee: '€17',
      open: true
    },
    {
      id: 3,
      name: 'Notre-Dame',
      image: 'https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=400&h=300&fit=crop',
      distance: '2.0 km',
      rating: 4.7,
      fee: 'Free',
      open: true
    },
    {
      id: 4,
      name: 'Montmartre',
      image: 'https://images.unsplash.com/photo-1533928298208-27ff66555d8d?w=400&h=300&fit=crop',
      distance: '3.1 km',
      rating: 4.6,
      fee: 'Free',
      open: false
    }
  ];

  const restaurants = [
    {
      id: 1,
      name: 'Le Jules Verne',
      cuisine: 'French • Michelin Star',
      image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=400&h=300&fit=crop',
      rating: 4.9,
      cost: '€€€€',
      open: true
    },
    {
      id: 2,
      name: 'Cafe de Flore',
      cuisine: 'French • Café',
      image: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=400&h=300&fit=crop',
      rating: 4.7,
      cost: '€€',
      open: true
    },
    {
      id: 3,
      name: 'L\'Ambroisie',
      cuisine: 'French • Fine Dining',
      image: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=400&h=300&fit=crop',
      rating: 4.8,
      cost: '€€€€',
      open: false
    }
  ];

  const hotels = [
    {
      id: 1,
      name: 'Four Seasons Paris',
      image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=400&h=300&fit=crop',
      rating: 4.9,
      price: '€1,200',
      amenities: ['Spa', 'Pool', 'Restaurant']
    },
    {
      id: 2,
      name: 'The Ritz Paris',
      image: 'https://images.unsplash.com/photo-1582719508461-905c673771fd?w=400&h=300&fit=crop',
      rating: 4.8,
      price: '€980',
      amenities: ['Spa', 'Bar', 'Concierge']
    },
    {
      id: 3,
      name: 'Mandarin Oriental',
      image: 'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=400&h=300&fit=crop',
      rating: 4.7,
      price: '€850',
      amenities: ['Pool', 'Fitness', 'Spa']
    }
  ];

  const experiences = [
    { id: 1, name: 'Adventure', icon: '🏔️', color: '#2563EB' },
    { id: 2, name: 'Boating', icon: '⛵', color: '#10B981' },
    { id: 3, name: 'Camping', icon: '⛺', color: '#F59E0B' },
    { id: 4, name: 'Nightlife', icon: '🌙', color: '#7C3AED' },
    { id: 5, name: 'Shopping', icon: '🛍️', color: '#EF4444' },
    { id: 6, name: 'Museum', icon: '🏛️', color: '#8B5CF6' },
    { id: 7, name: 'Waterfalls', icon: '💧', color: '#06B6D4' },
    { id: 8, name: 'Photography', icon: '📸', color: '#F472B6' }
  ];

  const localFoods = [
    { id: 1, name: 'Biryani', icon: '🍛' },
    { id: 2, name: 'Dosa', icon: '🥘' },
    { id: 3, name: 'Noodles', icon: '🍜' },
    { id: 4, name: 'Thali', icon: '🍲' },
    { id: 5, name: 'Seafood', icon: '🍤' },
    { id: 6, name: 'Desserts', icon: '🍨' }
  ];

  const travelTips = {
    weather: {
      temperature: '22°C',
      humidity: '65%',
      rainChance: '20%'
    },
    currency: {
      local: 'EUR',
      rate: '1 USD = 0.85 EUR'
    },
    safety: {
      emergency: '112',
      tips: 'Safe for tourists'
    },
    transport: ['Metro', 'Bus', 'Taxi', 'Bike Rental']
  };

  const budgetData = {
    total: 3500,
    used: 2100,
    categories: {
      accommodation: 850,
      food: 450,
      transport: 300,
      activities: 350,
      shopping: 150
    }
  };

  const hiddenGems = [
    {
      id: 1,
      name: 'Canal Saint-Martin',
      image: 'https://images.unsplash.com/photo-1522083165195-3424ed129620?w=400&h=300&fit=crop',
      description: 'Hidden waterway with charming cafés',
      popularity: 87
    },
    {
      id: 2,
      name: 'Passage des Panoramas',
      image: 'https://images.unsplash.com/photo-1522093007474-d86e9bf7ba6f?w=400&h=300&fit=crop',
      description: 'Historic covered arcade',
      popularity: 79
    },
    {
      id: 3,
      name: 'Rue Crémieux',
      image: 'https://images.unsplash.com/photo-1528181304800-259b08848526?w=400&h=300&fit=crop',
      description: 'Colorful picturesque street',
      popularity: 92
    }
  ];

  // Handler Functions
  const handleSearch = () => {
    const destination = destinations.find(d => d.id === selectedDestination);
    alert(`🔍 Searching for recommendations in ${destination.label}`);
  };

  const handleTabChange = (tabId) => {
    setActiveTab(tabId);
    // You can add logic here to fetch data based on tab
  };

  const handleExplore = (name) => {
    alert(`📍 Exploring ${name}`);
  };

  const handleAddToItinerary = (item) => {
    const itemId = item.id || Math.random();
    if (!addedItems.includes(itemId)) {
      setAddedItems([...addedItems, itemId]);
      alert(`✅ Added "${item.name || 'item'}" to your itinerary!`);
    } else {
      alert(`⚠️ "${item.name || 'item'}" is already in your itinerary.`);
    }
  };

  const handleOpenMaps = (location) => {
    window.open(`https://www.google.com/maps/search/${encodeURIComponent(location)}`, '_blank');
  };

  const handleReserve = (restaurant) => {
    alert(`🍽️ Reserving table at ${restaurant.name}`);
  };

  const handleBookNow = (hotel) => {
    alert(`🏨 Booking ${hotel.name} for your stay`);
  };

  const handleBookmark = (gemId) => {
    if (bookmarkedGems.includes(gemId)) {
      setBookmarkedGems(bookmarkedGems.filter(id => id !== gemId));
      alert(`Removed from bookmarks`);
    } else {
      setBookmarkedGems([...bookmarkedGems, gemId]);
      alert(`⭐ Bookmarked!`);
    }
  };

  const handleAddAllToItinerary = () => {
    alert(`✅ Added all recommendations to your itinerary!`);
  };

  const handleViewMore = () => {
    alert(`📋 Showing more recommendations...`);
  };

  const handleAddRecommendation = () => {
    alert(`➕ Add your own recommendation`);
  };

  const handleDestinationChange = (e) => {
    setSelectedDestination(e.target.value);
  };

  const handleAddAttraction = (attraction) => {
    handleAddToItinerary(attraction);
  };

  return (
    <div className="recommendations-container">
      {/* Header */}
      <header className="recommendations-header">
        <div className="header-left">
          <h1 className="header-title">🌍 Smart Travel Recommendations</h1>
          <p className="header-subtitle">
            Discover the best attractions, restaurants, hotels and experiences based on your trip destination.
          </p>
        </div>
        <div className="header-right">
          <select 
            className="destination-select"
            value={selectedDestination}
            onChange={handleDestinationChange}
          >
            {destinations.map(dest => (
              <option key={dest.id} value={dest.id}>{dest.label}</option>
            ))}
          </select>
          <button className="search-button" onClick={handleSearch}>
            🔍 Search
          </button>
        </div>
      </header>

      {/* Tabs */}
      <div className="tabs-container">
        {tabs.map(tab => (
          <button
            key={tab.id}
            className={`tab-button ${activeTab === tab.id ? 'active' : ''}`}
            onClick={() => handleTabChange(tab.id)}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Featured Hero */}
      <section className="featured-hero">
        <div className="hero-image">
          <img src={featuredDestination.image} alt={featuredDestination.name} />
        </div>
        <div className="hero-content">
          <h2>{featuredDestination.name}</h2>
          <div className="hero-rating">⭐⭐⭐⭐⭐ {featuredDestination.rating} Rating</div>
          <p className="hero-description">{featuredDestination.description}</p>
          <div className="hero-details">
            <span>📅 {featuredDestination.bestTime}</span>
            <span>💰 {featuredDestination.budget}</span>
            <span>🌤 {featuredDestination.weather}</span>
          </div>
          <div className="hero-actions">
            <button className="btn-primary" onClick={() => handleExplore(featuredDestination.name)}>
              Explore
            </button>
            <button className="btn-secondary" onClick={() => handleAddToItinerary(featuredDestination)}>
              Add to Itinerary
            </button>
            <button className="btn-outline" onClick={() => handleOpenMaps(featuredDestination.name)}>
              Open Maps
            </button>
          </div>
        </div>
      </section>

      {/* Nearby Attractions */}
      <section className="section">
        <div className="section-header">
          <h2>Nearby Attractions</h2>
          <button className="view-all" onClick={handleViewMore}>View All →</button>
        </div>
        <div className="attractions-scroll">
          {attractions.map(attraction => (
            <div key={attraction.id} className="attraction-card">
              <img src={attraction.image} alt={attraction.name} />
              <div className="attraction-info">
                <h3>{attraction.name}</h3>
                <div className="attraction-meta">
                  <span>📍 {attraction.distance}</span>
                  <span>⭐ {attraction.rating}</span>
                </div>
                <div className="attraction-meta">
                  <span>💰 {attraction.fee}</span>
                  <span className={attraction.open ? 'open-badge' : 'closed-badge'}>
                    {attraction.open ? '🟢 Open Now' : '🔴 Closed'}
                  </span>
                </div>
                <button 
                  className="add-button" 
                  onClick={() => handleAddAttraction(attraction)}
                >
                  {addedItems.includes(attraction.id) ? '✅ Added' : '+ Add'}
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Restaurants */}
      <section className="section">
        <div className="section-header">
          <h2>Top Restaurants</h2>
          <button className="view-all" onClick={handleViewMore}>View All →</button>
        </div>
        <div className="restaurants-grid">
          {restaurants.map(restaurant => (
            <div key={restaurant.id} className="restaurant-card">
              <img src={restaurant.image} alt={restaurant.name} />
              <div className="restaurant-info">
                <h3>{restaurant.name}</h3>
                <p className="cuisine">{restaurant.cuisine}</p>
                <div className="restaurant-meta">
                  <span>⭐ {restaurant.rating}</span>
                  <span>{restaurant.cost}</span>
                  <span className={restaurant.open ? 'open-badge' : 'closed-badge'}>
                    {restaurant.open ? 'Open Now' : 'Closed'}
                  </span>
                </div>
                <button 
                  className="btn-primary small" 
                  onClick={() => handleReserve(restaurant)}
                >
                  Reserve
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Hotels */}
      <section className="section">
        <div className="section-header">
          <h2>Luxury Hotels</h2>
          <button className="view-all" onClick={handleViewMore}>View All →</button>
        </div>
        <div className="hotels-grid">
          {hotels.map(hotel => (
            <div key={hotel.id} className="hotel-card">
              <img src={hotel.image} alt={hotel.name} />
              <div className="hotel-info">
                <h3>{hotel.name}</h3>
                <div className="hotel-rating">⭐ {hotel.rating}</div>
                <p className="hotel-price">From {hotel.price}/night</p>
                <div className="hotel-amenities">
                  {hotel.amenities.map((amenity, index) => (
                    <span key={index} className="amenity-tag">{amenity}</span>
                  ))}
                </div>
                <button 
                  className="btn-primary small" 
                  onClick={() => handleBookNow(hotel)}
                >
                  Book Now
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Local Experiences */}
      <section className="section">
        <div className="section-header">
          <h2>Local Experiences</h2>
          <button className="view-all" onClick={handleViewMore}>View All →</button>
        </div>
        <div className="experiences-grid">
          {experiences.map(exp => (
            <div 
              key={exp.id} 
              className="experience-card" 
              style={{ background: exp.color }}
              onClick={() => handleExplore(exp.name)}
            >
              <div className="experience-icon">{exp.icon}</div>
              <h4>{exp.name}</h4>
            </div>
          ))}
        </div>
      </section>

      {/* Local Foods */}
      <section className="section">
        <div className="section-header">
          <h2>Local Foods to Try</h2>
        </div>
        <div className="foods-chips">
          {localFoods.map(food => (
            <div 
              key={food.id} 
              className="food-chip"
              onClick={() => handleExplore(food.name)}
            >
              {food.icon} {food.name}
            </div>
          ))}
        </div>
      </section>

      {/* Travel Tips */}
      <section className="section">
        <div className="section-header">
          <h2>Travel Tips</h2>
        </div>
        <div className="tips-grid">
          <div className="tip-card">
            <h3>🌤 Weather</h3>
            <p><strong>{travelTips.weather.temperature}</strong></p>
            <p>Humidity: {travelTips.weather.humidity}</p>
            <p>Rain: {travelTips.weather.rainChance}</p>
          </div>
          <div className="tip-card">
            <h3>💰 Currency</h3>
            <p><strong>{travelTips.currency.local}</strong></p>
            <p>{travelTips.currency.rate}</p>
          </div>
          <div className="tip-card">
            <h3>🛡 Safety</h3>
            <p><strong>Emergency: {travelTips.safety.emergency}</strong></p>
            <p>{travelTips.safety.tips}</p>
          </div>
          <div className="tip-card">
            <h3>🚗 Transport</h3>
            {travelTips.transport.map((item, index) => (
              <span key={index} className="transport-tag">{item}</span>
            ))}
          </div>
        </div>
      </section>

      {/* Budget Analytics */}
      <section className="section">
        <div className="section-header">
          <h2>Estimated Trip Cost</h2>
        </div>
        <div className="budget-card">
          <div className="budget-chart">
            <div className="circular-progress">
              <svg viewBox="0 0 120 120">
                <circle cx="60" cy="60" r="54" fill="none" stroke="#E5E7EB" strokeWidth="12"/>
                <circle 
                  cx="60" cy="60" r="54" 
                  fill="none" 
                  stroke="#2563EB" 
                  strokeWidth="12"
                  strokeDasharray="339.292"
                  strokeDashoffset={339.292 * (1 - budgetData.used / budgetData.total)}
                  strokeLinecap="round"
                  transform="rotate(-90 60 60)"
                />
              </svg>
              <div className="progress-text">
                <span className="percentage">{Math.round((budgetData.used / budgetData.total) * 100)}%</span>
                <span className="label">Budget Used</span>
              </div>
            </div>
          </div>
          <div className="budget-details">
            {Object.entries(budgetData.categories).map(([key, value]) => (
              <div key={key} className="budget-item">
                <span className="budget-label">{key.charAt(0).toUpperCase() + key.slice(1)}</span>
                <div className="budget-bar">
                  <div className="budget-fill" style={{ width: `${(value / budgetData.total) * 100}%` }}></div>
                </div>
                <span className="budget-value">${value}</span>
              </div>
            ))}
            <div className="budget-total">
              <span>Total Estimated Cost</span>
              <span className="total-value">${budgetData.total}</span>
            </div>
          </div>
        </div>
      </section>

      {/* Hidden Gems */}
      <section className="section">
        <div className="section-header">
          <h2>Hidden Gems</h2>
          <button className="view-all" onClick={handleViewMore}>View All →</button>
        </div>
        <div className="gems-grid">
          {hiddenGems.map(gem => (
            <div key={gem.id} className="gem-card">
              <img src={gem.image} alt={gem.name} />
              <div className="gem-info">
                <h3>{gem.name}</h3>
                <p>{gem.description}</p>
                <div className="gem-meta">
                  <span>🔥 {gem.popularity}% Popular</span>
                  <button 
                    className={`bookmark-btn ${bookmarkedGems.includes(gem.id) ? 'bookmarked' : ''}`}
                    onClick={() => handleBookmark(gem.id)}
                  >
                    {bookmarkedGems.includes(gem.id) ? '❤️' : '♡'}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Banner */}
      <section className="cta-banner">
        <div className="cta-content">
          <h2>Ready to explore?</h2>
          <p>Add these recommendations directly into your itinerary and budget planner.</p>
          <div className="cta-actions">
            <button className="btn-primary large" onClick={handleAddAllToItinerary}>
              Add All to Itinerary
            </button>
            <button className="btn-outline light" onClick={handleViewMore}>
              View More
            </button>
          </div>
        </div>
      </section>

      {/* FAB */}
      <button className="fab" onClick={handleAddRecommendation}>
        <span className="fab-icon">+</span>
        <span className="fab-label">Add Recommendation</span>
      </button>
    </div>
  );
};

export default TravelRecommendations;