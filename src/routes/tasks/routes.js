const express = require('express');
const taskController = require('../../controllers/tasks.controller');
const authMiddleware = require('../../middleware/auth.Middleware');

const router = express.Router();

// Middleware de autenticación para proteger las rutas de tareas
router.use(authMiddleware);

//rutas para CRUD de tareas
router.get('/', taskController.getAll);
router.post('/', taskController.create);
router.get('/:id', taskController.getById);
router.put('/:id', taskController.update);
router.delete('/:id', taskController.remove);


module.exports = router;