
import mongoose from "mongoose";
import Event from "../model/Event.js";

// Get all events
export const getEvents = async (req, res) => {
    try {
        const events = await Event.find();

        res.status(200).json(events);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Add event
export const addEvents = async (req, res) => {
    try {
        const { title, description, category, date, location, price, capacity } = req.body;

        const event = await Event.create({
            title,
            description,
            category,
            date,
            location,
            price,
            capacity
        });

        res.status(201).json({
            message: "Event created successfully",
            data: event
        });
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// Get one event
export const getOneEvents = async (req, res) => {
    try {
        if (!mongoose.isValidObjectId(req.params.id)) {
            return res.status(400).json({ message: "Invalid event ID" });
        }

        const event = await Event.findById(req.params.id);

        if (!event) {
            return res.status(404).json({ message: "Event not found" });
        }

        res.status(200).json(event);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Update event
export const updateEvents = async (req, res) => {
    try {
        if (!mongoose.isValidObjectId(req.params.id)) {
            return res.status(400).json({ message: "Invalid event ID" });
        }

        const allowedFields = [
            "title", "description", "category",
            "date", "location", "price", "capacity"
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
            { new: true, runValidators: true }
        );

        if (!event) {
            return res.status(404).json({ message: "Event not found" });
        }

        res.status(200).json({
            message: "Event updated successfully",
            data: event
        });
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// Delete event
export const deleteEvents = async (req, res) => {
    try {
        if (!mongoose.isValidObjectId(req.params.id)) {
            return res.status(400).json({ message: "Invalid event ID" });
        }

        const event = await Event.findByIdAndDelete(req.params.id);

        if (!event) {
            return res.status(404).json({ message: "Event not found" });
        }

        res.status(200).json({
            message: "Event deleted successfully"
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
