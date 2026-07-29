// src/services/ReviewService.js
// This is a static service with dummy data

// Dummy reviews data
const DUMMY_REVIEWS = [
  {
    id: 1,
    reviewId: 1,
    userName: "John Doe",
    userAvatar: "https://i.pravatar.cc/40?img=1",
    tripName: "Paris Getaway",
    tripId: "trip_001",
    rating: 5,
    comment: "Amazing experience! The Eiffel Tower was breathtaking. Highly recommend this trip to everyone!",
    status: "APPROVED",
    createdAt: "2024-12-15T10:30:00Z",
    likes: 12,
    images: [
      "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=100&h=100&fit=crop",
      "https://images.unsplash.com/photo-1499856871958-5b9627545d1a?w=100&h=100&fit=crop"
    ]
  },
  {
    id: 2,
    reviewId: 2,
    userName: "Sarah Wilson",
    userAvatar: "https://i.pravatar.cc/40?img=2",
    tripName: "Bali Paradise",
    tripId: "trip_002",
    rating: 5,
    comment: "Beautiful beaches and incredible culture! The local food was amazing. Will definitely come back!",
    status: "APPROVED",
    createdAt: "2024-12-10T14:20:00Z",
    likes: 8,
    images: [
      "https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=100&h=100&fit=crop"
    ]
  },
  {
    id: 3,
    reviewId: 3,
    userName: "Mike Johnson",
    userAvatar: "https://i.pravatar.cc/40?img=3",
    tripName: "Tokyo Adventure",
    tripId: "trip_003",
    rating: 4,
    comment: "Great trip! The city is amazing and the people are friendly. Would recommend visiting during spring.",
    status: "PENDING",
    createdAt: "2024-12-08T09:15:00Z",
    likes: 5,
    images: []
  },
  {
    id: 4,
    reviewId: 4,
    userName: "Emily Davis",
    userAvatar: "https://i.pravatar.cc/40?img=4",
    tripName: "Rome Historical Tour",
    tripId: "trip_004",
    rating: 5,
    comment: "Incredible historical sites! The Colosseum and Vatican City were unforgettable experiences.",
    status: "APPROVED",
    createdAt: "2024-12-05T16:45:00Z",
    likes: 15,
    images: [
      "https://images.unsplash.com/photo-1552832230-c0197dd311b5?w=100&h=100&fit=crop",
      "https://images.unsplash.com/photo-1562675972-4135b5b1b3e9?w=100&h=100&fit=crop"
    ]
  },
  {
    id: 5,
    reviewId: 5,
    userName: "David Chen",
    userAvatar: "https://i.pravatar.cc/40?img=5",
    tripName: "Dubai Luxury",
    tripId: "trip_005",
    rating: 4,
    comment: "Amazing city! The Burj Khalifa and desert safari were highlights. A bit expensive but worth it.",
    status: "APPROVED",
    createdAt: "2024-12-01T11:00:00Z",
    likes: 7,
    images: [
      "https://images.unsplash.com/photo-1518684079-3c830dcef090?w=100&h=100&fit=crop"
    ]
  },
  {
    id: 6,
    reviewId: 6,
    userName: "Lisa Park",
    userAvatar: "https://i.pravatar.cc/40?img=6",
    tripName: "Swiss Alps",
    tripId: "trip_006",
    rating: 5,
    comment: "The mountains were absolutely stunning! Great hiking trails and amazing views everywhere.",
    status: "PENDING",
    createdAt: "2024-11-28T08:30:00Z",
    likes: 3,
    images: []
  }
];

// ============================================
// GET ALL REVIEWS
// ============================================
export const getReviews = async () => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        data: DUMMY_REVIEWS
      });
    }, 500);
  });
};

// ============================================
// GET REVIEW SUMMARY
// ============================================
export const getReviewSummary = async () => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const totalReviews = DUMMY_REVIEWS.length;
      const pendingReviews = DUMMY_REVIEWS.filter(r => r.status === 'PENDING').length;
      const approvedReviews = DUMMY_REVIEWS.filter(r => r.status === 'APPROVED').length;
      
      const averageRating = totalReviews > 0 
        ? (DUMMY_REVIEWS.reduce((sum, r) => sum + r.rating, 0) / totalReviews)
        : 0;

      // Calculate rating distribution
      const ratingDistribution = { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 };
      DUMMY_REVIEWS.forEach(review => {
        const rating = Math.round(review.rating || 0);
        if (rating >= 1 && rating <= 5) {
          ratingDistribution[rating] = (ratingDistribution[rating] || 0) + 1;
        }
      });

      resolve({
        data: {
          totalReviews,
          averageRating: parseFloat(averageRating.toFixed(1)),
          pendingReviews,
          approvedReviews,
          ratingDistribution
        }
      });
    }, 300);
  });
};

