import "../styles/Profile.css";
import Sidebar from "../components/Sidebar";
import { FaCamera, FaEye, FaEyeSlash } from "react-icons/fa";
import { useEffect, useState } from "react";
import {
    getProfile,
    updateProfile,
    changePassword,
} from "../services/UserService";

export default function Profile() {

  // Dummy Profile Data
  const [profile, setProfile] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phoneNumber: "",
    profileImage: "",
});

const [loading, setLoading] = useState(true);

  const [password, setPassword] = useState({
    oldPassword: "",
    newPassword: "",
    confirmPassword: "",
  });

  const loadProfile = async () => {

    try {

        setLoading(true);

        const response = await getProfile();

        console.log("Profile Response:", JSON.stringify(response.data, null, 2));

        setProfile({

            firstName: response.data.firstName || "",

            lastName: response.data.lastName || "",

            email: response.data.email || "",

            phoneNumber: response.data.phoneNumber || "",

            profileImage:
                response.data.profileImage ||
                "https://i.pravatar.cc/200"

        });

    } catch (error) {

        console.error("Failed to load profile:", error);

    } finally {

        setLoading(false);

    }

};

const [saving, setSaving] = useState(false);
const handleSaveProfile = async () => {

    if (
            !profile.firstName.trim() ||
            !profile.lastName.trim()
        ) {

            alert("First Name and Last Name are required.");

            return;

        }
    try {

        setSaving(true);

        const payload = {

            firstName: profile.firstName,

            lastName: profile.lastName,

            phoneNumber: profile.phoneNumber,

            profileImage: profile.profileImage

        };

        console.log("Update Payload:", payload);

        const response = await updateProfile(payload);

        console.log("Update Response:", response.data);

        alert(response.data.message || "Profile updated successfully!");

        // Reload latest profile from backend
        loadProfile();

    } catch (error) {

        console.error("Update Profile Error:", error);

        alert(
            error.response?.data?.message ||
            "Failed to update profile."
        );

    } finally {

        setSaving(false);

    }

};

