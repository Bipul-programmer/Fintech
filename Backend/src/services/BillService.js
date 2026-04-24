const Bill = require("../models/BillSchema");
const User = require("../models/UserSchema");
const Transaction = require("../models/TransactionSchema");
const mongoose = require("mongoose");

const createBill = async (userId, data) => {
    const { billName, dueDate, amount, isRecurring, recurringFrequency } = data;

    const bill = await Bill.create({
        user: userId,
        billName,
        dueDate,
        amount,
        isRecurring,
        recurringFrequency,
        status: "UNPAID",
    });

    return bill;
};

const getUserBills = async (userId) => {
    const bills = await Bill.find({ user: userId }).sort({ dueDate: 1 });
    return bills;
};

const markBillAsPaid = async (billId) => {
    const session = await mongoose.startSession();
    session.startTransaction();

    try {
        const bill = await Bill.findById(billId).session(session);
        if (!bill) {
            throw new Error("Bill not found");
        }

        if (bill.status === "PAID") {
            throw new Error("Bill is already paid");
        }

        const user = await User.findById(bill.user).session(session);
        if (!user) {
            throw new Error("User not found");
        }

        if (user.currentBalance < bill.amount) {
            throw new Error("Insufficient balance to pay this bill");
        }

        // Update bill status
        bill.status = "PAID";
        await bill.save({ session });

        // Update user balance
        user.currentBalance -= bill.amount;
        await user.save({ session });

        // Create transaction record
        await Transaction.create(
            [
                {
                    user: user._id,
                    type: "EXPENSE",
                    amount: bill.amount,
                    category: "Bills",
                    description: `Payment for ${bill.billName}`,
                    status: "COMPLETED",
                },
            ],
            { session }
        );

        await session.commitTransaction();
        session.endSession();

        return bill;
    } catch (error) {
        await session.abortTransaction();
        session.endSession();
        throw error;
    }
};

module.exports = {
    createBill,
    getUserBills,
    markBillAsPaid,
};
