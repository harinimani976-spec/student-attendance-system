
const express = require("express");
const path = require("path");

const app = express();

const PORT = process.env.PORT || 5000;

// Middleware
app.use(express.json());

// Connect frontend files
app.use(express.static(path.join(__dirname, "public")));

// Test backend API
app.get("/api/message", (req, res) => {
    res.json({
        message: "Student Attendance Backend is working!"
    });
});

// Start server
app.listen(PORT, () => {
    console.log("Server running on port " + PORT);
});
