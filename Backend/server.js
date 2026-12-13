const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
require("dotenv").config();

const taskRoutes = require("./routes/taskRoutes");

const app = express();

app.use(cors());
app.use(express.json());

// Task API routes
app.use("/api/tasks", taskRoutes);

app.get("/", (req, res) => {
    res.send("Student Task Manager Backend is Running!");
});

const PORT = process.env.PORT || 5000;

mongoose.connect(process.env.MONGO_URI)
    .then(() => {
        console.log("MongoDB Connected Successfully!");

        app.listen(PORT, () => {
            console.log(`Server running on port ${PORT}`);
        });
    })
    .catch((error) => {
        console.log("Connection error:", error.message);

        if (error.reason?.servers) {
            for (const [address, server] of error.reason.servers) {
                console.log("Server:", address);
                console.log("Reason:", server.error?.message);
            }
        }
    });