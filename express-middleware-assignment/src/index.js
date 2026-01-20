const express = require('express');
const app = express();
const todoRoutes = require('./routes/todos.routes');
const loggerMiddleware = require('./middleware/logger.middleware');

const PORT = 3000;

app.use(express.json());
app.use(loggerMiddleware);

app.use('/todos', todoRoutes);

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
