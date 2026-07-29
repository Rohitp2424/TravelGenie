// src/pages/WriteReview.jsx
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { submitReview } from '../services/ReviewService';
import { getAllTrips } from '../services/TripService';
import "../styles/WriteReview.css";

export default function WriteReview() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [trips, setTrips] = useState([]);
  const [formData, setFormData] = useState({
    tripId: '',
    tripName: '',
    rating: 5,
    comment: '',
    images: []
  });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    loadTrips();
  }, []);

  const loadTrips = async () => {
    try {
      const response = await getAllTrips();
      const tripsData = response?.data?.trips || response?.data || [];
      setTrips(tripsData);
    } catch (error) {
      console.error('Error loading trips:', error);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Validate
    const newErrors = {};
    if (!formData.tripId) newErrors.tripId = 'Please select a trip';
    if (!formData.comment || formData.comment.trim().length < 10) {
      newErrors.comment = 'Please provide a comment (minimum 10 characters)';
    }
    if (formData.rating < 1 || formData.rating > 5) {
      newErrors.rating = 'Please select a rating (1-5 stars)';
    }
    
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    try {
      setLoading(true);
      await submitReview(formData);
      setSubmitted(true);
      
      // Show success message and redirect after 2 seconds
      setTimeout(() => {
        navigate('/reviews');
      }, 2000);
      
    } catch (error) {
      console.error('Error submitting review:', error);
      alert('Failed to submit review. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const handleTripSelect = (e) => {
    const tripId = e.target.value;
    const selectedTrip = trips.find(trip => trip.tripId === tripId);
    setFormData(prev => ({ 
      ...prev, 
      tripId: tripId,
      tripName: selectedTrip?.tripName || ''
    }));
    if (errors.tripId) {
      setErrors(prev => ({ ...prev, tripId: '' }));
    }
  };

  const handleRatingClick = (rating) => {
    setFormData(prev => ({ ...prev, rating }));
    if (errors.rating) {
      setErrors(prev => ({ ...prev, rating: '' }));
    }
  };

  const getRatingLabel = (rating) => {
    const labels = {
      5: '🌟 Excellent - Exceeded Expectations',
      4: '😊 Good - Enjoyed the Experience',
      3: '👍 Average - Met Expectations',
      2: '🙁 Below Average - Needs Improvement',
      1: '😞 Poor - Very Disappointed'
    };
    return labels[rating] || '';
  };

  const handleBack = () => {
    navigate('/reviews');
  };

  // Success Screen
  if (submitted) {
    return (
      <div className="write-review-container">
        <div className="write-review-card success-card">
          <div className="success-icon">✅</div>
          <h1>Review Submitted!</h1>
          <p>Thank you for sharing your experience. Your review has been submitted successfully.</p>
          <p className="review-status">Status: <span className="badge-pending">Pending Review</span></p>
          <button className="btn-submit" onClick={() => navigate('/reviews')}>
            View All Reviews
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="write-review-container">
      <div className="write-review-card">
        <div className="write-review-header">
          <button className="back-btn" onClick={handleBack}>
            ← Back to Reviews
          </button>
          <h1>✏️ Write a Review</h1>
          <div></div> {/* Spacer for alignment */}
        </div>
        
        <p className="subtitle">Share your travel experience with others</p>

        <form onSubmit={handleSubmit}>
          {/* Select Trip */}
          <div className="form-group">
            <label>Which trip are you reviewing? <span className="required">*</span></label>
            <select
              name="tripId"
              value={formData.tripId}
              onChange={handleTripSelect}
              className={errors.tripId ? 'error' : ''}
            >
              <option value="">Select a trip...</option>
              {trips.map(trip => (
                <option key={trip.tripId} value={trip.tripId}>
                  {trip.tripName} - {trip.destinationCity}
                </option>
              ))}
            </select>
            {errors.tripId && <span className="error-message">{errors.tripId}</span>}
          </div>

          {/* Rating */}
          <div className="form-group">
            <label>Your Rating <span className="required">*</span></label>
            <div className="rating-selector">
              {[1, 2, 3, 4, 5].map(star => (
                <button
                  key={star}
                  type="button"
                  className={`star-btn ${formData.rating >= star ? 'active' : ''}`}
                  onClick={() => handleRatingClick(star)}
                >
                  {formData.rating >= star ? '⭐' : '☆'}
                </button>
              ))}
            </div>
            <div className="rating-label">
              {getRatingLabel(formData.rating)}
            </div>
            {errors.rating && <span className="error-message">{errors.rating}</span>}
          </div>

          {/* Comment */}
          <div className="form-group">
            <label>Your Review <span className="required">*</span></label>
            <textarea
              name="comment"
              value={formData.comment}
              onChange={handleChange}
              placeholder="Tell us about your experience... (minimum 10 characters)"
              rows={5}
              className={errors.comment ? 'error' : ''}
            />
            <div className="char-count">
              {formData.comment.length}/1000 characters
              {formData.comment.length < 10 && formData.comment.length > 0 && 
                <span className="char-warning"> (Need at least 10 characters)</span>
              }
            </div>
            {errors.comment && <span className="error-message">{errors.comment}</span>}
          </div>

          {/* Optional: Image Upload */}
          <div className="form-group">
            <label>Add Photos (Optional)</label>
            <div className="image-upload-area">
              <input
                type="file"
                accept="image/*"
                multiple
                onChange={(e) => {
                  const files = Array.from(e.target.files);
                  if (files.length > 0) {
                    // You can implement image upload logic here
                    setFormData(prev => ({ 
                      ...prev, 
                      images: files.map(f => URL.createObjectURL(f)) 
                    }));
                  }
                }}
                className="image-input"
              />
              <div className="upload-placeholder">
                <span>📸</span>
                <p>Click to upload images</p>
                <small>JPG, PNG, GIF up to 5MB</small>
              </div>
            </div>
            {formData.images.length > 0 && (
              <div className="image-preview">
                {formData.images.map((img, index) => (
                  <img key={index} src={img} alt={`Preview ${index + 1}`} />
                ))}
              </div>
            )}
          </div>

          <div className="form-actions">
            <button 
              type="button" 
              className="btn-cancel"
              onClick={handleBack}
            >
              Cancel
            </button>
            <button 
              type="submit" 
              className="btn-submit"
              disabled={loading}
            >
              {loading ? 'Submitting...' : 'Submit Review ✨'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}