import API from "../config/axiosConfig";

// Create Notification
export const createNotification = (payload) => {
    return API.post("/notifications", payload);
};

// Get All Notifications
export const getNotifications = () => {
    return API.get("/notifications");
};

// Get Unread Notifications
export const getUnreadNotifications = () => {
    return API.get("/notifications/unread");
};

// Notification Summary
export const getNotificationSummary = () => {
    return API.get("/notifications/summary");
};

// Mark Read
export const markNotificationAsRead = (notificationId) => {
    return API.put(`/notifications/${notificationId}/read`);
};

// Delete
export const deleteNotification = (notificationId) => {
    return API.delete(`/notifications/${notificationId}`);
};