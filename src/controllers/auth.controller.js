const serviveAuth = require("../services/auth.service")

const authController = {

    async register(req, res, next) {

        try {

            const result = await serviveAuth.register(req.body);
            res.status(201).json(result);

        } catch (error) {
            next(error);
        }
    },

    async login(req, res, next) {

        try {

            const result = await serviveAuth.login(req.body)
            res.json(result);
        }

        catch (error) {
            next(error);
        }
    }

}


module.exports = authController;