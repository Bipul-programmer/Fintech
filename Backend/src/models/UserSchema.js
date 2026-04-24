const mongoose = require("mongoose");

const UserSchema = mongoose.Schema({
    name: {
        type: String,
        required: true,
    },
    email: {
        type: String,
        required: true,
        unique: true,
    },
    password: {
        type: String,
        required: true,
    },
    currentBalance: {
        type: Number,
        default: 0,
    },
    monthlyIncome: {
        type: Number,
        default: 0,
    },
    preferredCurrency: {
        type: String,
        default: "USD",
    },
    hasCompletedOnboarding: {
        type: Boolean,
        default: false,
    }
}, { timestamps: true });

module.exports = mongoose.model("User", UserSchema);
