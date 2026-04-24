const express = require("express");
const router = express.Router();
const { createTransaction, getUserTransactions } = require("../controllers/TransactionController");
const { protect } = require("../middleware/authMiddleware");

// All routes are protected
router.use(protect);

router.post("/", createTransaction);
router.get("/", getUserTransactions);

module.exports = router;
