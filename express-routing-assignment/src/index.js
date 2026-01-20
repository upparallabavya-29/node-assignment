const express = require('express');
const app = express();
const userRoutes = require('./routes/users.routes');
const todoRoutes = require('./routes/todos.routes');

const PORT = 3000;

app.use(express.json());

app.use('/users', userRoutes);
app.use('/todos', todoRoutes);

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
