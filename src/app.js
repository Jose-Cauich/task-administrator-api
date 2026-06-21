const express = require('express');
const cors = require('cors');
const errorMiddleware = require('./middleware/error.middleware');

const authRoutes = require('./routes/auth/routes.auth');
const taskRoutes = require('./routes/tasks/routes');
const projectRoutes = require('./routes/projects/routes.project');

const app = express();

app.use(cors());
app.use(express.json());

app.use('/api/auth', authRoutes);
app.use('/api/tasks', taskRoutes);
app.use('/api/projects', projectRoutes);

app.use(errorMiddleware);

module.exports = app;