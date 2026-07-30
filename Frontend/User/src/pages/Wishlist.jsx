import "../styles/Wishlist.css";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { 
    FaHeart, 
    FaStar, 
    FaMapMarkerAlt, 
    FaCalendarAlt, 
    FaUsers, 
    FaPlane, 
    FaHotel, 
    FaTrash, 
    FaShareAlt,
    FaEye,
    FaRegHeart,
    FaChevronLeft,
    FaChevronRight,
    FaFilter,
    FaSort,
    FaSearch
} from "react-icons/fa";

export default function Wishlist() {
    const navigate = useNavigate();
    const [filter, setFilter] = useState("all");
    const [searchTerm, setSearchTerm] = useState("");

    const wishlist = [
        {
            id: 1,
            name: "Bali",
            country: "Indonesia",
            rating: 4.8,
            reviews: 1243,
            price: "₹18,500",
            originalPrice: "₹22,000",
            image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=400&h=300&fit=crop",
            category: "beach",
            duration: "6 Days",
            bestTime: "April-October",
            description: "Experience paradise with stunning beaches, vibrant culture, and lush rice terraces."
        },
        {
            id: 2,
            name: "Paris",
            country: "France",
            rating: 4.7,
            reviews: 2156,
            price: "₹30,000",
            originalPrice: null,
            image: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=400&h=300&fit=crop",
            category: "city",
            duration: "5 Days",
            bestTime: "June-August",
            description: "The city of love offers iconic landmarks, world-class art, and exquisite cuisine."
        },
        {
            id: 3,
            name: "Maldives",
            country: "Maldives",
            rating: 4.9,
            reviews: 876,
            price: "₹35,000",
            originalPrice: "₹45,000",
            image: "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?w=400&h=300&fit=crop",
            category: "beach",
            duration: "7 Days",
            bestTime: "November-April",
            description: "Luxury overwater villas, crystal clear waters, and pristine white sandy beaches."
        },
        {
            id: 4,
            name: "Tokyo",
            country: "Japan",
            rating: 4.8,
            reviews: 1987,
            price: "₹28,000",
            originalPrice: null,
            image: "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=400&h=300&fit=crop",
            category: "city",
            duration: "7 Days",
            bestTime: "March-May",
            description: "A perfect blend of ultra-modern and traditional, with incredible food and culture."
        },
        {
            id: 5,
            name: "Santorini",
            country: "Greece",
            rating: 4.9,
            reviews: 1567,
            price: "₹25,000",
            originalPrice: "₹28,000",
            image: "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?w=400&h=300&fit=crop",
            category: "beach",
            duration: "5 Days",
            bestTime: "May-September",
            description: "Iconic white-washed buildings, stunning sunsets, and crystal clear Aegean waters."
        },
        {
            id: 6,
            name: "New York",
            country: "USA",
            rating: 4.6,
            reviews: 2345,
            price: "₹32,000",
            originalPrice: null,
            image: "https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?w=400&h=300&fit=crop",
            category: "city",
            duration: "6 Days",
            bestTime: "September-November",
            description: "The city that never sleeps - iconic skyline, Broadway shows, and endless attractions."
        }
    ];

    const filteredWishlist = wishlist.filter(item => {
        const matchesSearch = item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                             item.country.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesFilter = filter === "all" || item.category === filter;
        return matchesSearch && matchesFilter;
    });

    const handleRemove = (id, name) => {
        if (window.confirm(`Are you sure you want to remove ${name} from your wishlist?`)) {
            // Remove logic would go here
            alert(`${name} removed from wishlist`);
        }
    };

    return (
        <div className="wishlist-page">
            {/* Hero Section */}
            <div className="wishlist-hero">
                <div className="hero-content">
                    <h1>
                        <FaHeart className="hero-icon" />
                        My Wishlist
                    </h1>
                    <p>Your curated collection of dream destinations</p>
                </div>
                <div className="hero-stats">
                    <div className="stat-item">
                        <span className="stat-number">{wishlist.length}</span>
                        <span className="stat-label">Destinations</span>
                    </div>
                    <div className="stat-item">
                        <span className="stat-number">
                            {wishlist.reduce((avg, item) => avg + item.rating, 0) / wishlist.length}
                        </span>
                        <span className="stat-label">Avg Rating</span>
                    </div>
                    <div className="stat-item">
                        <span className="stat-number">
                            {wishlist.filter(item => item.originalPrice).length}
                        </span>
                        <span className="stat-label">Deals Available</span>
                    </div>
                </div>
            </div>

            {/* Search and Filter Section */}
            <div className="wishlist-controls">
                <div className="search-wrapper">
                    <FaSearch className="search-icon" />
                    <input
                        type="text"
                        placeholder="Search destinations..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="search-input"
                    />
                </div>
                <div className="filter-buttons">
                    <button 
                        className={`filter-btn ${filter === "all" ? "active" : ""}`}
                        onClick={() => setFilter("all")}
                    >
                        All
                    </button>
                    <button 
                        className={`filter-btn ${filter === "beach" ? "active" : ""}`}
                        onClick={() => setFilter("beach")}
                    >
                        <FaPlane /> Beaches
                    </button>
                    <button 
                        className={`filter-btn ${filter === "city" ? "active" : ""}`}
                        onClick={() => setFilter("city")}
                    >
                        <FaHotel /> Cities
                    </button>
                </div>
            </div>

            {/* Wishlist Grid */}
            <div className="wishlist-container">
                {filteredWishlist.length === 0 ? (
                    <div className="empty-wishlist">
                        <FaRegHeart className="empty-icon" />
                        <h2>No destinations found</h2>
                        <p>Try adjusting your search or filters</p>
                        <button 
                            className="explore-btn"
                            onClick={() => {
                                setSearchTerm("");
                                setFilter("all");
                            }}
                        >
                            Clear Filters
                        </button>
                    </div>
                ) : (
                    filteredWishlist.map((item) => (
                        <div className="wishlist-card" key={item.id}>
                            <div className="card-image-wrapper">
                                <img 
                                    src={item.image} 
                                    alt={item.name} 
                                    className="card-image"
                                    loading="lazy"
                                />
                                <div className="card-badges">
                                    {item.originalPrice && (
                                        <span className="badge discount">
                                            Save {Math.round(((item.originalPrice.replace(/[₹,]/g, '') - item.price.replace(/[₹,]/g, '')) / item.originalPrice.replace(/[₹,]/g, '')) * 100)}%
                                        </span>
                                    )}
                                    <span className="badge rating">
                                        <FaStar /> {item.rating}
                                    </span>
                                </div>
                                <button 
                                    className="favorite-btn active"
                                    onClick={() => handleRemove(item.id, item.name)}
                                >
                                    <FaHeart />
                                </button>
                            </div>

                            <div className="card-body">
                                <div className="card-header">
                                    <div>
                                        <h2 className="destination-name">{item.name}</h2>
                                        <div className="location-info">
                                            <FaMapMarkerAlt className="location-icon" />
                                            <span>{item.country}</span>
                                        </div>
                                    </div>
                                    <div className="price-tag">
                                        <span className="price">{item.price}</span>
                                        {item.originalPrice && (
                                            <span className="original-price">{item.originalPrice}</span>
                                        )}
                                        <span className="price-label">per person</span>
                                    </div>
                                </div>

                                <p className="destination-description">{item.description}</p>

                                <div className="card-details">
                                    <div className="detail-item">
                                        <FaCalendarAlt className="detail-icon" />
                                        <span>{item.duration}</span>
                                    </div>
                                    <div className="detail-item">
                                        <FaUsers className="detail-icon" />
                                        <span>Best: {item.bestTime}</span>
                                    </div>
                                    <div className="detail-item">
                                        <FaStar className="detail-icon star" />
                                        <span>{item.reviews} reviews</span>
                                    </div>
                                </div>

                                <div className="card-actions">
                                    <button
                                        className="plan-btn primary"
                                        onClick={() => navigate("/trip-dashboard")}
                                    >
                                        <FaPlane /> Plan Trip
                                    </button>
                                    <div className="action-group">
                                        <button
                                            className="action-btn view-btn"
                                            onClick={() => navigate(`/destination/${item.id}`)}
                                            title="View Details"
                                        >
                                            <FaEye />
                                        </button>
                                        <button
                                            className="action-btn share-btn"
                                            onClick={() => {
                                                navigator.clipboard?.writeText(`${item.name}, ${item.country}`);
                                                alert("Destination copied to clipboard!");
                                            }}
                                            title="Share"
                                        >
                                            <FaShareAlt />
                                        </button>
                                        <button
                                            className="action-btn remove-btn"
                                            onClick={() => handleRemove(item.id, item.name)}
                                            title="Remove"
                                        >
                                            <FaTrash />
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))
                )}
            </div>

            {/* Floating Action Button */}
            <button 
                className="fab-explore"
                onClick={() => navigate("/explore")}
            >
                <FaSearch />
                <span>Explore More</span>
            </button>
        </div>
    );
}