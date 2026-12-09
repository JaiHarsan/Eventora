import axios from "axios";

const API = axios.create({
    baseURL: `${import.meta.env.VITE_API_URL}/api/registrations`,
    withCredentials: true
});

// GET - Fetch all registrations
export const getRegistrations = async () => {
    const response = await API.get("/", { withCredentials: true });
    return response.data;
};

// POST - Add registration
export const addRegistration = async (registrationData) => {
    const response = await API.post("/add", registrationData, { withCredentials: true });
    return response.data;
};

// PUT - Update registration
export const updateRegistration = async (id, registrationData) => {
    const response = await API.put(`/${id}`, registrationData, { withCredentials: true });
    return response.data;
};

// DELETE - Delete registration
export const deleteRegistration = async (id) => {
    const response = await API.delete(`/${id}`, { withCredentials: true });
    return response.data;
};