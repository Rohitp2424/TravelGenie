// src/components/Notifications.jsx
import "../styles/Notifications.css";
import { useEffect, useRef } from "react";

import {
    FaBell,
    FaTimes,
    FaCheckCircle,
    FaPlaneDeparture,
    FaHotel,
    FaTags
} from "react-icons/fa";

export default function Notifications({ isOpen, onClose }) {
    const notificationRef = useRef(null);

    const notifications = [
        {
            id: 1,
            title: "Booking Confirmed",
            message: "Your Bali trip has been booked successfully.",
            time: "2 mins ago",
            icon: <FaCheckCircle />,
            type: "success",
            isRead: false
        },
        {
            id: 2,
            title: "Flight Reminder",
            message: "Your flight departs tomorrow at 8:00 AM.",
            time: "1 hour ago",
            icon: <FaPlaneDeparture />,
            type: "flight",
            isRead: false
        },
        {
            id: 3,
            title: "Hotel Check-in",
            message: "Check-in starts from 2:00 PM.",
            time: "Yesterday",
            icon: <FaHotel />,
            type: "hotel",
            isRead: true
        },
        {
            id: 4,
            title: "Special Offer",
            message: "Get 20% OFF on your next booking.",
            time: "2 days ago",
            icon: <FaTags />,
            type: "offer",
            isRead: true
        }
    ];

    // Handle click outside
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (notificationRef.current && !notificationRef.current.contains(event.target)) {
                // Check if click is on the notification bell icon
                const bellElement = document.querySelector('.notification-wrapper');
                if (bellElement && bellElement.contains(event.target)) {
                    return; // Don't close if clicking on the bell
                }
                onClose();
            }
        };

        const handleEscape = (event) => {
            if (event.key === 'Escape') {
                onClose();
            }
        };

        if (isOpen) {
            document.addEventListener('mousedown', handleClickOutside);
            document.addEventListener('keydown', handleEscape);
            // Prevent body scroll when notification is open
            document.body.style.overflow = 'hidden';
        }

        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
            document.removeEventListener('keydown', handleEscape);
            document.body.style.overflow = 'unset';
        };
    }, [isOpen, onClose]);

    if (!isOpen) return null;

    const unreadCount = notifications.filter(n => !n.isRead).length;

    return (
        <div className="notification-overlay" onClick={onClose}>
            <div 
                className="notification-box" 
                ref={notificationRef}
                onClick={(e) => e.stopPropagation()}
            >
                <div className="notification-header">
                    <div className="notification-header-left">
                        <FaBell className="header-bell" />
                        <h2>Notifications</h2>
                        {unreadCount > 0 && (
                            <span className="unread-badge">{unreadCount} new</span>
                        )}
                    </div>
                    <button
                        className="close-btn"
                        onClick={onClose}
                        aria-label="Close notifications"
                    >
                        <FaTimes />
                    </button>
                </div>

                <div className="notification-container">
                    {notifications.length === 0 ? (
                        <div className="empty-notifications">
                            <div className="empty-icon">🔔</div>
                            <h4>No Notifications</h4>
                            <p>You're all caught up!</p>
                        </div>
                    ) : (
                        notifications.map((item) => (
                            <div 
                                className={`notification-card ${!item.isRead ? 'unread' : 'read'}`} 
                                key={item.id}
                            >
                                <div className={`notification-icon ${item.type}`}>
                                    {item.icon}
                                </div>
                                <div className="notification-content">
                                    <div className="notification-content-header">
                                        <h3>{item.title}</h3>
                                        {!item.isRead && <span className="unread-dot"></span>}
                                    </div>
                                    <p>{item.message}</p>
                                    <span className="notification-time">{item.time}</span>
                                </div>
                            </div>
                        ))
                    )}
                </div>

                {notifications.length > 0 && (
                    <div className="notification-footer">
                        <button className="mark-all-read">Mark all as read</button>
                        <button className="view-all-btn">View All</button>
                    </div>
                )}
            </div>
        </div>
    );
}