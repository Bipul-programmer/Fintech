const UserServices = require("../services/UserService");

const registerUser = async (req , res ) => {
    try {
        const {name , email , password} = req.body;

        const newUser = await UserServices.registerUser({name , email , password});

        res.status(201).json({
            success: true,
            message: "User registered successfully",
            data: newUser,
        });
    }
    catch (error) {
        res.status(400).json({
            success : false,
            message : error.message,
        });
    }
};

const loginUser = async (req , res) => {
    try {
        const {email , password} = req.body;

        // FIXED: passed arguments directly instead of as an object
        const user = await UserServices.loginUser(email, password);

        res.status(200).json({
            success : true,
            message : "User logged in successfully",
            data : user,
        })
    }
    catch (error) {
        res.status(400).json({
            success : false,
            message : error.message,
        });
    }
};

const getUserProfile = async (req, res) => {
    try {
        const user = await UserServices.getUserProfile(req.user.id);

        res.status(200).json({
            success: true,
            data: user,
        });
    } catch (error) {
        res.status(404).json({
            success: false,
            message: error.message,
        });
    }
};

const updateProfile = async (req, res) => {
    try {
        const user = await UserServices.updateUserProfile(req.user.id, req.body);

        res.status(200).json({
            success: true,
            message: "Profile updated successfully",
            data: user,
        });
    } catch (error) {
        res.status(400).json({
            success: false,
            message: error.message,
        });
    }
};

// FIXED: module.export -> module.exports
module.exports = {
    registerUser,
    loginUser,
    getUserProfile,
    updateProfile,
}
