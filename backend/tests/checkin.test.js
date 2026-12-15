const { test, after, describe, beforeEach } = require("node:test");

const assert = require("node:assert");
const mongoose = require("mongoose");
const supertest = require("supertest");
const bcrypt = require("bcrypt");
const app = require("../app");
const Event = require("../models/Event");
const Order = require("../models/Order");
const User = require("../models/User");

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

describe("events are returned from the backend", () => {
  let savedEvent;

  beforeEach(async () => {
    await Event.deleteMany();
    await Order.deleteMany();

    savedEvent = await Event.insertOne(testEvent);
  });

  test("events are returned as json", async () => {
    await api
      .get("/api/events")
      .expect(200)
      .expect("Content-Type", /application\/json/);
  });

  test("a single event is fetched", async () => {
    const response = await api
      .get(`/api/events/${savedEvent.id}`)
      .expect(200)
      .expect("Content-Type", /application\/json/);

    assert.strictEqual(response.body.title, testEvent.title);
  });
});

describe("checkin", () => {
  let savedEvent;
  let paidOrder;
  let pendingOrder;
  let token;

  const admin = {
    username: "KingRaiden",
    password: "Darksouls666",
  };

  test("no login token leads to error 401", async () => {
    await api
      .patch("/api/admin/checkin/KAT000000")
      .expect(401)
      .expect("Content-Type", /application\/json/);
  });

  beforeEach(async () => {
    await Event.deleteMany();
    await Order.deleteMany();
    await User.deleteMany();

    savedEvent = await Event.insertOne(testEvent);

    paidOrder = await Order.insertOne({
      name: "Paid Buyer",
      email: "paid@example.com",
      quantity: 2,
      event: savedEvent.id,
      totalPriceCents: 5000,
      status: "paid",
    });

    pendingOrder = await Order.insertOne({
      name: "Pending Buyer",
      email: "pending@example.com",
      quantity: 1,
      event: savedEvent.id,
      totalPriceCents: 2500,
    });

    const passwordHash = await bcrypt.hash(admin.password, 4);
    const user = new User({
      username: admin.username,

      passwordHash,
    });
    await user.save();

    const response = await api.post("/api/login").send({
      username: admin.username,
      password: admin.password,
    });

    token = response.body.token;
  });
  test("A paid ticket can be checked in", async () => {
    const response = await api
      .patch(`/api/admin/checkin/${paidOrder.orderNumber}`)
      .set("Authorization", `Bearer ${token}`)
      .expect(200)
      .expect("Content-Type", /application\/json/);

    assert.notStrictEqual(response.body.checkedIn, null);
  });

  test("A paid ticket can't be checked in twice", async () => {
    await api
      .patch(`/api/admin/checkin/${paidOrder.orderNumber}`)
      .set("Authorization", `Bearer ${token}`)
      .expect(200)
      .expect("Content-Type", /application\/json/);

    const response = await api
      .patch(`/api/admin/checkin/${paidOrder.orderNumber}`)
      .set("Authorization", `Bearer ${token}`)
      .expect(409)
      .expect("Content-Type", /application\/json/);

    assert.match(response.body.message, /Already checked in/);
  });

  test("An unpaid ticket cannot be checked in", async () => {
    await api
      .patch(`/api/admin/checkin/${pendingOrder.orderNumber}`)
      .set("Authorization", `Bearer ${token}`)
      .expect(409)
      .expect("Content-Type", /application\/json/);

    const unpaidOrder = await Order.findById(pendingOrder.id);
    assert.strictEqual(unpaidOrder.checkedIn, null);
  });
});

after(async () => {
  await mongoose.connection.close();
});
