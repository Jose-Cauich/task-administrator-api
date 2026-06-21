const { PrismaClient } = require('@prisma/client');
const { PrismaPg } = require('@prisma/adapter-pg');

const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL });


const prisma = new PrismaClient({ adapter });

const projectService = {


    async create(idUser, data) {
        const newProject = await prisma.project.create({ data: { ...data, userId: idUser } });

        if (!newProject) {
            throw new Error("Any data")
        }
        return newProject;
    },

    async getAll(idUser) {
        const project = await prisma.project.findMany({ where: { userId: idUser } });

        if (project.length === 0) {
            throw new Error("Any data")
        }
        return project;

    },

    async getById(idUser, projectId) {
        const project = await prisma.project.findUnique({ where: { id: projectId, userId: idUser } });

        if (!project) {
            throw new Error("Any data")
        }
        return project;
    },

    async update(idUser, projectId, data) {
        const updateProject = await prisma.project.update({ where: { userId: idUser, id: projectId }, data: { ...data } });

        if (!updateTask) {
            throw new Error("Any data")
        }
        return updateProject;
    },

    async remove(idUser, projectId) {
        const removeProject = await prisma.project.delete({ where: { id: projectId, userId: idUser } });

        if (!removeProject) {
            throw new Error("Any data")
        }
        return removeProject;
    }

}
module.exports = projectService;