// ============================================
// GET RECENT REVIEWS
// ============================================
export const getRecentReviews = async (limit = 5) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const sorted = [...DUMMY_REVIEWS].sort((a, b) => 
        new Date(b.createdAt) - new Date(a.createdAt)
      );
      resolve({
        data: sorted.slice(0, limit)
      });
    }, 300);
  });
};

// ============================================
// SUBMIT A REVIEW
// ============================================
export const submitReview = async (reviewData) => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      // Validate required fields
      if (!reviewData.tripId) {
        reject({ message: 'Trip ID is required' });
        return;
      }
      if (!reviewData.comment || reviewData.comment.trim().length < 10) {
        reject({ message: 'Comment must be at least 10 characters long' });
        return;
      }
      if (!reviewData.rating || reviewData.rating < 1 || reviewData.rating > 5) {
        reject({ message: 'Rating must be between 1 and 5' });
        return;
      }

      const newReview = {
        id: DUMMY_REVIEWS.length + 1,
        reviewId: DUMMY_REVIEWS.length + 1,
        userName: "You",
        userAvatar: "https://i.pravatar.cc/40?img=7",
        status: "PENDING",
        createdAt: new Date().toISOString(),
        likes: 0,
        images: reviewData.images || [],
        tripName: reviewData.tripName || "Unknown Trip",
        tripId: reviewData.tripId,
        rating: parseInt(reviewData.rating),
        comment: reviewData.comment.trim()
      };
      
      DUMMY_REVIEWS.unshift(newReview);
      resolve({
        data: newReview,
        message: "Review submitted successfully!"
      });
    }, 800);
  });
};

// ============================================
// GET REVIEWS FOR A SPECIFIC TRIP
// ============================================
export const getTripReviews = async (tripId) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const tripReviews = DUMMY_REVIEWS.filter(r => r.tripId === tripId);
      resolve({
        data: tripReviews
      });
    }, 300);
  });
};

// ============================================
// DELETE A REVIEW
// ============================================
export const deleteReview = async (reviewId) => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const index = DUMMY_REVIEWS.findIndex(r => r.id === reviewId || r.reviewId === reviewId);
      if (index > -1) {
        const deletedReview = DUMMY_REVIEWS.splice(index, 1);
        resolve({
          data: { success: true, deletedReview: deletedReview[0] },
          message: "Review deleted successfully!"
        });
      } else {
        reject({ message: "Review not found" });
      }
    }, 500);
  });
};

// ============================================
// UPDATE REVIEW STATUS (for admin)
// ============================================
export const updateReviewStatus = async (reviewId, status) => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const review = DUMMY_REVIEWS.find(r => r.id === reviewId || r.reviewId === reviewId);
      if (review) {
        review.status = status;
        resolve({
          data: review,
          message: `Review status updated to ${status}!`
        });
      } else {
        reject({ message: "Review not found" });
      }
    }, 500);
  });
};

// ============================================
// GET REVIEW BY ID
// ============================================
export const getReviewById = async (reviewId) => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const review = DUMMY_REVIEWS.find(r => r.id === reviewId || r.reviewId === reviewId);
      if (review) {
        resolve({
          data: review
        });
      } else {
        reject({ message: "Review not found" });
      }
    }, 300);
  });
};

// ============================================
// GET REVIEW STATS (detailed)
// ============================================
export const getReviewStats = async () => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const totalReviews = DUMMY_REVIEWS.length;
      const approvedReviews = DUMMY_REVIEWS.filter(r => r.status === 'APPROVED');
      const pendingReviews = DUMMY_REVIEWS.filter(r => r.status === 'PENDING');
      const rejectedReviews = DUMMY_REVIEWS.filter(r => r.status === 'REJECTED');
      
      const averageRating = totalReviews > 0 
        ? (DUMMY_REVIEWS.reduce((sum, r) => sum + r.rating, 0) / totalReviews)
        : 0;

      const totalLikes = DUMMY_REVIEWS.reduce((sum, r) => sum + (r.likes || 0), 0);

      resolve({
        data: {
          totalReviews,
          approvedReviews: approvedReviews.length,
          pendingReviews: pendingReviews.length,
          rejectedReviews: rejectedReviews.length,
          averageRating: parseFloat(averageRating.toFixed(1)),
          totalLikes,
          recentReviews: [...DUMMY_REVIEWS]
            .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
            .slice(0, 5)
        }
      });
    }, 300);
  });
};

export default {
  getReviews,
  getReviewSummary,
  getRecentReviews,
  submitReview,
  getTripReviews,
  deleteReview,
  updateReviewStatus,
  getReviewById,
  getReviewStats
};