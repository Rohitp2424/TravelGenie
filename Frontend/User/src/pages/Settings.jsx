import "../styles/Settings.css";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { 
    FaBell, 
    FaPlane, 
    FaCloudSun, 
    FaUsers, 
    FaGift, 
    FaMoon, 
    FaGlobe, 
    FaRupeeSign,
    FaUser,
    FaShieldAlt,
    FaLock,
    FaTrash,
    FaSave,
    FaCheckCircle,
    FaArrowLeft,
    FaEnvelope,
    FaPhone,
    FaMapMarkerAlt,
    FaCreditCard,
    FaLanguage,
    FaPalette,
    FaVolumeUp,
    FaWifi,
    FaBluetooth,
    FaCamera,
    FaMicrophone,
    FaClock,
    FaCalendarAlt,
    FaExclamationTriangle,
    FaToggleOn,
    FaToggleOff,
    FaUserCircle,
    FaPen,
    FaCheck
} from "react-icons/fa";

export default function Settings() {
    const navigate = useNavigate();
    const [saveStatus, setSaveStatus] = useState("");
    const [showConfirmModal, setShowConfirmModal] = useState(false);
    const [activeTab, setActiveTab] = useState("preferences");

    // Load settings from localStorage on mount
    const loadSettings = () => {
        const savedSettings = localStorage.getItem("userSettings");
        if (savedSettings) {
            try {
                return JSON.parse(savedSettings);
            } catch {
                return null;
            }
        }
        return null;
    };

    const [settings, setSettings] = useState({
        // Notification Preferences
        notifications: true,
        flightUpdates: true,
        weatherAlerts: false,
        groupUpdates: true,
        promotions: false,
        
        // Appearance
        darkMode: false,
        compactMode: false,
        reduceAnimations: false,
        
        // Preferences
        language: "English",
        currency: "INR",
        timezone: "Asia/Kolkata",
        dateFormat: "DD/MM/YYYY",
        
        // Privacy
        profileVisibility: "public",
        shareLocation: false,
        showEmail: true,
        showPhone: false,
        
        // Account
        email: "user@example.com",
        phone: "+91 9876543210",
        country: "India",
        
        // Sound & Notifications
        soundEnabled: true,
        pushNotifications: true,
        emailNotifications: true,
        smsNotifications: false
    });

    // Load saved settings on mount
    useEffect(() => {
        const saved = loadSettings();
        if (saved) {
            setSettings(saved);
        }
    }, []);

    // Save settings to localStorage
    const saveSettings = () => {
        localStorage.setItem("userSettings", JSON.stringify(settings));
        setSaveStatus("saved");
        setTimeout(() => setSaveStatus(""), 3000);
    };

    const handleToggle = (name) => {
        setSettings({
            ...settings,
            [name]: !settings[name]
        });
        // Auto-save with debounce could be added here
    };

    const handleSelectChange = (name, value) => {
        setSettings({
            ...settings,
            [name]: value
        });
    };

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setSettings({
            ...settings,
            [name]: value
        });
    };

    const handleReset = () => {
        setShowConfirmModal(true);
    };

    const confirmReset = () => {
        const defaultSettings = {
            notifications: true,
            flightUpdates: true,
            weatherAlerts: false,
            groupUpdates: true,
            promotions: false,
            darkMode: false,
            compactMode: false,
            reduceAnimations: false,
            language: "English",
            currency: "INR",
            timezone: "Asia/Kolkata",
            dateFormat: "DD/MM/YYYY",
            profileVisibility: "public",
            shareLocation: false,
            showEmail: true,
            showPhone: false,
            email: "user@example.com",
            phone: "+91 9876543210",
            country: "India",
            soundEnabled: true,
            pushNotifications: true,
            emailNotifications: true,
            smsNotifications: false
        };
        setSettings(defaultSettings);
        localStorage.removeItem("userSettings");
        setShowConfirmModal(false);
        setSaveStatus("reset");
        setTimeout(() => setSaveStatus(""), 3000);
    };

    const getCurrencySymbol = (currency) => {
        const symbols = {
            INR: "₹",
            USD: "$",
            EUR: "€",
            GBP: "£",
            JPY: "¥"
        };
        return symbols[currency] || "₹";
    };

    const renderTabContent = () => {
        switch(activeTab) {
            case "preferences":
                return renderPreferences();
            case "notifications":
                return renderNotifications();
            case "appearance":
                return renderAppearance();
            case "privacy":
                return renderPrivacy();
            case "account":
                return renderAccount();
            default:
                return renderPreferences();
        }
    };

    const renderPreferences = () => (
        <>
            <div className="settings-group">
                <div className="group-header">
                    <FaGlobe className="group-icon" />
                    <h3>Language & Region</h3>
                </div>
                <div className="setting-row">
                    <div className="setting-info">
                        <span className="setting-label">Language</span>
                        <span className="setting-description">Choose your preferred language</span>
                    </div>
                    <select 
                        value={settings.language}
                        onChange={(e) => handleSelectChange("language", e.target.value)}
                        className="setting-select"
                    >
                        <option>English</option>
                        <option>Hindi</option>
                        <option>Marathi</option>
                        <option>Spanish</option>
                        <option>French</option>
                        <option>German</option>
                        <option>Japanese</option>
                    </select>
                </div>

                <div className="setting-row">
                    <div className="setting-info">
                        <span className="setting-label">Currency</span>
                        <span className="setting-description">Set your default currency</span>
                    </div>
                    <select 
                        value={settings.currency}
                        onChange={(e) => handleSelectChange("currency", e.target.value)}
                        className="setting-select"
                    >
                        <option>INR (₹)</option>
                        <option>USD ($)</option>
                        <option>EUR (€)</option>
                        <option>GBP (£)</option>
                        <option>JPY (¥)</option>
                    </select>
                </div>

                <div className="setting-row">
                    <div className="setting-info">
                        <span className="setting-label">Timezone</span>
                        <span className="setting-description">Your current timezone</span>
                    </div>
                    <select 
                        value={settings.timezone}
                        onChange={(e) => handleSelectChange("timezone", e.target.value)}
                        className="setting-select"
                    >
                        <option>Asia/Kolkata</option>
                        <option>Asia/Dubai</option>
                        <option>America/New_York</option>
                        <option>Europe/London</option>
                        <option>Australia/Sydney</option>
                    </select>
                </div>

                <div className="setting-row">
                    <div className="setting-info">
                        <span className="setting-label">Date Format</span>
                        <span className="setting-description">How dates should be displayed</span>
                    </div>
                    <select 
                        value={settings.dateFormat}
                        onChange={(e) => handleSelectChange("dateFormat", e.target.value)}
                        className="setting-select"
                    >
                        <option>DD/MM/YYYY</option>
                        <option>MM/DD/YYYY</option>
                        <option>YYYY-MM-DD</option>
                    </select>
                </div>
            </div>

            <div className="settings-group">
                <div className="group-header">
                    <FaBell className="group-icon" />
                    <h3>Quick Preferences</h3>
                </div>
                <div className="setting-row toggle-row">
                    <div className="setting-info">
                        <span className="setting-label">Sound Effects</span>
                        <span className="setting-description">Enable sound notifications</span>
                    </div>
                    <button 
                        className={`toggle-switch ${settings.soundEnabled ? 'active' : ''}`}
                        onClick={() => handleToggle("soundEnabled")}
                    >
                        <div className="toggle-track">
                            <div className="toggle-thumb"></div>
                        </div>
                    </button>
                </div>
            </div>
        </>
    );

    const renderNotifications = () => (
        <>
            <div className="settings-group">
                <div className="group-header">
                    <FaBell className="group-icon" />
                    <h3>Notification Settings</h3>
                    <span className="group-badge">Real-time</span>
                </div>
                <p className="group-description">Manage how you receive notifications across the platform</p>

                <div className="setting-row toggle-row">
                    <div className="setting-info">
                        <span className="setting-label">
                            <FaPlane className="row-icon" />
                            Flight Updates
                        </span>
                        <span className="setting-description">Get notified about flight changes and deals</span>
                    </div>
                    <button 
                        className={`toggle-switch ${settings.flightUpdates ? 'active' : ''}`}
                        onClick={() => handleToggle("flightUpdates")}
                    >
                        <div className="toggle-track">
                            <div className="toggle-thumb"></div>
                        </div>
                    </button>
                </div>

                <div className="setting-row toggle-row">
                    <div className="setting-info">
                        <span className="setting-label">
                            <FaCloudSun className="row-icon" />
                            Weather Alerts
                        </span>
                        <span className="setting-description">Receive weather updates for your destinations</span>
                    </div>
                    <button 
                        className={`toggle-switch ${settings.weatherAlerts ? 'active' : ''}`}
                        onClick={() => handleToggle("weatherAlerts")}
                    >
                        <div className="toggle-track">
                            <div className="toggle-thumb"></div>
                        </div>
                    </button>
                </div>

                <div className="setting-row toggle-row">
                    <div className="setting-info">
                        <span className="setting-label">
                            <FaUsers className="row-icon" />
                            Group Updates
                        </span>
                        <span className="setting-description">Stay updated with your travel group activities</span>
                    </div>
                    <button 
                        className={`toggle-switch ${settings.groupUpdates ? 'active' : ''}`}
                        onClick={() => handleToggle("groupUpdates")}
                    >
                        <div className="toggle-track">
                            <div className="toggle-thumb"></div>
                        </div>
                    </button>
                </div>

                <div className="setting-row toggle-row">
                    <div className="setting-info">
                        <span className="setting-label">
                            <FaGift className="row-icon" />
                            Promotions & Offers
                        </span>
                        <span className="setting-description">Receive exclusive deals and discounts</span>
                    </div>
                    <button 
                        className={`toggle-switch ${settings.promotions ? 'active' : ''}`}
                        onClick={() => handleToggle("promotions")}
                    >
                        <div className="toggle-track">
                            <div className="toggle-thumb"></div>
                        </div>
                    </button>
                </div>
            </div>

            <div className="settings-group">
                <div className="group-header">
                    <FaEnvelope className="group-icon" />
                    <h3>Notification Channels</h3>
                </div>
                <div className="setting-row toggle-row">
                    <div className="setting-info">
                        <span className="setting-label">Push Notifications</span>
                        <span className="setting-description">Browser and app notifications</span>
                    </div>
                    <button 
                        className={`toggle-switch ${settings.pushNotifications ? 'active' : ''}`}
                        onClick={() => handleToggle("pushNotifications")}
                    >
                        <div className="toggle-track">
                            <div className="toggle-thumb"></div>
                        </div>
                    </button>
                </div>

                <div className="setting-row toggle-row">
                    <div className="setting-info">
                        <span className="setting-label">Email Notifications</span>
                        <span className="setting-description">Receive updates via email</span>
                    </div>
                    <button 
                        className={`toggle-switch ${settings.emailNotifications ? 'active' : ''}`}
                        onClick={() => handleToggle("emailNotifications")}
                    >
                        <div className="toggle-track">
                            <div className="toggle-thumb"></div>
                        </div>
                    </button>
                </div>

                <div className="setting-row toggle-row">
                    <div className="setting-info">
                        <span className="setting-label">SMS Notifications</span>
                        <span className="setting-description">Get text message alerts</span>
                    </div>
                    <button 
                        className={`toggle-switch ${settings.smsNotifications ? 'active' : ''}`}
                        onClick={() => handleToggle("smsNotifications")}
                    >
                        <div className="toggle-track">
                            <div className="toggle-thumb"></div>
                        </div>
                    </button>
                </div>
            </div>
        </>
    );

    const renderAppearance = () => (
        <>
            <div className="settings-group">
                <div className="group-header">
                    <FaPalette className="group-icon" />
                    <h3>Appearance</h3>
                </div>

                <div className="setting-row toggle-row">
                    <div className="setting-info">
                        <span className="setting-label">
                            <FaMoon className="row-icon" />
                            Dark Mode
                        </span>
                        <span className="setting-description">Switch between light and dark theme</span>
                    </div>
                    <button 
                        className={`toggle-switch ${settings.darkMode ? 'active' : ''}`}
                        onClick={() => handleToggle("darkMode")}
                    >
                        <div className="toggle-track">
                            <div className="toggle-thumb"></div>
                        </div>
                    </button>
                </div>

                <div className="setting-row toggle-row">
                    <div className="setting-info">
                        <span className="setting-label">Compact Mode</span>
                        <span className="setting-description">Denser layout for more content</span>
                    </div>
                    <button 
                        className={`toggle-switch ${settings.compactMode ? 'active' : ''}`}
                        onClick={() => handleToggle("compactMode")}
                    >
                        <div className="toggle-track">
                            <div className="toggle-thumb"></div>
                        </div>
                    </button>
                </div>

                <div className="setting-row toggle-row">
                    <div className="setting-info">
                        <span className="setting-label">Reduce Animations</span>
                        <span className="setting-description">Minimize motion effects</span>
                    </div>
                    <button 
                        className={`toggle-switch ${settings.reduceAnimations ? 'active' : ''}`}
                        onClick={() => handleToggle("reduceAnimations")}
                    >
                        <div className="toggle-track">
                            <div className="toggle-thumb"></div>
                        </div>
                    </button>
                </div>
            </div>
        </>
    );

    const renderPrivacy = () => (
        <>
            <div className="settings-group">
                <div className="group-header">
                    <FaShieldAlt className="group-icon" />
                    <h3>Privacy Settings</h3>
                    <span className="group-badge">Secure</span>
                </div>

                <div className="setting-row">
                    <div className="setting-info">
                        <span className="setting-label">Profile Visibility</span>
                        <span className="setting-description">Who can see your profile</span>
                    </div>
                    <select 
                        value={settings.profileVisibility}
                        onChange={(e) => handleSelectChange("profileVisibility", e.target.value)}
                        className="setting-select"
                    >
                        <option value="public">Public</option>
                        <option value="friends">Friends Only</option>
                        <option value="private">Private</option>
                    </select>
                </div>

                <div className="setting-row toggle-row">
                    <div className="setting-info">
                        <span className="setting-label">
                            <FaMapMarkerAlt className="row-icon" />
                            Share Location
                        </span>
                        <span className="setting-description">Allow location sharing with group</span>
                    </div>
                    <button 
                        className={`toggle-switch ${settings.shareLocation ? 'active' : ''}`}
                        onClick={() => handleToggle("shareLocation")}
                    >
                        <div className="toggle-track">
                            <div className="toggle-thumb"></div>
                        </div>
                    </button>
                </div>

                <div className="setting-row toggle-row">
                    <div className="setting-info">
                        <span className="setting-label">Show Email</span>
                        <span className="setting-description">Display email on your profile</span>
                    </div>
                    <button 
                        className={`toggle-switch ${settings.showEmail ? 'active' : ''}`}
                        onClick={() => handleToggle("showEmail")}
                    >
                        <div className="toggle-track">
                            <div className="toggle-thumb"></div>
                        </div>
                    </button>
                </div>

                <div className="setting-row toggle-row">
                    <div className="setting-info">
                        <span className="setting-label">Show Phone</span>
                        <span className="setting-description">Display phone number on your profile</span>
                    </div>
                    <button 
                        className={`toggle-switch ${settings.showPhone ? 'active' : ''}`}
                        onClick={() => handleToggle("showPhone")}
                    >
                        <div className="toggle-track">
                            <div className="toggle-thumb"></div>
                        </div>
                    </button>
                </div>
            </div>
        </>
    );

    const renderAccount = () => (
        <>
            <div className="settings-group">
                <div className="group-header">
                    <FaUser className="group-icon" />
                    <h3>Account Information</h3>
                </div>

                <div className="setting-row input-row">
                    <div className="setting-info">
                        <span className="setting-label">
                            <FaEnvelope className="row-icon" />
                            Email
                        </span>
                    </div>
                    <input
                        type="email"
                        name="email"
                        value={settings.email}
                        onChange={handleInputChange}
                        className="setting-input"
                    />
                </div>

                <div className="setting-row input-row">
                    <div className="setting-info">
                        <span className="setting-label">
                            <FaPhone className="row-icon" />
                            Phone
                        </span>
                    </div>
                    <input
                        type="tel"
                        name="phone"
                        value={settings.phone}
                        onChange={handleInputChange}
                        className="setting-input"
                    />
                </div>

                <div className="setting-row input-row">
                    <div className="setting-info">
                        <span className="setting-label">
                            <FaMapMarkerAlt className="row-icon" />
                            Country
                        </span>
                    </div>
                    <input
                        type="text"
                        name="country"
                        value={settings.country}
                        onChange={handleInputChange}
                        className="setting-input"
                    />
                </div>
            </div>

            <div className="settings-group danger-zone">
                <div className="group-header">
                    <FaExclamationTriangle className="group-icon" />
                    <h3>Danger Zone</h3>
                </div>
                <button 
                    className="reset-btn"
                    onClick={handleReset}
                >
                    <FaTrash />
                    Reset All Settings
                </button>
                <p className="danger-description">This will reset all your preferences to default values</p>
            </div>
        </>
    );

    return (
        <div className={`settings-page ${settings.darkMode ? 'dark' : ''}`}>
            <div className="settings-container">
                {/* Header */}
                <div className="settings-header">
                    <div className="header-left">
                        <button 
                            className="back-btn"
                            onClick={() => navigate(-1)}
                        >
                            <FaArrowLeft />
                        </button>
                        <div>
                            <h1>Settings</h1>
                            <p>Manage your preferences and account</p>
                        </div>
                    </div>
                    <div className="header-right">
                        {saveStatus === "saved" && (
                            <span className="save-status success">
                                <FaCheckCircle /> Settings Saved
                            </span>
                        )}
                        {saveStatus === "reset" && (
                            <span className="save-status reset">
                                <FaCheckCircle /> Settings Reset
                            </span>
                        )}
                        <button 
                            className="save-btn"
                            onClick={saveSettings}
                        >
                            <FaSave /> Save Changes
                        </button>
                    </div>
                </div>

                {/* Tabs */}
                <div className="settings-tabs">
                    <button 
                        className={`tab-btn ${activeTab === "preferences" ? 'active' : ''}`}
                        onClick={() => setActiveTab("preferences")}
                    >
                        <FaGlobe /> Preferences
                    </button>
                    <button 
                        className={`tab-btn ${activeTab === "notifications" ? 'active' : ''}`}
                        onClick={() => setActiveTab("notifications")}
                    >
                        <FaBell /> Notifications
                    </button>
                    <button 
                        className={`tab-btn ${activeTab === "appearance" ? 'active' : ''}`}
                        onClick={() => setActiveTab("appearance")}
                    >
                        <FaPalette /> Appearance
                    </button>
                    <button 
                        className={`tab-btn ${activeTab === "privacy" ? 'active' : ''}`}
                        onClick={() => setActiveTab("privacy")}
                    >
                        <FaShieldAlt /> Privacy
                    </button>
                    <button 
                        className={`tab-btn ${activeTab === "account" ? 'active' : ''}`}
                        onClick={() => setActiveTab("account")}
                    >
                        <FaUser /> Account
                    </button>
                </div>

                {/* Content */}
                <div className="settings-content">
                    {renderTabContent()}
                </div>

                {/* Footer */}
                <div className="settings-footer">
                    <span>Version 2.0.0</span>
                    <span>•</span>
                    <a href="/privacy">Privacy Policy</a>
                    <span>•</span>
                    <a href="/terms">Terms of Service</a>
                </div>
            </div>

            {/* Reset Confirmation Modal */}
            {showConfirmModal && (
                <div className="modal-overlay" onClick={() => setShowConfirmModal(false)}>
                    <div className="modal-content" onClick={(e) => e.stopPropagation()}>
                        <div className="modal-header">
                            <FaExclamationTriangle className="modal-icon" />
                            <h2>Reset All Settings?</h2>
                        </div>
                        <p>This action will reset all your preferences to default values. This cannot be undone.</p>
                        <div className="modal-actions">
                            <button 
                                className="modal-btn cancel"
                                onClick={() => setShowConfirmModal(false)}
                            >
                                Cancel
                            </button>
                            <button 
                                className="modal-btn confirm"
                                onClick={confirmReset}
                            >
                                Yes, Reset Everything
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}