const [changingPassword, setChangingPassword] = useState(false);
const validatePassword = () => {

    if (!password.oldPassword.trim()) {
        alert("Current Password is required.");
        return false;
    }

    if (!password.newPassword.trim()) {
        alert("New Password is required.");
        return false;
    }

    if (password.newPassword.length < 8) {
        alert("Password must be at least 8 characters.");
        return false;
    }

    if (password.newPassword !== password.confirmPassword) {
        alert("Passwords do not match.");
        return false;
    }

    if (password.oldPassword === password.newPassword) {
        alert("New password must be different from the current password.");
        return false;
    }

    return true;
};

  const [showPassword, setShowPassword] = useState({
    old: false,
    new: false,
    confirm: false,
  });

  useEffect(() => {
      loadProfile();
  }, []);

  // Handle Personal Information
  const handleProfileChange = (e) => {
    const { name, value } = e.target;

    setProfile((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Handle Password
    // Handle Password Input
    const handlePasswordChange = (e) => {
        const { name, value } = e.target;

        setPassword((prev) => ({
            ...prev,
            [name]: value,
        }));
    };  
  const handleChangePassword = async () => {

    if (!validatePassword()) return;

    try {

        setChangingPassword(true);

        const payload = {

            oldPassword: password.oldPassword,

            newPassword: password.newPassword,

            confirmPassword: password.confirmPassword

        };

        console.log("Password Payload:", payload);

        const response = await changePassword(payload);

        console.log("Password Response:", response.data);

        alert(response.data.message || "Password changed successfully!");

        // Clear form
        setPassword({
            oldPassword: "",
            newPassword: "",
            confirmPassword: ""
        });

    } catch (error) {

        console.error(error);

        alert(
            error.response?.data?.message ||
            "Unable to change password."
        );

    } finally {

        setChangingPassword(false);

    }

};

const getInitials = () => {
    const first = profile.firstName?.charAt(0) || "";
    const last = profile.lastName?.charAt(0) || "";
    
    return `${first}${last}`.toUpperCase();
};

  const togglePassword = (field) => {
    setShowPassword((prev) => ({
      ...prev,
      [field]: !prev[field],
    }));
  };

  return (
    <div className="profile-page">

      <Sidebar />

      <div className="profile-content">

        {/* Header */}

        <div className="profile-header">
          <h1>My Profile</h1>
          <p>Manage your personal information and account security.</p>
        </div>

        {/* Top Section */}

        <div className="profile-top">

          {/* Left Card */}

          <div className="profile-card profile-avatar-card">

            <div className="profile-avatar-wrapper">

                {profile.profileImage ? (

                    <img
                        src={profile.profileImage}
                        alt="Profile"
                        className="profile-avatar"
                    />

                ) : (

                    <div className="profile-avatar initials-avatar">
                      console.log("Initials:", getInitials());
                        {getInitials()}
                    </div>

                )}

                <button className="avatar-edit-btn">
                    <FaCamera />
                </button>

            </div>

            <h2>
              {profile.firstName} {profile.lastName}
            </h2>

            <p>{profile.email}</p>

            <button className="upload-btn">
              Upload Photo
            </button>

          </div>

          {/* Personal Information */}

          <div className="profile-card">

            <h2>Personal Information</h2>

            <div className="profile-form">

              <div className="form-group">

                <label>First Name</label>

                <input
                  type="text"
                  name="firstName"
                  value={profile.firstName}
                  onChange={handleProfileChange}
                />

              </div>

              <div className="form-group">

                <label>Last Name</label>

                <input
                  type="text"
                  name="lastName"
                  value={profile.lastName}
                  onChange={handleProfileChange}
                />

              </div>

              <div className="form-group">

                <label>Email</label>

                <input
                  type="email"
                  value={profile.email}
                  disabled
                />

              </div>

              <div className="form-group">

                <label>Phone Number</label>

                <input
                  type="text"
                  name="phoneNumber"
                  value={profile.phoneNumber}
                  onChange={handleProfileChange}
                />

              </div>

              <button
                  className="save-btn"
                  onClick={handleSaveProfile}
                  disabled={saving}
              >
                  {saving ? "Saving..." : "Save Changes"}
              </button>

            </div>

          </div>

        </div>

        {/* Security Card */}

        <div className="profile-card security-card">

          <h2>Security</h2>

          <div className="security-form">

            {/* Current Password */}

            <div className="form-group password-group">

              <label>Current Password</label>

              <div className="password-input">

                <input
                  type={showPassword.old ? "text" : "password"}
                  name="oldPassword"
                  value={password.oldPassword}
                  onChange={handlePasswordChange}
                />

                <button
                  type="button"
                  onClick={() => togglePassword("old")}
                >
                  {showPassword.old ? <FaEyeSlash /> : <FaEye />}
                </button>

              </div>

            </div>

            {/* New Password */}

            <div className="form-group password-group">

              <label>New Password</label>

              <div className="password-input">

                <input
                  type={showPassword.new ? "text" : "password"}
                  name="newPassword"
                  value={password.newPassword}
                  onChange={handlePasswordChange}
                />

                <button
                  type="button"
                  onClick={() => togglePassword("new")}
                >
                  {showPassword.new ? <FaEyeSlash /> : <FaEye />}
                </button>

              </div>

            </div>

            {/* Confirm Password */}

            <div className="form-group password-group">

              <label>Confirm Password</label>

              <div className="password-input">

                <input
                  type={showPassword.confirm ? "text" : "password"}
                  name="confirmPassword"
                  value={password.confirmPassword}
                  onChange={handlePasswordChange}
                />

                <button
                  type="button"
                  onClick={() => togglePassword("confirm")}
                >
                  {showPassword.confirm ? <FaEyeSlash /> : <FaEye />}
                </button>

              </div>

            </div>

            <button
                className="save-btn"
                onClick={handleChangePassword}
                disabled={changingPassword}
            >
                {changingPassword
                    ? "Changing..."
                    : "Change Password"}
            </button>

          </div>

        </div>

      </div>

    </div>
  );
}