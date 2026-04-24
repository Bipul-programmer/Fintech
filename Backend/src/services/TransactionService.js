const Transaction = require("../models/TransactionSchema");
const User = require("../models/UserSchema");
const mongoose = require("mongoose");

const createTransaction = async (userId, data) => {
    const { type, amount, category, description, recipientAccount } = data;
    const session = await mongoose.startSession();
    session.startTransaction();

    try {
        const numAmount = Number(amount);

        // Update user balance and validate
        const user = await User.findById(userId).session(session);
        if (!user) {
            throw new Error("User not found");
        }

        if (type === "EXPENSE" && user.currentBalance < numAmount) {
            throw new Error("Insufficient balance");
        }

        if (type === "INCOME") {
            user.currentBalance += numAmount;
        } else if (type === "EXPENSE") {
            user.currentBalance -= numAmount;
        }
        await user.save({ session });

        const transaction = await Transaction.create(
            [
                {
                    user: userId,
                    type,
                    amount: numAmount,
                    category,
                    description,
                    recipientAccount,
                    status: "COMPLETED",
                },
            ],
            { session }
        );

        await session.commitTransaction();
        session.endSession();

        return transaction[0];
    } catch (error) {
        await session.abortTransaction();
        session.endSession();
        throw error;
    }
};

const getUserTransactions = async (userId) => {
    const transactions = await Transaction.find({ user: userId }).sort({ createdAt: -1 });
    return transactions;
};

module.exports = {
    createTransaction,
    getUserTransactions,
};
