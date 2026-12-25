

import mongoose from "mongoose";
import Event from "../model/Event.js";
import { uploadToCloudinary } from "../utils/uploadToCloudinary.js";
import logger from "../utils/logger.js";
import createActivity from "../utils/activityLogger.js";
import createNotification from "../utils/notificationService.js";

const getUserId = (req) => req.user?.id || req.user?._id || null;

// Get all events
export const getEvents = async (req, res) => {  
    try {
        const events = await Event.find();

        return res.status(200).json(events);
    } catch (error) {
        logger.error("event.fetch_all.failed", {
            action: "FETCH_ALL_EVENTS_FAILED",
            userId: getUserId(req) || "unknown",
            error: error.message
        });

        return res.status(500).json({
            message: error.message
        });
    }
};

// Add event
export const addEvents = async (req, res) => {
    try {
        let imageUrl = "";
        let imagePublicId = "";

        if (req.file) {
            const result = await uploadToCloudinary(req.file.buffer);

            imageUrl = result.secure_url;
            imagePublicId = result.public_id;
        }

        const event = await Event.create({
            title: req.body.title,
            description: req.body.description,
            category: req.body.category,
            date: req.body.date,
            location: req.body.location,
            price: req.body.price,
            capacity: req.body.capacity,
            imageUrl,
            imagePublicId
        });

        if (!event) {
            return res.status(400).json({
                message: "Failed to create event"
            });
        }

        logger.info("event.created", {
            action: "CREATE_EVENT",
            eventId: event._id,
            eventTitle: event.title,
            userId: getUserId(req) || "unknown",
            ip: req.ip
        });

        await createActivity({
            userId: getUserId(req),
            action: "EVENT_CREATED",
            description: `Created event: ${event.title}`,
            entityId: event._id,
            entityType: "Event"
        }).catch(() => {});

        // Create notification
        await createNotification({
            message: `A new event "${event.title}" has been created.`,
            type: "EVENT_CREATED",
            entityId: event._id
        }).catch(() => {});

        return res.status(201).json({
            message: "Event created successfully",
            data: event
        });

    } catch (error) {
        logger.error("event.creation.failed", {
            action: "CREATE_EVENT_FAILED",
            userId: getUserId(req) || "unknown",
            error: error.message
        });

        return res.status(500).json({
            message: error.message
        });
    }
};

// Get one event
export const getOneEvents = async (req, res) => {
    try {
        if (!mongoose.isValidObjectId(req.params.id)) {
            return res.status(400).json({
                message: "Invalid event ID"
            });
        }

        const event = await Event.findById(req.params.id);

        if (!event) {
            return res.status(404).json({
                message: "Event not found"
            });
        }

        return res.status(200).json(event);

    } catch (error) {
        logger.error("event.fetch_one.failed", {
            action: "FETCH_EVENT_FAILED",
            eventId: req.params.id,
            userId: getUserId(req) || "unknown",
            error: error.message
        });

        return res.status(500).json({
            message: error.message
        });
    }
};

// Update event
export const updateEvents = async (req, res) => {
    try {
        if (!mongoose.isValidObjectId(req.params.id)) {
            return res.status(400).json({
                message: "Invalid event ID"
            });
        }

        const allowedFields = [
            "title",
            "description",
            "category",
            "date",
            "location",
            "price",
            "capacity"
        ];

        const updates = {};

        for (const field of allowedFields) {
            if (Object.prototype.hasOwnProperty.call(req.body, field)) {
                updates[field] = req.body[field];
            }
        }

        const event = await Event.findByIdAndUpdate(
            req.params.id,
            updates,
            {
                new: true,
                runValidators: true
            }
        );

        if (!event) {
            return res.status(404).json({
                message: "Event not found"
            });
        }

        logger.info("event.updated", {
            action: "UPDATE_EVENT",
            eventId: event._id,
            eventTitle: event.title,
            updatedFields: Object.keys(updates),
            userId: getUserId(req) || "unknown",
            ip: req.ip
        });

        await createActivity({
            userId: getUserId(req),
            action: "EVENT_UPDATED",
            description: `Updated event: ${event.title}`,
            entityId: event._id,
            entityType: "Event"
        }).catch(() => {});

        // Create notification
        await createNotification({
            message: `The event "${event.title}" has been updated.`,
            type: "EVENT_UPDATED",
            entityId: event._id
        }).catch(() => {});

        return res.status(200).json({
            message: "Event updated successfully",
            data: event
        });

    } catch (error) {
        logger.error("event.update.failed", {
            action: "UPDATE_EVENT_FAILED",
            eventId: req.params.id,
            userId: getUserId(req) || "unknown",
            error: error.message
        });

        return res.status(400).json({
            message: error.message
        });
    }
};

// Delete event
export const deleteEvents = async (req, res) => {
    try {
        if (!mongoose.isValidObjectId(req.params.id)) {
            return res.status(400).json({
                message: "Invalid event ID"
            });
        }

        const event = await Event.findByIdAndDelete(req.params.id);

        if (!event) {
            return res.status(404).json({
                message: "Event not found"
            });
        }

        logger.info("event.deleted", {
            action: "DELETE_EVENT",
            eventId: event._id,
            eventTitle: event.title,
            userId: getUserId(req) || "unknown",
            ip: req.ip
        });

        await createActivity({
            userId: getUserId(req),
            action: "EVENT_DELETED",
            description: `Deleted event: ${event.title}`,
            entityId: event._id,
            entityType: "Event"
        }).catch(() => {});

        // Create notification
        await createNotification({
            message: `The event "${event.title}" has been cancelled.`,
            type: "EVENT_CANCELLED",
            entityId: event._id
        }).catch(() => {});

        return res.status(200).json({
            message: "Event deleted successfully"
        });

    } catch (error) {
        logger.error("event.deletion.failed", {
            action: "DELETE_EVENT_FAILED",
            eventId: req.params.id,
            userId: getUserId(req) || "unknown",
            error: error.message
        });

        return res.status(500).json({
            message: error.message
        });
    }
};
