const express = require('express');
const projectsController = require('../../controllers/projects.controller');
const authMiddleware = require('../../middleware/auth.Middleware');

const router = express.Router();

router.use(authMiddleware);


// Rutas de projectos
router.get('/', projectsController.getAll);
router.get('/:id', projectsController.getById);
router.post('/', projectsController.create);
router.put('/:id', projectsController.update);
router.delete('/:id', projectsController.remove);

module.exports = router;