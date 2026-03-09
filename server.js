const express = require("express");
const mongoose = require("mongoose");

const app = express();

app.use(express.json());


// Routes
const userRoutes = require("./routes/users");
app.use("/users", userRoutes);

const booksRoute = require("./routes/books");
app.use("/books", booksRoute);

// MongoDB connection
mongoose.connect("mongodb://127.0.0.1:27017/libspace")
.then(() => console.log("Database connected"))
.catch((err) => console.log(err));

// Root route
app.get("/", (req, res) => {
  res.send("LibSpace API running successfully");
});

// Server start
const PORT = 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});