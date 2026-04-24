const express = require("express");
const router = express.Router();
const { createBill, getUserBills, markBillAsPaid } = require("../controllers/BillController");
const { protect } = require("../middleware/authMiddleware");

// All routes are protected
router.use(protect);

router.post("/", createBill);
router.get("/", getUserBills);
router.put("/:id/pay", markBillAsPaid);

module.exports = router;
