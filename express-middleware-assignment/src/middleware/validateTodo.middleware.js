const validateTodoMiddleware = (req, res, next) => {
    //    if (req.method === 'POST' && req.path === '/todos/add') { // Path check handled by router attachment usually, but explicit here if needed. 
    // Wait, middleware is usually attached to specific route.
    // The instruction says "Applied to: POST /todos/add".
    // I will write this assuming it's attached to that route or checks path.
    // Since it's "Custom middleware", I'll make it generic-ish but specific logic.

    // Check if body exists
    if (!req.body) {
        return res.status(400).json({ error: "Invalid request body. Only 'title' is allowed" });
    }

    const { title, ...rest } = req.body;

    // Check if title is present and is a string
    if (!title || typeof title !== 'string') {
        return res.status(400).json({ error: "Invalid request body. Only 'title' is allowed" });
    }

    // Check for extra fields
    if (Object.keys(rest).length > 0) {
        return res.status(400).json({ error: "Invalid request body. Only 'title' is allowed" });
    }

    next();
};

module.exports = validateTodoMiddleware;
