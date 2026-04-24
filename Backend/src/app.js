const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const compression = require("compression");
const morgan = require("morgan");

// Import Routes
const userRoutes = require("./routes/UserRoute");
const transactionRoutes = require("./routes/TransactionRoute");
const expenseRoutes = require("./routes/ExpenseRoute");
const billRoutes = require("./routes/BillRoute");

const app = express();

// Middleware
app.use(helmet());
app.use(compression());
app.use(morgan("dev"));
app.use(cors());
app.use(express.json());

// Routes Mount Points
app.use("/api/v1/users", userRoutes);
app.use("/api/v1/transactions", transactionRoutes);
app.use("/api/v1/expenses", expenseRoutes);
app.use("/api/v1/bills", billRoutes);

// Root Endpoint
app.get("/", (req, res) => {
    res.send("Fintech API is running...");
});

// Global Error Handler
app.use((err, req, res, next) => {
    const statusCode = res.statusCode === 200 ? 500 : res.statusCode;
    res.status(statusCode).json({
        success: false,
        message: err.message,
        stack: process.env.NODE_ENV === "production" ? null : err.stack,
    });
});

module.exports = app;
