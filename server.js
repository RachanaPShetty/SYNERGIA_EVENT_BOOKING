import express from "express";

const app = express();
const PORT = 3000;

// Middleware to parse JSON
app.use(express.json());

// Temporary in-memory data
let bookings = [
  {
    id: 1,
    name: "Rachana P Shetty",
    email: "rachana@example.com",
    event: "Synergia Tech Fest",
  },
];

// ✅ 1. GET /api/bookings - View all bookings
app.get("/api/bookings", (req, res) => {
  res.status(200).json({
    success: true,
    count: bookings.length,
    data: bookings,
  });
});

// ✅ 2. POST /api/bookings - Register for the event
app.post("/api/bookings", (req, res) => {
  const { name, email, event } = req.body;

  if (!name || !email || !event) {
    return res.status(400).json({ success: false, message: "All fields required!" });
  }

  const newBooking = {
    id: bookings.length + 1,
    name,
    email,
    event,
  };

  bookings.push(newBooking);
  res.status(201).json({ success: true, message: "Booking created", data: newBooking });
});

// ✅ 3. GET /api/bookings/:id - View a specific booking
app.get("/api/bookings/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const booking = bookings.find((b) => b.id === id);

  if (!booking) {
    return res.status(404).json({ success: false, message: "Booking not found" });
  }

  res.status(200).json({ success: true, data: booking });
});

// ✅ 4. PUT /api/bookings/:id - Update participant details
app.put("/api/bookings/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const booking = bookings.find((b) => b.id === id);

  if (!booking) {
    return res.status(404).json({ success: false, message: "Booking not found" });
  }

  const { name, email, event } = req.body;

  booking.name = name || booking.name;
  booking.email = email || booking.email;
  booking.event = event || booking.event;

  res.status(200).json({ success: true, message: "Booking updated", data: booking });
});

// ✅ 5. DELETE /api/bookings/:id - Cancel a booking
app.delete("/api/bookings/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const index = bookings.findIndex((b) => b.id === id);

  if (index === -1) {
    return res.status(404).json({ success: false, message: "Booking not found" });
  }

  bookings.splice(index, 1);
  res.status(200).json({ success: true, message: "Booking cancelled" });
});

app.get("/", (req, res) => {
  res.send("Welcome to Synergia Event Booking API 🎉");
});


// Start the server
app.listen(PORT, () => {
  console.log(`✅ Synergia Event Booking API running at http://localhost:${PORT}`);
});
