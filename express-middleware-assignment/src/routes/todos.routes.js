const express = require('express');
const router = express.Router();
const fs = require('fs');
const path = require('path');
const rateLimiter = require('../middleware/rateLimiter.middleware');
const validateTodo = require('../middleware/validateTodo.middleware');

const dbPath = path.join(__dirname, '../../db.json');

const readDb = () => {
    try {
        const data = fs.readFileSync(dbPath);
        return JSON.parse(data);
    } catch (error) {
        return { todos: [] };
    }
};

const writeDb = (data) => {
    fs.writeFileSync(dbPath, JSON.stringify(data, null, 2));
};

// GET All Todos - Apply Rate Limiter
router.get('/', rateLimiter, (req, res) => {
    const db = readDb();
    res.status(200).json(db.todos);
});

// Create Todo - Apply Validation
router.post('/add', validateTodo, (req, res) => {
    const { title } = req.body;
    const db = readDb();
    const newTodo = {
        id: Date.now(),
        title,
        status: false
    };

    db.todos.push(newTodo);
    writeDb(db);

    res.status(201).json({ message: 'Todo added successfully', todo: newTodo });
});

// Get Single Todo
router.get('/:todoId', (req, res) => {
    const { todoId } = req.params;
    const db = readDb();
    const todo = db.todos.find(t => t.id == todoId);

    if (!todo) {
        return res.status(404).json({ message: 'Todo not found' });
    }

    res.status(200).json(todo);
});

// Update Todo
router.put('/update/:todoId', (req, res) => {
    const { todoId } = req.params;
    const updates = req.body;
    const db = readDb();
    const todoIndex = db.todos.findIndex(t => t.id == todoId);

    if (todoIndex === -1) {
        return res.status(404).json({ message: 'Todo not found' });
    }

    db.todos[todoIndex] = {
        ...db.todos[todoIndex],
        ...updates
    };

    writeDb(db);
    res.status(200).json({ message: 'Todo updated successfully', todo: db.todos[todoIndex] });
});

// Delete Todo
router.delete('/delete/:todoId', (req, res) => {
    const { todoId } = req.params;
    const db = readDb();
    const todoIndex = db.todos.findIndex(t => t.id == todoId);

    if (todoIndex === -1) {
        return res.status(404).json({ message: 'Todo not found' });
    }

    db.todos.splice(todoIndex, 1);
    writeDb(db);

    res.status(200).json({ message: 'Todo deleted successfully' });
});

module.exports = router;
