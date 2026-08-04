import { readDb, writeDb } from '../config/db.js';

export const searchFlights = (req, res) => {
  try {
    const { from, to } = req.query;
    const db = readDb();
    let flights = db.flights || [];

    if (from) {
      flights = flights.filter(f => f.from.toLowerCase() === from.toLowerCase());
    }

    if (to) {
      flights = flights.filter(f => f.to.toLowerCase() === to.toLowerCase());
    }

    return res.status(200).json({
      success: true,
      count: flights.length,
      flights
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

export const bookFlight = (req, res) => {
  try {
    const { flightId, passengerName, username } = req.body;
    const db = readDb();

    const flight = db.flights.find(f => f.id === flightId);
    if (!flight) {
      return res.status(404).json({ success: false, message: "Flight not found." });
    }

    const orderId = `FK-${Math.floor(100000 + Math.random() * 900000)}`;
    const newOrder = {
      id: orderId,
      date: new Date().toLocaleDateString(),
      itemTitle: `${flight.airline} ${flight.flightNo} Flight (${flight.from} ➔ ${flight.to})`,
      amount: flight.price,
      status: "Confirmed 🟢",
      type: "flight",
      customer: passengerName || username || "Passenger",
      username: username || "guest",
      createdAt: new Date().toISOString()
    };

    db.orders.unshift(newOrder);
    flight.seatsAvailable = Math.max(0, flight.seatsAvailable - 1);
    writeDb(db);

    return res.status(201).json({
      success: true,
      message: "Flight booked successfully!",
      order: newOrder
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};
