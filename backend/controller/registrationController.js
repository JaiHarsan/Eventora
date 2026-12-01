
import mongoose from "mongoose";
import Registration from "../model/Registration.js";
import Event from "../model/Event.js";

// CREATE registration
export const addRegistration = async (req, res) => {
    try {
        const { name, email, age, event } = req.body;

        // Validate required fields
        if (!name || !email || age === undefined || !event) {
            return res.status(400).json({
                message: "All fields are required"
            });
        }

        // Sanitize and normalize input
        const cleanName = String(name).trim();
        const cleanEmail = String(email).trim().toLowerCase();
        const cleanAge = Number(age);

        if (!cleanName) {
            return res.status(400).json({
                message: "Name cannot be empty"
            });
        }

        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
            return res.status(400).json({
                message: "Invalid email address"
            });
        }

        if (!Number.isInteger(cleanAge) || cleanAge < 18 || cleanAge > 60) {
            return res.status(400).json({
                message: "Age must be between 18 and 60"
            });
        }

        if (!mongoose.isValidObjectId(event)) {
            return res.status(400).json({
                message: "Invalid event ID"
            });
        }

        const existingEvent = await Event.findById(event);

        if (!existingEvent) {
            return res.status(404).json({
                message: "Event not found"
            });
        }

        const registration = await Registration.create({
            name: cleanName,
            email: cleanEmail,
            age: cleanAge,
            event
        });

        return res.status(201).json({
            message: "Registration created successfully",
            data: registration
        });

    } catch (error) {
        return res.status(500).json({
            message: "Failed to create registration",
            error: error.message
        });
    }
};


// READ all registrations
export const getRegistrations = async (req, res) => {
    try {
        const registrations = await Registration.find()
            .populate("event", "title");

        return res.status(200).json({
            count: registrations.length,
            data: registrations
        });

    } catch (error) {
        return res.status(500).json({
            message: "Failed to fetch registrations",
            error: error.message
        });
    }
};


// READ one registration
export const getRegistrationById = async (req, res) => {
    try {
        const { id } = req.params;

        if (!mongoose.isValidObjectId(id)) {
            return res.status(400).json({
                message: "Invalid registration ID"
            });
        }

        const registration = await Registration.findById(id)
            .populate("event", "title");

        if (!registration) {
            return res.status(404).json({
                message: "Registration not found"
            });
        }

        return res.status(200).json({
            data: registration
        });

    } catch (error) {
        return res.status(500).json({
            message: "Failed to fetch registration",
            error: error.message
        });
    }
};


// UPDATE registration
export const updateRegistration = async (req, res) => {
    try {
        const { id } = req.params;

        if (!mongoose.isValidObjectId(id)) {
            return res.status(400).json({
                message: "Invalid registration ID"
            });
        }

        const allowedFields = ["name", "email", "age", "event"];
        const updates = {};

        for (const field of allowedFields) {
            if (Object.prototype.hasOwnProperty.call(req.body, field)) {
                updates[field] = req.body[field];
            }
        }

        if (Object.keys(updates).length === 0) {
            return res.status(400).json({
                message: "No valid fields provided"
            });
        }

        if (updates.name !== undefined) {
            updates.name = String(updates.name).trim();

            if (!updates.name) {
                return res.status(400).json({
                    message: "Name cannot be empty"
                });
            }
        }

        if (updates.email !== undefined) {
            updates.email = String(updates.email).trim().toLowerCase();

            if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(updates.email)) {
                return res.status(400).json({
                    message: "Invalid email address"
                });
            }
        }

        if (updates.age !== undefined) {
            updates.age = Number(updates.age);

            if (!Number.isInteger(updates.age) ||
                updates.age < 18 || updates.age > 60) {
                return res.status(400).json({
                    message: "Age must be between 18 and 60"
                });
            }
        }

        if (updates.event !== undefined) {
            if (!mongoose.isValidObjectId(updates.event)) {
                return res.status(400).json({
                    message: "Invalid event ID"
                });
            }

            const existingEvent = await Event.findById(updates.event);

            if (!existingEvent) {
                return res.status(404).json({
                    message: "Event not found"
                });
            }
        }

        const registration = await Registration.findByIdAndUpdate(
            id,
            updates,
            { new: true, runValidators: true }
        ).populate("event", "title");

        if (!registration) {
            return res.status(404).json({
                message: "Registration not found"
            });
        }

        return res.status(200).json({
            message: "Registration updated successfully",
            data: registration
        });

    } catch (error) {
        return res.status(500).json({
            message: "Failed to update registration",
            error: error.message
        });
    }
};


// DELETE registration
export const deleteRegistration = async (req, res) => {
    try {
        const { id } = req.params;

        if (!mongoose.isValidObjectId(id)) {
            return res.status(400).json({
                message: "Invalid registration ID"
            });
        }

        const registration = await Registration.findByIdAndDelete(id);

        if (!registration) {
            return res.status(404).json({
                message: "Registration not found"
            });
        }

        return res.status(200).json({
            message: "Registration deleted successfully"
        });

    } catch (error) {
        return res.status(500).json({
            message: "Failed to delete registration",
            error: error.message
        });
    }
};
