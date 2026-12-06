const jwt = require("jsonwebtoken");
const config = require('../config/environment');

// @route  GET api/auth
// @desc   Test route
// @access Public

module.exports = function(req, res, next) {
    // get the token from the header
    const token = req.header("x-auth-token");

    // check if no token
    if (!token) {
        return res.status(401).json({ msg: "No token, authorization denied." });
    }

    // verify token
    try {
        const decoded = jwt.verify(token, config.jwtSecret);

        req.user = decoded.user;
        next();
    } catch (error) {
        res.status(401).json({ msg: "Token is not valid" });
    }
};

