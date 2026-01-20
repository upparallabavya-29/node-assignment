const loggerMiddleware = (req, res, next) => {
    const timestamp = new Date().toISOString().replace('T', ' ').substring(0, 19);
    const method = req.method;
    const url = req.url;
    console.log(`[${timestamp}] ${method} ${url}`);
    next();
};

module.exports = loggerMiddleware;
