const Expense = require("../models/ExpenseSchema");
const User = require("../models/UserSchema");
const mongoose = require("mongoose");

const addExpense = async (userId, data) => {
    const { title, amount, category, date } = data;
    const session = await mongoose.startSession();
    session.startTransaction();

    try {
        const expense = await Expense.create(
            [
                {
                    user: userId,
                    title,
                    amount: Number(amount),
                    category,
                    date: date, // Schema default handles undefined
                },
            ],
            { session }
        );

        // Update user balance
        const user = await User.findById(userId).session(session);
        if (!user) {
            throw new Error("User not found");
        }

        user.currentBalance -= Number(amount);
        await user.save({ session });

        await session.commitTransaction();
        session.endSession();

        return expense[0];
    } catch (error) {
        await session.abortTransaction();
        session.endSession();
        throw error;
    }
};

const getUserExpenses = async (userId) => {
    const expenses = await Expense.find({ user: userId }).sort({ date: -1 });
    return expenses;
};

module.exports = {
    addExpense,
    getUserExpenses,
};
