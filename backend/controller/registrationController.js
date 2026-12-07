
import mongoose from "mongoose";
import Registration from "../model/Registration.js";
import Event from "../model/Event.js";
import logger from "../utils/logger.js";
import createActivity from "../utils/activityLogger.js";

const getUserId = (req) => req.user?.id || req.user?._id || null;

// CREATE registration
export const addRegistration = async (req, res) => {
    try {
        const { name, email, age, event } = req.body;

        if (!name || !email || age === undefined || !event) {
            return res.status(400).json({
                message: "All fields are required"
            });
        }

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

        logger.info("registration.created", {
            action: "CREATE_REGISTRATION",
            registrationId: registration._id,
            eventId: existingEvent._id,
            email: cleanEmail,
            userId: getUserId(req) || "guest",
            ip: req.ip
        });

        await createActivity({
            userId: getUserId(req),
            action: "EVENT_REGISTERED",
            description: `${cleanName} registered for event: ${existingEvent.title}`,
            entityId: registration._id,
            entityType: "Registration"
        }).catch(() => {});

        return res.status(201).json({
            message: "Registration created successfully",
            data: registration
        });

    } catch (error) {
        logger.error("registration.creation.failed", {
            action: "CREATE_REGISTRATION_FAILED",
            error: error.message,
            userId: getUserId(req) || "guest"
        });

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

            if (
                !Number.isInteger(updates.age) ||
                updates.age < 18 ||
                updates.age > 60
            ) {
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

        logger.info("registration.updated", {
            action: "UPDATE_REGISTRATION",
            registrationId: registration._id,
            userId: getUserId(req) || "guest",
            ip: req.ip
        });

        await createActivity({
            userId: getUserId(req),
            action: "REGISTRATION_UPDATED",
            description: `Updated registration for event: ${registration.event?.title || "Unknown event"}`,
            entityId: registration._id,
            entityType: "Registration"
        }).catch(() => {});

        return res.status(200).json({
            message: "Registration updated successfully",
            data: registration
        });

    } catch (error) {
        logger.error("registration.update.failed", {
            action: "UPDATE_REGISTRATION_FAILED",
            error: error.message,
            userId: getUserId(req) || "guest"
        });

        return res.status(500).json({
            message: "Failed to update registration",
            error: error.message
        });
    }
};

// DELETE registration (cancellation)
export const deleteRegistration = async (req, res) => {
    try {
        const { id } = req.params;

        if (!mongoose.isValidObjectId(id)) {
            return res.status(400).json({
                message: "Invalid registration ID"
            });
        }

        const registration = await Registration.findById(id);

        if (!registration) {
            return res.status(404).json({
                message: "Registration not found"
            });
        }

        const event = await Event.findById(registration.event);

        await Registration.findByIdAndDelete(id);

        logger.info("registration.deleted", {
            action: "DELETE_REGISTRATION",
            registrationId: registration._id,
            eventId: registration.event,
            userId: getUserId(req) || "guest",
            ip: req.ip
        });

        await createActivity({
            userId: getUserId(req),
            action: "REGISTRATION_CANCELLED",
            description: `${registration.name} cancelled registration for event: ${event?.title || "Unknown event"}`,
            entityId: registration._id,
            entityType: "Registration"
        }).catch(() => {});

        return res.status(200).json({
            message: "Registration deleted successfully"
        });

    } catch (error) {
        logger.error("registration.deletion.failed", {
            action: "DELETE_REGISTRATION_FAILED",
            error: error.message,
            userId: getUserId(req) || "guest"
        });

        return res.status(500).json({
            message: "Failed to delete registration",
            error: error.message
        });
    }
};
