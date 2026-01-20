const express = require('express');
const router = express.Router();
const fs = require('fs');
const path = require('path');
const cloudinary = require('../config/cloudinary.config');
const upload = require('../middleware/upload.middleware');
const uniqueEmailMiddleware = require('../middleware/uniqueEmail.middleware');

const dbPath = path.join(__dirname, '../../db.json');

const readDb = () => {
    try {
        const data = fs.readFileSync(dbPath);
        return JSON.parse(data);
    } catch (error) {
        return { users: [] };
    }
};

const writeDb = (data) => {
    fs.writeFileSync(dbPath, JSON.stringify(data, null, 2));
};

// Signup Route
// Middleware order:
// 1. upload.single('profile') -> Process multipart, make req.body and req.file available
// 2. uniqueEmailMiddleware -> Check req.body.email (must come AFTER upload)
router.post('/signup', upload.single('profile'), uniqueEmailMiddleware, async (req, res) => {
    try {
        const { name, email, password } = req.body;

        if (!name || !email || !password) {
            return res.status(400).json({ error: "All fields are required" });
        }

        if (!req.file) {
            return res.status(400).json({ error: "Profile image is required" });
        }

        // Upload to Cloudinary using stream (since memory storage)
        const uploadStream = (buffer) => {
            return new Promise((resolve, reject) => {
                const stream = cloudinary.uploader.upload_stream(
                    { folder: "masai-assignment" },
                    (error, result) => {
                        if (error) return reject(error);
                        resolve(result);
                    }
                );
                stream.end(buffer);
            });
        };

        const result = await uploadStream(req.file.buffer);
        const profilePic = result.secure_url;

        // Save to DB
        const db = readDb();
        const newUser = {
            id: Date.now().toString(),
            name,
            email,
            password, // In real app, hash this!
            profilePic
        };

        db.users.push(newUser);
        writeDb(db);

        res.status(201).json({
            message: "User registered successfully",
            user: newUser
        });

    } catch (error) {
        console.error("Signup Error:", error);
        res.status(500).json({ error: "Internal Server Error" });
    }
});

module.exports = router;
