const { test, after, describe, beforeEach } = require("node:test");

const assert = require("node:assert");
const mongoose = require("mongoose");
const supertest = require("supertest");
const app = require("../app");
const Event = require("../models/Event");
const Order = require("../models/Order");

const api = supertest(app);

const testEvent = {
  title: "Test Concert",
  city: "Helsinki",
  venue: "Test Venue",
  description: "A test event for the backend tests.",
  doorsOpenAt: new Date("2027-04-10T18:00:00Z"),
  showStartsAt: new Date("2027-04-10T19:00:00Z"),
  priceCents: 2500,
  ticketsAvailable: 100,
};

describe("validating orders", () => {
  let savedEvent;
  let savedOrder;
  beforeEach(async () => {
    await Event.deleteMany();
    await Order.deleteMany();

    savedEvent = await Event.insertOne(testEvent);
    savedOrder = {
      eventId: savedEvent.id,
      name: "Test Buyer",
      email: "buyer@example.com",
      quantity: 1,
    };
  });

  test("orders cannot be saved without a valid quantity", async () => {
    await api
      .post("/api/orders")
      .send({ ...savedOrder, quantity: 0 })
      .expect(400)
      .expect("Content-Type", /application\/json/);
  });

  test("orders cannot be saved for quantities greater than 10", async () => {
    await api
      .post("/api/orders")
      .send({ ...savedOrder, quantity: 11 })
      .expect(400)
      .expect("Content-Type", /application\/json/);
  });

  test("orders cannot be saved without a valid email", async () => {
    await api
      .post("/api/orders")
      .send({ ...savedOrder, email: "not-email" })
      .expect(400)
      .expect("Content-Type", /application\/json/);
  });

  test("orders cannot be saved for a non-existing event", async () => {
    await api
      .post("/api/orders")
      .send({
        ...savedOrder,
        eventId: new mongoose.Types.ObjectId().toString(),
      })
      .expect(404)
      .expect("Content-Type", /application\/json/);
  });

  test("tickets cannot be oversold", async () => {
    const lastTicketEvent = await Event.insertOne({
      ...testEvent,
      ticketsAvailable: 1,
    });
    await api
      .post("/api/orders")
      .send({ ...savedOrder, eventId: lastTicketEvent.id, quantity: 2 })
      .expect(409)
      .expect("Content-Type", /application\/json/);
    const updatedEvent = await Event.findById(lastTicketEvent.id);

    assert.strictEqual(updatedEvent.ticketsAvailable, 1);
  });

  after(async () => {
    await mongoose.connection.close();
  });
});
