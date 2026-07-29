// src/pages/Reviews.jsx
import React, { useState, useEffect } from 'react';
import { getReviews, getReviewSummary } from '../services/ReviewService';
import { useNavigate } from 'react-router-dom';
import "../styles/Reviews.css";

export default function Reviews() {
  const navigate = useNavigate();
  const [reviews, setReviews] = useState([]);
  const [filteredReviews, setFilteredReviews] = useState([]);
  const [summary, setSummary] = useState({
    totalReviews: 0,
    averageRating: 0,
    pendingReviews: 0,
    approvedReviews: 0,
    ratingDistribution: {
      5: 0,
      4: 0,
      3: 0,
      2: 0,
      1: 0
    }
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [filter, setFilter] = useState('all'); // all, approved, pending

  useEffect(() => {
    loadReviews();
  }, []);

  useEffect(() => {
    applyFilter();
  }, [reviews, filter]);

  const loadReviews = async () => {
    try {
      setLoading(true);
      setError(null);
      
      const reviewsResponse = await getReviews();
      const reviewsData = reviewsResponse?.data || [];
      setReviews(reviewsData);

      const summaryResponse = await getReviewSummary();
      const summaryData = summaryResponse?.data || {
        totalReviews: reviewsData.length,
        averageRating: calculateAverage(reviewsData),
        pendingReviews: reviewsData.filter(r => r.status === 'PENDING').length,
        approvedReviews: reviewsData.filter(r => r.status === 'APPROVED').length,
        ratingDistribution: calculateDistribution(reviewsData)
      };
      setSummary(summaryData);

    } catch (error) {
      console.error('Error loading reviews:', error);
      setError('Failed to load reviews. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const calculateAverage = (reviewsData) => {
    if (reviewsData.length === 0) return 0;
    const sum = reviewsData.reduce((acc, review) => acc + (review.rating || 0), 0);
    return parseFloat((sum / reviewsData.length).toFixed(1));
  };

  const calculateDistribution = (reviewsData) => {
    const dist = { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 };
    reviewsData.forEach(review => {
      const rating = Math.round(review.rating || 0);
      if (rating >= 1 && rating <= 5) {
        dist[rating] = (dist[rating] || 0) + 1;
      }
    });
    return dist;
  };

  const applyFilter = () => {
    if (filter === 'all') {
      setFilteredReviews(reviews);
    } else if (filter === 'approved') {
      setFilteredReviews(reviews.filter(r => r.status === 'APPROVED'));
    } else if (filter === 'pending') {
      setFilteredReviews(reviews.filter(r => r.status === 'PENDING'));
    } else {
      setFilteredReviews(reviews);
    }
  };

  const getRatingStars = (rating) => {
    const fullStars = Math.round(rating);
    return '⭐'.repeat(fullStars) + '☆'.repeat(5 - fullStars);
  };

  const formatDate = (dateString) => {
    if (!dateString) return 'Recently';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  };

  const getStatusBadge = (status) => {
    const statusMap = {
      'APPROVED': 'badge-approved',
      'PENDING': 'badge-pending',
      'REJECTED': 'badge-rejected'
    };
    return statusMap[status] || 'badge-pending';
  };

  const handleWriteReview = () => {
    navigate('/write-review');
  };

  const handleBackToDashboard = () => {
    navigate('/dashboard');
  };

  const getFilterCount = (type) => {
    if (type === 'all') return reviews.length;
    if (type === 'approved') return reviews.filter(r => r.status === 'APPROVED').length;
    if (type === 'pending') return reviews.filter(r => r.status === 'PENDING').length;
    return 0;
  };

  return (
    <div className="reviews-page-container">
      {/* Page Header */}
      <div className="reviews-page-header">
        <button className="back-btn" onClick={handleBackToDashboard}>
          ← Back to Dashboard
        </button>
        <h1>⭐ Reviews</h1>
        <button className="btn-write-review" onClick={handleWriteReview}>
          ✏️ Write Review
        </button>
      </div>

      <div className="reviews-content">
        {/* Summary Section */}
        <div className="reviews-summary">
          <div className="summary-stats">
            <div className="stat-item">
              <span className="stat-value">{summary.totalReviews}</span>
              <span className="stat-label">Total Reviews</span>
            </div>
            <div className="stat-item">
              <span className="stat-value">{summary.averageRating || 0}</span>
              <span className="stat-label">⭐ Average</span>
            </div>
            <div className="stat-item">
              <span className="stat-value">{summary.pendingReviews}</span>
              <span className="stat-label">Pending</span>
            </div>
            <div className="stat-item">
              <span className="stat-value">{summary.approvedReviews || 0}</span>
              <span className="stat-label">Approved</span>
            </div>
          </div>
        </div>

        {/* Rating Distribution */}
        {summary.totalReviews > 0 && (
          <div className="rating-distribution">
            <h3>Rating Distribution</h3>
            {[5, 4, 3, 2, 1].map(rating => {
              const percentage = (summary.ratingDistribution[rating] / summary.totalReviews) * 100;
              return (
                <div key={rating} className="rating-bar">
                  <span className="rating-label">{rating} ⭐</span>
                  <div className="bar-background">
                    <div 
                      className="bar-fill"
                      style={{ 
                        width: `${percentage}%`,
                        background: rating >= 4 ? '#4CAF50' : rating >= 3 ? '#FFC107' : '#FF5722'
                      }}
                    />
                  </div>
                  <span className="bar-count">{summary.ratingDistribution[rating] || 0}</span>
                </div>
              );
            })}
          </div>
        )}

        {/* Filter Buttons */}
        <div className="filter-buttons">
          <button 
            className={filter === 'all' ? 'filter-active' : ''} 
            onClick={() => setFilter('all')}
          >
            All ({getFilterCount('all')})
          </button>
          <button 
            className={filter === 'approved' ? 'filter-active' : ''} 
            onClick={() => setFilter('approved')}
          >
            Approved ({getFilterCount('approved')})
          </button>
          <button 
            className={filter === 'pending' ? 'filter-active' : ''} 
            onClick={() => setFilter('pending')}
          >
            Pending ({getFilterCount('pending')})
          </button>
        </div>

        {/* Reviews List */}
        <div className="reviews-list">
          <h3>
            {filter === 'all' && `All Reviews (${filteredReviews.length})`}
            {filter === 'approved' && `Approved Reviews (${filteredReviews.length})`}
            {filter === 'pending' && `Pending Reviews (${filteredReviews.length})`}
          </h3>
          
          {loading ? (
            <div className="loading-state">
              <div className="loading-spinner"></div>
              <p>Loading reviews...</p>
            </div>
          ) : error ? (
            <div className="error-state">
              <p>⚠️ {error}</p>
              <button onClick={loadReviews} className="retry-btn">Retry</button>
            </div>
          ) : filteredReviews.length === 0 ? (
            <div className="empty-reviews">
              <span className="empty-icon">📝</span>
              <p>
                {filter === 'all' && 'No reviews yet'}
                {filter === 'approved' && 'No approved reviews'}
                {filter === 'pending' && 'No pending reviews'}
              </p>
              <small>
                {filter === 'all' && 'Be the first to leave a review!'}
                {filter === 'approved' && 'Check back later for approved reviews'}
                {filter === 'pending' && 'All reviews have been reviewed'}
              </small>
              {filter === 'all' && (
                <button className="btn-write-review" onClick={handleWriteReview}>
                  Write Your First Review
                </button>
              )}
            </div>
          ) : (
            filteredReviews.map((review) => (
              <div key={review.id || review.reviewId} className="review-item">
                <div className="review-header">
                  <div className="reviewer-info">
                    <img 
                      src={review.userAvatar || "https://i.pravatar.cc/40"} 
                      alt={review.userName || 'User'} 
                      className="reviewer-avatar"
                    />
                    <div>
                      <strong>{review.userName || 'Anonymous'}</strong>
                      <span className="review-date">{formatDate(review.createdAt)}</span>
                    </div>
                  </div>
                  <span className="review-rating">
                    {getRatingStars(review.rating || 0)}
                  </span>
                </div>
                
                {review.tripName && (
                  <div className="review-trip">
                    ✈️ {review.tripName}
                  </div>
                )}
                
                <p className="review-comment">{review.comment || review.message}</p>
                
                {review.images && review.images.length > 0 && (
                  <div className="review-images">
                    {review.images.slice(0, 3).map((img, index) => (
                      <img 
                        key={index} 
                        src={img} 
                        alt={`Review ${index + 1}`} 
                        className="review-image"
                        onClick={() => window.open(img, '_blank')}
                      />
                    ))}
                    {review.images.length > 3 && (
                      <span className="more-images">+{review.images.length - 3} more</span>
                    )}
                  </div>
                )}
                
                <div className="review-footer">
                  <span className={`badge ${getStatusBadge(review.status)}`}>
                    {review.status?.toLowerCase() || 'pending'}
                  </span>
                  {review.likes !== undefined && (
                    <span className="review-likes">❤️ {review.likes}</span>
                  )}
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}