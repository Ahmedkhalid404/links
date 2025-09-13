const rateLimit = require("express-rate-limit");

const limiter = rateLimit({
    windowMs: Number(process.env.RATE_LIMIT_TIME_IN_MINUTES) * 60 * 1000,
    max: Number(process.env.RATE_LIMIT_MAX_REQUESTS_FOR_IP),
    message: "Too many requests, please try again later.",
    standardHeaders: true,
    legacyHeaders: false,
});

module.exports = limiter;
