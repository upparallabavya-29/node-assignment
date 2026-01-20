const fs = require('fs');
const path = require('path');

const dbPath = path.join(__dirname, '../../db.json');

const uniqueEmailMiddleware = (req, res, next) => {
    // Note: Multer middleware runs before body parsing for multipart forms usually,
    // but express.json() doesn't handle multipart. 
    // Multer handles the parsing of both file AND text fields (req.body).
    // So this middleware MUST come AFTER Multer middleware in the route definition.

    const { email } = req.body;

    if (!email) {
        // If email is missing, we let the controller duplicate handle validation or return 400 here.
        // Let's assume controller handles missing fields, or valid here.
        return res.status(400).json({ error: "Email is required" });
    }

    try {
        const data = fs.readFileSync(dbPath);
        const db = JSON.parse(data);

        const userExists = db.users.some(user => user.email === email);

        if (userExists) {
            return res.status(409).json({ error: "Email already exists" });
        }

        next();
    } catch (error) {
        return res.status(500).json({ error: "Internal Server Error" });
    }
};

module.exports = uniqueEmailMiddleware;
