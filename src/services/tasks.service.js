const { PrismaClient } = require('@prisma/client');
const { PrismaPg } = require('@prisma/adapter-pg');

const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL });

const prisma = new PrismaClient({ adapter });

const taskService = {

    async create(idUser, data) {
        const newTask = await prisma.task.create({ data: { ...data, userId: idUser } });

        if (!newTask) {
            throw new Error("Any data")
        }
        return newTask;
    },

    async getAll(idUser) {
        const task = await prisma.task.findMany({ where: { userId: idUser } });

        if (task.length === 0) {
            throw new Error("Any data")
        }
        return task;

    },

    async getById(idUser, taskId) {
        const task = await prisma.task.findUnique({ where: { id: taskId, userId: idUser } });

        if (!task) {
            throw new Error("Any data")
        }
        return task;
    },

    async update(idUser, taskId, data) {
        const updateTask = await prisma.task.update({ where: { userId: idUser, id: taskId }, data: { ...data } });

        if (!updateTask) {
            throw new Error("Any data")
        }
        return updateTask;
    },

    async remove(idUser, taskId) {
        const removeTask = await prisma.task.delete({ where: { id: taskId, userId: idUser } });

        if (!removeTask) {
            throw new Error("Any data")
        }
        return removeTask;
    }
}

module.exports = taskService;