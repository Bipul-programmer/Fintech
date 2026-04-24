const { verifyToken } = require("../utils/jwt");
const User = require("../models/UserSchema");

const protect = async (req, res, next) => {
    let token;

    if (req.headers.authorization && req.headers.authorization.startsWith("Bearer")) {
        try {
            token = req.headers.authorization.split(" ")[1];
            const decoded = verifyToken(token);

            if (!decoded) {
                return res.status(401).json({ success: false, message: "Not authorized, invalid token" });
            }

            req.user = await User.findById(decoded.id).select("-password");
            if (!req.user) {
                return res.status(401).json({ success: false, message: "Not authorized, user not found" });
            }
            return next();
        } catch (error) {
            return res.status(401).json({ success: false, message: "Not authorized, token failed" });
        }
    }

    if (!token) {
        return res.status(401).json({ success: false, message: "Not authorized, no token" });
    }
};

module.exports = { protect };
