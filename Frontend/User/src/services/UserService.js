import API from "../config/axiosConfig";

export const registerUser = (user) => {
  return API.post("/register", user);
};

export const loginUser = (email, password) => {
  return API.post("/login", {
    email,
    password
  });
};

export const getProfile = () => {
  return API.get("/profile");
};

// Update Profile
export const updateProfile = (profileData) => {
  return API.put("/profile", profileData);
};

// Change Password
export const changePassword = (passwordData) => {
  return API.put("/profile/password", passwordData);
};