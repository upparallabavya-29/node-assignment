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

// Create Todo
router.post('/add', (req, res) => {
    const { title, status = false } = req.body;
    if (!title) {
        return res.status(400).json({ message: 'Title is required' });
    }

    const db = readDb();
    const newTodo = {
        id: Date.now(),
        title,
        status
    };

    db.todos.push(newTodo);
    writeDb(db);

    res.status(201).json({ message: 'Todo added successfully', todo: newTodo });
});

// Get All Todos
router.get('/', (req, res) => {
    const db = readDb();
    res.status(200).json(db.todos);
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
    const { title, status } = req.body;
    const db = readDb();
    const todoIndex = db.todos.findIndex(t => t.id == todoId);

    if (todoIndex === -1) {
        return res.status(404).json({ message: 'Todo not found' });
    }

    db.todos[todoIndex] = {
        ...db.todos[todoIndex],
        title: title || db.todos[todoIndex].title,
        status: status !== undefined ? status : db.todos[todoIndex].status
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
