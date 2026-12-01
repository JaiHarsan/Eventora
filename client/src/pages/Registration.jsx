
import React, { useState, useEffect } from "react";

import {
    getRegistrations,
    addRegistration,
    updateRegistration,
    deleteRegistration
} from "../services/RegistrationApi";

import { getEvents } from "../services/EventApi";

function Registration() {

    const [registrations, setRegistrations] = useState([]);
    const [events, setEvents] = useState([]);

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        age: "",
        event: ""
    });

    const [editId, setEditId] = useState(null);

    // GET - Fetch all registrations
    const fetchRegistrations = async () => {
        try {
            const data = await getRegistrations();
            setRegistrations(data);
        }
        catch (error) {
            console.log("Error fetching registrations:", error);
        }
    };

    // GET - Fetch available events
    const fetchEvents = async () => {
        try {
            const data = await getEvents();
            setEvents(data);
        }
        catch (error) {
            console.log("Error fetching events:", error);
        }
    };

    useEffect(() => {
        fetchRegistrations();
        fetchEvents();
    }, []);

    // Handle input changes
    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    // POST - Add registration
    // PUT - Update registration
    const handleSubmit = async (e) => {
        e.preventDefault();

        try {

            const registrationData = {
                ...formData,
                age: Number(formData.age)
            };

            if (editId) {

                await updateRegistration(editId, registrationData);

                alert("Registration updated successfully");

            }
            else {

                await addRegistration(registrationData);

                alert("Registration successful");

            }

            setFormData({
                name: "",
                email: "",
                age: "",
                event: ""
            });

            setEditId(null);

            fetchRegistrations();

        }
        catch (error) {

            console.log(error);

            alert(
                error.response?.data?.message ||
                "Something went wrong"
            );

        }
    };

    // Cancel edit
    const handleCancel = () => {

        setEditId(null);

        setFormData({
            name: "",
            email: "",
            age: "",
            event: ""
        });

    };

    // Edit registration
    const handleEdit = (registration) => {

        setFormData({
            name: registration.name,
            email: registration.email,
            age: registration.age,
            event: registration.event?._id || registration.event
        });

        setEditId(registration._id);

    };

    // DELETE - Delete registration
    const handleDelete = async (id) => {

        try {

            await deleteRegistration(id);

            alert("Registration deleted successfully");

            fetchRegistrations();

        }
        catch (error) {

            console.log(error);

            alert("Error deleting registration");

        }
    };

    return (

        <div style={{ padding: "30px" }}>

            <h1>Eventora - Event Registration</h1>

            <h2>
                {editId ? "Update Registration" : "Register for an Event"}
            </h2>

            <form onSubmit={handleSubmit}>

                <input
                    type="text"
                    name="name"
                    placeholder="Enter Your Name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                />

                <br /><br />

                <input
                    type="email"
                    name="email"
                    placeholder="Enter Your Email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                />

                <br /><br />

                <input
                    type="number"
                    name="age"
                    placeholder="Enter Your Age"
                    value={formData.age}
                    onChange={handleChange}
                    min="18"
                    max="60"
                    required
                />

                <br /><br />

                <select
                    name="event"
                    value={formData.event}
                    onChange={handleChange}
                    required
                >

                    <option value="">Select an Event</option>

                    {events.map((event) => (

                        <option key={event._id} value={event._id}>
                            {event.title}
                        </option>

                    ))}

                </select>

                <br /><br />

                <button type="submit">
                    {editId ? "Update Registration" : "Register"}
                </button>

                {editId && (

                    <button
                        type="button"
                        onClick={handleCancel}
                    >
                        Cancel
                    </button>

                )}

            </form>

            <hr />

            <h2>Registered Attendees</h2>

            <table border="1" cellPadding="10">

                <thead>

                    <tr>
                        <th>Name</th>
                        <th>Email</th>
                        <th>Age</th>
                        <th>Event</th>
                        <th>Action</th>
                    </tr>

                </thead>

                <tbody>

                    {registrations.length === 0 ? (

                        <tr>
                            <td colSpan="5">No registrations found</td>
                        </tr>

                    ) : (

                        registrations.map((registration) => (

                            <tr key={registration._id}>

                                <td>{registration.name}</td>

                                <td>{registration.email}</td>

                                <td>{registration.age}</td>

                                <td>
                                    {registration.event?.title || "Event unavailable"}
                                </td>

                                <td>

                                    <button
                                        onClick={() => handleEdit(registration)}
                                    >
                                        Edit
                                    </button>

                                    <button
                                        onClick={() => handleDelete(registration._id)}
                                    >
                                        Delete
                                    </button>

                                </td>

                            </tr>

                        ))

                    )}

                </tbody>

            </table>

        </div>

    );

}

export default Registration;
