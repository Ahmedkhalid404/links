const jwt = require("jsonwebtoken");
const HttpStatus = require("../utils/httpStatusCode");
const AppError = require("../utils/appError");

function requireAuth(role = null) {
    return (req, res, next) => {
        try {
            const token = req.cookies?.token;
            if (!token) {
                return next(new AppError("Unauthorized: No token provided", HttpStatus.UNAUTHORIZED));
            }

            let decoded;
            try {
                decoded = jwt.verify(token, process.env.JWT_SECRET);
            } catch (err) {
                if (err.name === "TokenExpiredError") {
                    const payload = jwt.decode(token);
                    const newToken = jwt.sign(
                        { id: payload.id, role: payload.role },
                        process.env.JWT_SECRET,
                        { expiresIn: process.env.JWT_EXPIRES_IN || "1d" }
                    );

                    res.cookie("token", newToken, {
                        httpOnly: true,
                        secure: process.env.NODE_ENV === "production",
                        sameSite: "strict",
                    });

                    decoded = jwt.verify(newToken, process.env.JWT_SECRET);
                } else {
                    return next(new AppError("Unauthorized: Invalid token", HttpStatus.UNAUTHORIZED));
                }
            }

            req.user = decoded;

            if (role && !role.includes(decoded.role)) {
                return next(new AppError("Forbidden: Insufficient rights", HttpStatus.FORBIDDEN));
            }

            next();
        } catch (error) {
            return next(new AppError("Auth middleware error", HttpStatus.UNAUTHORIZED), error);
        }
    };
}

module.exports = requireAuth;