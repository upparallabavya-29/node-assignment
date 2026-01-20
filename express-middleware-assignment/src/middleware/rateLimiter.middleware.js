const rateLimit = {};

const rateLimiterMiddleware = (req, res, next) => {
    const ip = req.ip;
    const now = Date.now();
    const windowSize = 60 * 1000; // 1 minute
    const limit = 15;

    if (!rateLimit[ip]) {
        rateLimit[ip] = [];
    }

    // Filter out requests older than the window
    rateLimit[ip] = rateLimit[ip].filter(timestamp => now - timestamp < windowSize);

    if (rateLimit[ip].length >= limit) {
        return res.status(429).json({
            error: "Too many requests, please try again later"
        });
    }

    rateLimit[ip].push(now);
    next();
};

module.exports = rateLimiterMiddleware;
