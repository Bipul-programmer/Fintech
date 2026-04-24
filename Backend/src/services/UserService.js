const bcrypt = require("bcryptjs");
const User = require("../models/UserSchema");
const { generateToken } = require("../utils/jwt");

const registerUser = async (userData) => {
    const { name, email, password } = userData;

    // Check if user already exists
    const userExists = await User.findOne({ email });
    if (userExists) {
        throw new Error("User already exists");
    }

    // Hash password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // Create user
    const user = await User.create({
        name,
        email,
        password: hashedPassword,
    });

    if (user) {
        return {
            _id: user.id,
            name: user.name,
            email: user.email,
            token: generateToken(user._id),
            currentBalance: user.currentBalance,
            monthlyIncome: user.monthlyIncome,
            hasCompletedOnboarding: user.hasCompletedOnboarding,
        };
    } else {
        throw new Error("Invalid user data");
    }
};

const loginUser = async (email, password) => {
    const user = await User.findOne({ email });

    if (user && (await bcrypt.compare(password, user.password))) {
        return {
            _id: user.id,
            name: user.name,
            email: user.email,
            token: generateToken(user._id),
            currentBalance: user.currentBalance,
            hasCompletedOnboarding: user.hasCompletedOnboarding,
        };
    } else {
        throw new Error("Invalid credentials");
    }
};

const getUserProfile = async (userId) => {
    const user = await User.findById(userId).select("-password");
    if (!user) {
        throw new Error("User not found");
    }
    return user;
};

const updateUserProfile = async (userId, updateData) => {
    const user = await User.findByIdAndUpdate(userId, updateData, {
        new: true,
        runValidators: true,
    }).select("-password");

    if (!user) {
        throw new Error("User not found");
    }
    return user;
};

module.exports = {
    registerUser,
    loginUser,
    getUserProfile,
    updateUserProfile,
};
