
import axios from "axios";

const API = axios.create({
    baseURL: "http://localhost:5000/api/registrations"
});

// GET - Fetch all registrations
export const getRegistrations = async () => {
    const response = await API.get("/");
    return response.data;
};

// POST - Add registration
export const addRegistration = async (registrationData) => {
    const response = await API.post("/add", registrationData);
    return response.data;
};

// PUT - Update registration
export const updateRegistration = async (id, registrationData) => {
    const response = await API.put(`/${id}`, registrationData);
    return response.data;
};

// DELETE - Delete registration
export const deleteRegistration = async (id) => {
    const response = await API.delete(`/${id}`);
    return response.data;
};
