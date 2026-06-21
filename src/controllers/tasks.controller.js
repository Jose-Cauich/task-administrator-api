const serviceTask = require("../services/tasks.service");


const taskController = {

    async create(req, res, next) {
        try {
            const result = await serviceTask.create(req.user.id, req.body);
            res.json(result);
        }

        catch (error) { next(error) }
    },

    async getAll(req, res, next) {

        try {
            const result = await serviceTask.getAll(req.user.id);
            res.json(result);
        }

        catch (error) { next(error) }
    },

    async getById(req, res, next) {
        try {
            const result = await serviceTask.getById(req.user.id, req.params.id);
            res.json(result);
        }

        catch (error) { next(error) }
    },

    async update(req, res, next) {

        try {

            const result = await serviceTask.update(req.user.id, req.params.id, req.body);
            res.json(result);
        }

        catch (error) { next(error) }
    },

    async remove(req, res, next) {
        try {
            const result = await serviceTask.remove(req.user.id, req.params.id);
            res.json(result);
        }

        catch (error) { next(error) }
    }
}

module.exports = taskController;