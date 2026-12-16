const Event = require("./models/Event");
const events = require("./data/events");
const config = require("./utils/config");

const mongoose = require("mongoose");

const seedDatabase = async () => {
  try {
    await mongoose.connect(config.MONGODB_URI);
    console.log("connected to mongoDB");
    console.log(`Seeding database: ${mongoose.connection.name}`);

    await Event.deleteMany({});
    const uploadedEvents = await Event.insertMany(events);
    console.log(`Inserted ${uploadedEvents.length} events`);
  } catch (error) {
    console.error(error);
    process.exitCode = 1;
  } finally {
    await mongoose.connection.close();
  }
};

seedDatabase();
