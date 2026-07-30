import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import ProgressBar from "../components/ProgressBar";
import "../styles/TripMembers.css";

import {
    inviteMember,
    getTripMembers,
    removeMember
} from "../services/TripMemberService";
import { markTripModule, readTripProgress } from "../utils/tripProgress";
import { getActiveTrip, setActiveTrip } from "../utils/activeTrip";

// Icons
import {
    FaUsers,
    FaUserPlus,
    FaEnvelope,
    FaTrash,
    FaUserCircle,
    FaCheckCircle,
    FaClock,
    FaTimes,
    FaUser,
    FaArrowLeft,
    FaArrowRight,
    FaCrown,
    FaShieldAlt,
    FaPlane,
    FaShareAlt,
    FaCopy,
    FaWhatsapp,
    FaTelegram,
    FaEnvelope as FaEnvelopeIcon,
    FaSpinner,
    FaUserFriends,
    FaPaperPlane,
    FaLink,
    FaCheck
} from "react-icons/fa";

export default function TripMembers() {
    const { tripId } = useParams();
    const navigate = useNavigate();
    const currentTripId = tripId || getActiveTrip()?.tripId || getActiveTrip()?.id;
    const progress = readTripProgress(currentTripId);

    const [members, setMembers] = useState([]);
    const [inviteData, setInviteData] = useState({
        tripId: currentTripId,
        email: ""
    });
    const [isLoading, setIsLoading] = useState(false);
    const [copySuccess, setCopySuccess] = useState(false);
    const [isDeleting, setIsDeleting] = useState(null);
    const [showShareOptions, setShowShareOptions] = useState(false);
    const [inviteError, setInviteError] = useState("");

    useEffect(() => {
        if (!currentTripId) {
            navigate("/dashboard");
            return;
        }
        setActiveTrip(getActiveTrip());
        loadMembers();
    }, [currentTripId]);

    const loadMembers = async () => {
        try {
            const response = await getTripMembers(currentTripId);
            const memberList = response.data.members || [];
            setMembers(memberList);
        } catch (error) {
            console.error("Failed to load members:", error);
        }
    };

    const validateEmail = (email) => {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(email);
    };

    const handleInvite = async () => {
        const email = inviteData.email.trim();
        
        if (!email) {
            setInviteError("Please enter an email address.");
            return;
        }

        if (!validateEmail(email)) {
            setInviteError("Please enter a valid email address.");
            return;
        }

        setInviteError("");
        setIsLoading(true);

        try {
            const request = {
                tripId: Number(currentTripId),
                email: email
            };
            const response = await inviteMember(request);
            alert(response.data.message);
            setInviteData({ ...inviteData, email: "" });
            await loadMembers();
        } catch (error) {
            console.error(error);
            if (error.response?.data?.message) {
                alert(error.response.data.message);
            } else {
                alert("Unable to invite member. Please try again.");
            }
        } finally {
            setIsLoading(false);
        }
    };

    const handleDelete = async (memberId) => {
        const confirmDelete = window.confirm(
            "Are you sure you want to remove this member from the trip?"
        );
        if (!confirmDelete) return;

        setIsDeleting(memberId);
        try {
            const response = await removeMember(memberId);
            alert(response.data.message);
            await loadMembers();
        } catch (error) {
            console.error(error);
            alert("Unable to remove member. Please try again.");
        } finally {
            setIsDeleting(null);
        }
    };

    const handleKeyPress = (e) => {
        if (e.key === 'Enter') {
            handleInvite();
        }
    };

    const handleCopyLink = () => {
        const link = `${window.location.origin}/join/${currentTripId}`;
        navigator.clipboard.writeText(link).then(() => {
            setCopySuccess(true);
            setTimeout(() => setCopySuccess(false), 3000);
        });
    };

    const shareVia = (platform) => {
        const link = `${window.location.origin}/join/${currentTripId}`;
        const text = `Join my trip on Trip Planner!`;
        
        const urls = {
            whatsapp: `https://wa.me/?text=${encodeURIComponent(text + ' ' + link)}`,
            telegram: `https://t.me/share/url?url=${encodeURIComponent(link)}&text=${encodeURIComponent(text)}`,
            email: `mailto:?subject=${encodeURIComponent('Join my trip!')}&body=${encodeURIComponent(text + '\n\n' + link)}`
        };

        if (urls[platform]) {
            window.open(urls[platform], '_blank');
        }
        setShowShareOptions(false);
    };

    const getStatusStats = () => {
        const total = members.length;
        const pending = members.filter(m => m.invitationStatus === "PENDING").length;
        const accepted = members.filter(m => m.invitationStatus === "ACCEPTED").length;
        const owners = members.filter(m => m.role === "OWNER").length;
        return { total, pending, accepted, owners };
    };

    const stats = getStatusStats();

    return (
        <div className="trip-members-page">
            <div className="trip-members-container">
                {/* Progress Section */}
                <div className="progress-section">
                    <div className="progress-header">
                        <div className="progress-title">
                            <h3>
                                <FaUsers className="section-icon" />
                                Trip Members
                            </h3>
                            <p>Invite friends and family to collaborate on your trip</p>
                        </div>
                        <div className="progress-step">Step 2 of 6</div>
                    </div>
                    <ProgressBar currentStep={2} />
                </div>

                {/* Stats Cards */}
                <div className="stats-grid">
                    <div className="stat-card total">
                        <div className="stat-icon-wrapper">
                            <FaUsers className="stat-icon" />
                        </div>
                        <div className="stat-content">
                            <h2>{stats.total}</h2>
                            <p>Total Members</p>
                        </div>
                    </div>
                    <div className="stat-card pending">
                        <div className="stat-icon-wrapper">
                            <FaClock className="stat-icon" />
                        </div>
                        <div className="stat-content">
                            <h2>{stats.pending}</h2>
                            <p>Pending Invites</p>
                        </div>
                    </div>
                    <div className="stat-card accepted">
                        <div className="stat-icon-wrapper">
                            <FaCheckCircle className="stat-icon" />
                        </div>
                        <div className="stat-content">
                            <h2>{stats.accepted}</h2>
                            <p>Accepted</p>
                        </div>
                    </div>
                    <div className="stat-card owners">
                        <div className="stat-icon-wrapper">
                            <FaCrown className="stat-icon" />
                        </div>
                        <div className="stat-content">
                            <h2>{stats.owners}</h2>
                            <p>Organizers</p>
                        </div>
                    </div>
                </div>

                {/* Main Content */}
                <div className="members-content-wrapper">
                    <div className="members-left">
                        {/* Invite Card */}
                        <div className="invite-card">
                            <div className="invite-header">
                                <div>
                                    <h3>
                                        <FaUserPlus className="header-icon" />
                                        Invite Members
                                    </h3>
                                    <span className="invite-subtitle">Send invitations via email</span>
                                </div>
                            </div>

                            <div className="invite-form">
                                <div className="input-group">
                                    <div className="input-wrapper">
                                        <FaEnvelope className="input-icon" />
                                        <input
                                            type="email"
                                            placeholder="Enter email address"
                                            value={inviteData.email}
                                            onChange={(e) => {
                                                setInviteData({
                                                    ...inviteData,
                                                    email: e.target.value
                                                });
                                                setInviteError("");
                                            }}
                                            onKeyPress={handleKeyPress}
                                            className={inviteError ? "error" : ""}
                                        />
                                        {inviteError && (
                                            <div className="input-error">{inviteError}</div>
                                        )}
                                    </div>
                                    <button 
                                        onClick={handleInvite} 
                                        disabled={isLoading}
                                        className="invite-btn"
                                    >
                                        {isLoading ? (
                                            <FaSpinner className="spinner" />
                                        ) : (
                                            <>
                                                <FaPaperPlane />
                                                Send Invite
                                            </>
                                        )}
                                    </button>
                                </div>
                            </div>

                            <div className="share-divider">
                                <span>or share invite link</span>
                            </div>

                            <div className="share-link-container">
                                <div className="share-link">
                                    <FaLink className="link-icon" />
                                    <span className="link-text">
                                        {`${window.location.origin}/join/${currentTripId}`}
                                    </span>
                                    <button 
                                        className={`copy-btn ${copySuccess ? 'copied' : ''}`}
                                        onClick={handleCopyLink}
                                    >
                                        {copySuccess ? (
                                            <>
                                                <FaCheck className="check-icon" />
                                                Copied!
                                            </>
                                        ) : (
                                            <>
                                                <FaCopy />
                                                Copy
                                            </>
                                        )}
                                    </button>
                                </div>

                                <div className="share-platforms">
                                    <button 
                                        className="platform-btn whatsapp"
                                        onClick={() => shareVia('whatsapp')}
                                        title="Share on WhatsApp"
                                    >
                                        <FaWhatsapp />
                                    </button>
                                    <button 
                                        className="platform-btn telegram"
                                        onClick={() => shareVia('telegram')}
                                        title="Share on Telegram"
                                    >
                                        <FaTelegram />
                                    </button>
                                    <button 
                                        className="platform-btn email"
                                        onClick={() => shareVia('email')}
                                        title="Share via Email"
                                    >
                                        <FaEnvelopeIcon />
                                    </button>
                                    <button 
                                        className="platform-btn more"
                                        onClick={() => setShowShareOptions(!showShareOptions)}
                                        title="More options"
                                    >
                                        <FaShareAlt />
                                    </button>
                                </div>
                            </div>
                        </div>

                        {/* Members List */}
                        <div className="members-card">
                            <div className="members-header">
                                <h3>
                                    <FaUserFriends className="header-icon" />
                                    Team Members
                                </h3>
                                <span className="member-count">{members.length} members</span>
                            </div>

                            {members.length === 0 ? (
                                <div className="empty-state">
                                    <div className="empty-icon">👥</div>
                                    <h3>No Members Yet</h3>
                                    <p>Start inviting your friends to collaborate on this trip.</p>
                                </div>
                            ) : (
                                <div className="members-list">
                                    {members.map((member) => (
                                        <div
                                            key={member.memberId}
                                            className={`member-item ${member.invitationStatus === "ACCEPTED" ? 'accepted' : 'pending'}`}
                                        >
                                            <div className="member-avatar-wrapper">
                                                <div className="member-avatar" style={{
                                                    background: member.invitationStatus === "ACCEPTED" 
                                                        ? '#4CAF50' 
                                                        : '#FFA726'
                                                }}>
                                                    {member.firstName
                                                        ? member.firstName.charAt(0).toUpperCase()
                                                        : member.email.charAt(0).toUpperCase()}
                                                </div>
                                                {member.invitationStatus === "ACCEPTED" && (
                                                    <div className="status-dot online"></div>
                                                )}
                                            </div>

                                            <div className="member-info">
                                                <div className="member-name">
                                                    <h4>
                                                        {member.firstName} {member.lastName}
                                                        {member.role === "OWNER" && (
                                                            <FaCrown className="owner-badge" />
                                                        )}
                                                    </h4>
                                                </div>
                                                <p className="member-email">{member.email}</p>
                                            </div>

                                            <div className="member-badges">
                                                <span className={`role-badge ${member.role.toLowerCase()}`}>
                                                    {member.role === "OWNER" ? (
                                                        <><FaCrown /> Owner</>
                                                    ) : (
                                                        <><FaShieldAlt /> Member</>
                                                    )}
                                                </span>
                                                <span className={`status-badge ${member.invitationStatus.toLowerCase()}`}>
                                                    {member.invitationStatus === "ACCEPTED" ? (
                                                        <><FaCheckCircle /> Accepted</>
                                                    ) : (
                                                        <><FaClock /> Pending</>
                                                    )}
                                                </span>
                                            </div>

                                            {member.role !== "OWNER" && (
                                                <button
                                                    className="remove-btn"
                                                    onClick={() => handleDelete(member.memberId)}
                                                    disabled={isDeleting === member.memberId}
                                                    title="Remove member"
                                                >
                                                    {isDeleting === member.memberId ? (
                                                        <FaSpinner className="spinner" />
                                                    ) : (
                                                        <FaTrash />
                                                    )}
                                                </button>
                                            )}
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Right Sidebar */}
                    <div className="members-sidebar">
                        <div className="sidebar-card tips-card">
                            <h3>
                                <FaPlane className="card-icon" />
                                Travel Tips
                            </h3>
                            <ul className="tips-list">
                                <li>
                                    <span className="tip-icon">👥</span>
                                    <div>
                                        <strong>Collaborate</strong>
                                        <p>Invite friends to plan the trip together</p>
                                    </div>
                                </li>
                                <li>
                                    <span className="tip-icon">💰</span>
                                    <div>
                                        <strong>Share Expenses</strong>
                                        <p>Split costs and track spending easily</p>
                                    </div>
                                </li>
                                <li>
                                    <span className="tip-icon">📅</span>
                                    <div>
                                        <strong>Sync Schedules</strong>
                                        <p>Coordinate availability and activities</p>
                                    </div>
                                </li>
                                <li>
                                    <span className="tip-icon">📸</span>
                                    <div>
                                        <strong>Share Memories</strong>
                                        <p>Upload photos and experiences together</p>
                                    </div>
                                </li>
                            </ul>
                        </div>

                        <div className="sidebar-card progress-card">
                            <h3>Trip Progress</h3>
                            <div className="progress-items">
                                <div className="progress-item done">
                                    <span className="progress-dot"></span>
                                    <span className="progress-label">Trip Details</span>
                                    <FaCheckCircle className="progress-check" />
                                </div>
                                <div className="progress-item active">
                                    <span className="progress-dot"></span>
                                    <span className="progress-label">Add Members</span>
                                    <span className="progress-step">Current</span>
                                </div>
                                <div className="progress-item">
                                    <span className="progress-dot"></span>
                                    <span className="progress-label">Flights</span>
                                    <span className="progress-step">Upcoming</span>
                                </div>
                                <div className="progress-item">
                                    <span className="progress-dot"></span>
                                    <span className="progress-label">Hotels</span>
                                    <span className="progress-step">Upcoming</span>
                                </div>
                                <div className="progress-item">
                                    <span className="progress-dot"></span>
                                    <span className="progress-label">Budget</span>
                                    <span className="progress-step">Upcoming</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Navigation Buttons */}
                <div className="navigation-buttons">
                    <button
                        className="back-btn"
                        onClick={() => navigate(`/trip/${currentTripId}`)}
                    >
                        <FaArrowLeft /> Back to Trip
                    </button>
                    <button
                        className="next-btn"
                        onClick={() => {
                            markTripModule(tripId, "members");
                            navigate(`/flights/${tripId}`);
                        }}
                    >
                        Next: Flights <FaArrowRight />
                    </button>
                </div>
            </div>
        </div>
    );
}