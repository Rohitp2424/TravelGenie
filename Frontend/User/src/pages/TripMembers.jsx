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
    FaEnvelope as FaEnvelopeIcon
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
            console.log(error);
        }
    };

    const handleInvite = async () => {
        if (!inviteData.email.trim()) {
            alert("Please enter an email address.");
            return;
        }

        setIsLoading(true);
        try {
            const request = {
                tripId: Number(currentTripId),
                email: inviteData.email
            };
            const response = await inviteMember(request);
            alert(response.data.message);
            setInviteData({ tripId, email: "" });
            await loadMembers();
        } catch (error) {
            console.log(error);
            alert("Unable to invite member.");
        } finally {
            setIsLoading(false);
        }
    };

    const handleDelete = async (memberId) => {
        const confirmDelete = window.confirm(
            "Are you sure you want to remove this member?"
        );
        if (!confirmDelete) return;

        try {
            const response = await removeMember(memberId);
            alert(response.data.message);
            await loadMembers();
        } catch (error) {
            console.log(error);
            alert("Unable to remove member.");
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
            {/* Background Decoration */}
            <div className="members-bg-decoration">
                <div className="bg-shape shape-1"></div>
                <div className="bg-shape shape-2"></div>
                <div className="bg-shape shape-3"></div>
            </div>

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
                        <div className="stat-icon">
                            <FaUsers />
                        </div>
                        <div className="stat-content">
                            <h2>{stats.total}</h2>
                            <p>Total Members</p>
                        </div>
                    </div>
                    <div className="stat-card pending">
                        <div className="stat-icon">
                            <FaClock />
                        </div>
                        <div className="stat-content">
                            <h2>{stats.pending}</h2>
                            <p>Pending Invites</p>
                        </div>
                    </div>
                    <div className="stat-card accepted">
                        <div className="stat-icon">
                            <FaCheckCircle />
                        </div>
                        <div className="stat-content">
                            <h2>{stats.accepted}</h2>
                            <p>Accepted</p>
                        </div>
                    </div>
                    <div className="stat-card owners">
                        <div className="stat-icon">
                            <FaCrown />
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
                                <h3>
                                    <FaUserPlus className="header-icon" />
                                    Invite Members
                                </h3>
                                <span className="invite-subtitle">Send invitations via email</span>
                            </div>
                            <div className="invite-form">
                                <div className="input-wrapper">
                                    <FaEnvelope className="input-icon" />
                                    <input
                                        type="email"
                                        placeholder="Enter email address"
                                        value={inviteData.email}
                                        onChange={(e) =>
                                            setInviteData({
                                                ...inviteData,
                                                email: e.target.value
                                            })
                                        }
                                        onKeyPress={handleKeyPress}
                                    />
                                </div>
                                <button 
                                    onClick={handleInvite} 
                                    disabled={isLoading}
                                    className="invite-btn"
                                >
                                    {isLoading ? (
                                        <span className="loading-spinner-small"></span>
                                    ) : (
                                        <>
                                            <FaUserPlus />
                                            Invite
                                        </>
                                    )}
                                </button>
                            </div>

                            <div className="share-divider">
                                <span>or share invite link</span>
                            </div>

                            <div className="share-link-container">
                                <div className="share-link">
                                    <span className="link-text">
                                        {`${window.location.origin}/join/${currentTripId}`}
                                    </span>
                                    <button 
                                        className="copy-btn"
                                        onClick={handleCopyLink}
                                    >
                                        {copySuccess ? <FaCheckCircle /> : <FaCopy />}
                                        {copySuccess ? 'Copied!' : 'Copy'}
                                    </button>
                                </div>
                                <div className="share-platforms">
                                    <button className="platform-btn whatsapp">
                                        <FaWhatsapp />
                                    </button>
                                    <button className="platform-btn telegram">
                                        <FaTelegram />
                                    </button>
                                    <button className="platform-btn email">
                                        <FaEnvelopeIcon />
                                    </button>
                                    <button className="platform-btn more">
                                        <FaShareAlt />
                                    </button>
                                </div>
                            </div>
                        </div>

                        {/* Members List */}
                        <div className="members-card">
                            <div className="members-header">
                                <h3>
                                    <FaUserCircle className="header-icon" />
                                    Team Members
                                </h3>
                                <span className="member-count">{members.length} members</span>
                            </div>

                            {members.length === 0 ? (
                                <div className="empty-state">
                                    <div className="empty-icon">👥</div>
                                    <h3>No Members Yet</h3>
                                    <p>Invite your friends to collaborate on this trip.</p>
                                </div>
                            ) : (
                                <div className="members-list">
                                    {members.map((member) => (
                                        <div
                                            key={member.memberId}
                                            className={`member-item ${member.invitationStatus === "ACCEPTED" ? 'accepted' : 'pending'}`}
                                        >
                                            <div className="member-avatar-wrapper">
                                                <div className="member-avatar">
                                                    {member.firstName
                                                        ? member.firstName.charAt(0).toUpperCase()
                                                        : "U"}
                                                </div>
                                                {member.invitationStatus === "ACCEPTED" && (
                                                    <div className="status-dot online"></div>
                                                )}
                                            </div>

                                            <div className="member-info">
                                                <h4>
                                                    {member.firstName} {member.lastName}
                                                    {member.role === "OWNER" && (
                                                        <FaCrown className="owner-badge" />
                                                    )}
                                                </h4>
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
                                                    title="Remove member"
                                                >
                                                    <FaTrash />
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
                                    <span className="tip-icon">📋</span>
                                    <div>
                                        <strong>Share Expenses</strong>
                                        <p>Split costs and track spending easily</p>
                                    </div>
                                </li>
                                <li>
                                    <span className="tip-icon">🗓️</span>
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