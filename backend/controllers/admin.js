const Order = require("../models/Order");
const adminRouter = require("express").Router();
const { requireAuth } = require("../utils/middleware");

adminRouter.get("/stats", requireAuth, async (req, res) => {
  const orders = await Order.find({ status: "paid" }).populate("event");

  const stats = Object.values(
    orders.reduce((accumulator, currentOrder) => {
      if (!currentOrder.event) {
        return accumulator;
      }
      const id = currentOrder.event.id;
      if (!accumulator[id]) {
        accumulator[id] = {
          eventId: currentOrder.event.id,
          title: currentOrder.event.title,
          ticketsAvailable: currentOrder.event.ticketsAvailable,
          ticketsSold: 0,
          revenueCents: 0,
        };
      }
      accumulator[id].ticketsSold += currentOrder.quantity;
      accumulator[id].revenueCents += currentOrder.totalPriceCents;
      return accumulator;
    }, {}),
  );
  res.json(stats);
});

adminRouter.get("/checkin/:orderNumber", requireAuth, async (req, res) => {
  const orderNo = req.params.orderNumber;
  const order = await Order.findOne({ orderNumber: orderNo }).populate("event");
  if (!order)
    return res
      .status(404)
      .json({ message: "The relevant order cannot be found!" });
  return res.json(order);
});

adminRouter.patch("/checkin/:orderNumber", requireAuth, async (req, res) => {
  const orderNo = req.params.orderNumber;
  const order = await Order.findOneAndUpdate(
    {
      orderNumber: orderNo,
      status: "paid",
      checkedIn: null,
    },
    { checkedIn: Date.now() },
    { new: true },
  ).populate("event");

  if (!order) {
    const existingOrder = await Order.findOne({ orderNumber: orderNo });
    if (!existingOrder) {
      return res
        .status(404)
        .json({ message: "The relevant order cannot be found!" });
    }
    if (existingOrder.status !== "paid") {
      return res.status(409).json({ message: "The order hasn't been paid!" });
    }
    if (existingOrder.checkedIn !== null) {
      return res
        .status(409)
        .json({ message: `Already checked in at ${existingOrder.checkedIn}` });
    }
    return res.status(409).json({ message: "Please scan again!" });
  }
  return res.status(200).json(order);
});

module.exports = adminRouter;
