
const express = require("express");
const helmet = require("helmet");
const cors = require("cors");
const rateLimit = require("express-rate-limit");
require("dotenv").config();

// Import modules
const pool = require("./config/db");
const studentRoutes = require("./routes/studentRoutes");
const errorHandler = require("./middleware/errorMiddleware");

const app = express();

// ===============================
// 1. Security Middleware
// ===============================

app.use(helmet());
app.use(cors());
app.use(express.json());

// Rate Limiting
const limiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 100,
    message: {
        success: false,
        message: "Too many requests. Please try again later."
    }
});

app.use("/api", limiter);

// ===============================
// 2. Home Route
// ===============================

app.get("/", (req, res) => {
    res.json({
        success: true,
        message: "Student Management REST API is running!"
    });
});

// ===============================
// 3. Database Health Check
// ===============================

app.get("/api/health", async (req, res) => {
    try {
        await pool.query("SELECT 1");

        res.status(200).json({
            success: true,
            message: "Server and MySQL connected successfully"
        });

    } catch (error) {
        console.error("Database Error:", error.message);

        res.status(500).json({
            success: false,
            message: "Database connection failed"
        });
    }
});

// ===============================
// 4. Student API Routes
// ===============================

app.use("/api/students", studentRoutes);

// ===============================
// 5. 404 Route Handler
// ===============================

app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: "API endpoint not found"
    });
});

// ===============================
// 6. Global Error Middleware
// ===============================

app.use(errorHandler);

// ===============================
// 7. Start Server
// ===============================

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
