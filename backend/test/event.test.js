
import request from "supertest";
import app from "../app.js";

import {
    connectTestDB,
    clearTestDB,
    closeTestDB
} from "./setup.js";


// Test database setup

beforeAll(async () => {
    await connectTestDB();
});

beforeEach(async () => {
    await clearTestDB();
});

afterAll(async () => {
    await closeTestDB();
});


// Event API Testing

describe("Event API Testing", () => {

    const newEvent = {
        title: "Tech Fest 2027",
        description: "A technical event for students",
        category: "Technology",
        date: "2027-01-20",
        location: "Coimbatore",
        price: 100,
        capacity: 100
    };


    // GET - Fetch all events
    test("GET events", async () => {

        const response = await request(app)
            .get("/api/events");

        expect(response.statusCode).toBe(200);
        expect(Array.isArray(response.body)).toBe(true);

    });


    // POST - Create a new event
    test("POST event", async () => {

        const response = await request(app)
            .post("/api/events")
            .send(newEvent);

        expect(response.statusCode).toBe(201);

        expect(response.body.message)
            .toBe("Event created successfully");

        expect(response.body.data.title)
            .toBe("Tech Fest 2027");

        expect(response.body.data.category)
            .toBe("Technology");

        expect(response.body.data.location)
            .toBe("Coimbatore");

    });


    // GET - Fetch one event
    test("GET event by ID", async () => {

        // Step 1: Create an event
        const createResponse = await request(app)
            .post("/api/events")
            .send(newEvent);

        expect(createResponse.statusCode).toBe(201);

        // Step 2: Get event ID
        const eventId = createResponse.body.data._id;

        // Step 3: Fetch event using ID
        const response = await request(app)
            .get(`/api/events/${eventId}`);

        expect(response.statusCode).toBe(200);

        expect(response.body.title)
            .toBe("Tech Fest 2027");

    });


    // PUT - Update an existing event
    test("PUT event", async () => {

        // Step 1: Create an event
        const createResponse = await request(app)
            .post("/api/events")
            .send(newEvent);

        expect(createResponse.statusCode).toBe(201);

        const eventId = createResponse.body.data._id;

        // Step 2: Prepare updated details
        const updateEvent = {
            title: "Updated Tech Fest 2027",
            description: "Updated technical event",
            category: "Education",
            date: "2027-01-25",
            location: "Chennai",
            price: 200,
            capacity: 150
        };

        // Step 3: Update event
        const response = await request(app)
            .put(`/api/events/${eventId}`)
            .send(updateEvent);

        expect(response.statusCode).toBe(200);

        expect(response.body.message)
            .toBe("Event updated successfully");

        expect(response.body.data.title)
            .toBe("Updated Tech Fest 2027");

        expect(response.body.data.location)
            .toBe("Chennai");

    });


    // DELETE - Delete an existing event
    test("DELETE event", async () => {

        // Step 1: Create an event
        const createResponse = await request(app)
            .post("/api/events")
            .send(newEvent);

        expect(createResponse.statusCode).toBe(201);

        const eventId = createResponse.body.data._id;

        // Step 2: Delete event
        const response = await request(app)
            .delete(`/api/events/${eventId}`);

        expect(response.statusCode).toBe(200);

        expect(response.body.message)
            .toBe("Event deleted successfully");

    });


    // GET - Invalid event ID
    test("GET event with invalid ID", async () => {

        const response = await request(app)
            .get("/api/events/invalid123");

        expect(response.statusCode).toBe(400);

        expect(response.body.message)
            .toBe("Invalid event ID");

    });


    // GET - Event not found
    test("GET event that does not exist", async () => {

        const response = await request(app)
            .get("/api/events/507f1f77bcf86cd799439011");

        expect(response.statusCode).toBe(404);

        expect(response.body.message)
            .toBe("Event not found");

    });

});
