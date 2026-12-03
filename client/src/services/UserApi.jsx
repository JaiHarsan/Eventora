import axios from "axios";

const API = axios.create({
    baseURL: "http://localhost:5000/api/users",
    withCredentials: true
});

// User Registration
export const registerUser = async (userData) => {
    const response = await API.post("/register", userData);
    return response.data;
};

// User Login
export const loginUser = async (userData) => {
    const response = await API.post("/login", userData);
    return response.data;
};

// Get User Profile
export const getProfile = async () => {
    const response = await API.get("/profile");
    return response.data;
};