const express = require("express");
const router = express.Router();
const { addExpense, getUserExpenses } = require("../controllers/ExpenseController");
const { protect } = require("../middleware/authMiddleware");

// All routes are protected
router.use(protect);

router.post("/", addExpense);
router.get("/", getUserExpenses);

module.exports = router;
