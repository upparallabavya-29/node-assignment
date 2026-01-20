const express = require('express');
const router = express.Router();
const fs = require('fs');
const path = require('path');

const dbPath = path.join(__dirname, '../../db.json');

const readDb = () => {
    try {
        const data = fs.readFileSync(dbPath);
        return JSON.parse(data);
    } catch (error) {
        return { users: [], todos: [] };
    }
};

const writeDb = (data) => {
    fs.writeFileSync(dbPath, JSON.stringify(data, null, 2));
};

// Create User
router.post('/add', (req, res) => {
    const { name, email, password } = req.body;
    if (!name || !email || !password) {
        return res.status(400).json({ message: 'All fields are required' });
    }

    const db = readDb();
    const newUser = {
        id: Date.now(),
        name,
        email,
        password
    };

    db.users.push(newUser);
    writeDb(db);

    res.status(201).json({ message: 'User added successfully', user: newUser });
});

// Get All Users
router.get('/', (req, res) => {
    const db = readDb();
    res.status(200).json(db.users);
});

// Get Single User
router.get('/:userId', (req, res) => {
    const { userId } = req.params;
    const db = readDb();
    const user = db.users.find(u => u.id == userId);

    if (!user) {
        return res.status(404).json({ message: 'User not found' });
    }

    res.status(200).json(user);
});

// Update User
router.put('/update/:userId', (req, res) => {
    const { userId } = req.params;
    const { name, email, password } = req.body;
    const db = readDb();
    const userIndex = db.users.findIndex(u => u.id == userId);

    if (userIndex === -1) {
        return res.status(404).json({ message: 'User not found' });
    }

    db.users[userIndex] = {
        ...db.users[userIndex],
        name: name || db.users[userIndex].name,
        email: email || db.users[userIndex].email,
        password: password || db.users[userIndex].password
    };

    writeDb(db);
    res.status(200).json({ message: 'User updated successfully', user: db.users[userIndex] });
});

// Delete User
router.delete('/delete/:userId', (req, res) => {
    const { userId } = req.params;
    const db = readDb();
    const userIndex = db.users.findIndex(u => u.id == userId);

    if (userIndex === -1) {
        return res.status(404).json({ message: 'User not found' });
    }

    db.users.splice(userIndex, 1);
    writeDb(db);

    res.status(200).json({ message: 'User deleted successfully' });
});

module.exports = router;
