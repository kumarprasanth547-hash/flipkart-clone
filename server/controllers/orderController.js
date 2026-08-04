import { readDb, writeDb } from '../config/db.js';

export const getOrders = (req, res) => {
  try {
    const { username } = req.query;
    const db = readDb();
    let orders = db.orders || [];

    if (username) {
      orders = orders.filter(o => o.username && o.username.toLowerCase() === username.toLowerCase());
    }

    return res.status(200).json({
      success: true,
      count: orders.length,
      orders
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

export const createOrder = (req, res) => {
  try {
    const { itemTitle, amount, type, customer, username, items } = req.body;

    if (!amount) {
      return res.status(400).json({ success: false, message: "Order amount is required." });
    }

    const db = readDb();
    const orderId = `FK-${Math.floor(100000 + Math.random() * 900000)}`;

    const newOrder = {
      id: orderId,
      date: new Date().toLocaleDateString(),
      itemTitle: itemTitle || (items && items.length > 0 ? items[0].title || items[0].name : "Flipkart Order"),
      amount: Number(amount),
      status: "Confirmed 🟢",
      type: type || "product",
      customer: customer || username || "Customer",
      username: username || "guest",
      createdAt: new Date().toISOString()
    };

    db.orders.unshift(newOrder);
    writeDb(db);

    return res.status(201).json({
      success: true,
      message: "Order placed successfully!",
      order: newOrder
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

export const cancelOrder = (req, res) => {
  try {
    const { id } = req.params;
    const { reason } = req.body;
    const db = readDb();

    const orderIndex = db.orders.findIndex(o => o.id === id);
    if (orderIndex === -1) {
      return res.status(404).json({ success: false, message: "Order not found." });
    }

    db.orders[orderIndex] = {
      ...db.orders[orderIndex],
      status: "Cancelled 🔴 (Refund Initiated)",
      cancellationReason: reason || "User requested cancellation",
      cancelledAt: new Date().toLocaleDateString()
    };

    writeDb(db);

    return res.status(200).json({
      success: true,
      message: `Order ${id} cancelled. Refund initiated!`,
      order: db.orders[orderIndex]
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};
