const serviceProjects = require("../services/projects.service");


const projectController = {

    async create(req, res, next) {
        try {
            const result = await serviceProjects.create(req.user.id, req.body);
            res.json(result);
        }

        catch (error) { next(error) }
    },

    async getAll(req, res, next) {

        try {
            const result = await serviceProjects.getAll(req.user.id);
            res.json(result);
        }

        catch (error) { next(error) }
    },

    async getById(req, res, next) {
        try {
            const result = await serviceProjects.getById(req.user.id, req.params.id);
            res.json(result);
        }

        catch (error) { next(error) }
    },

    async update(req, res, next) {

        try {

            const result = await serviceProjects.update(req.user.id, req.params.id, req.body);
            res.json(result);
        }

        catch (error) { next(error) }
    },

    async remove(req, res, next) {
        try {
            const result = await serviceProjects.remove(req.user.id, req.params.id);
            res.json(result);
        }

        catch (error) { next(error) }
    }
}

module.exports = projectController;