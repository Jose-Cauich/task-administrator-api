const request = require('supertest');
const app = require('../app');
const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

let token;

beforeEach(async () => {
    await prisma.task.deleteMany();
    await prisma.project.deleteMany();
    await prisma.user.deleteMany();

    const res = await request(app).post('/api/auth/register')
        .send({ name: 'Test', email: 'test@test.com', password: 'password123' });
    token = res.body.token;
});

afterAll(async () => {
    await prisma.$disconnect();
});

describe('Projects', () => {

    it('crea un proyecto', async () => {
        const res = await request(app).post('/api/projects')
            .set('Authorization', `Bearer ${token}`)
            .send({ name: 'Proyecto 1', description: 'Descripción de prueba' });

        expect(res.status).toBe(201);
        expect(res.body).toHaveProperty('id');
        expect(res.body.name).toBe('Proyecto 1');
    });

    it('obtiene todos los proyectos', async () => {
        await request(app).post('/api/projects')
            .set('Authorization', `Bearer ${token}`)
            .send({ name: 'Proyecto 1', description: 'Descripción' });

        const res = await request(app).get('/api/projects')
            .set('Authorization', `Bearer ${token}`);

        expect(res.status).toBe(200);
        expect(Array.isArray(res.body)).toBe(true);
        expect(res.body.length).toBeGreaterThan(0);
    });

    it('obtiene un proyecto por id', async () => {
        const proyecto = await request(app).post('/api/projects')
            .set('Authorization', `Bearer ${token}`)
            .send({ name: 'Proyecto 1', description: 'Descripción' });

        const res = await request(app).get(`/api/projects/${proyecto.body.id}`)
            .set('Authorization', `Bearer ${token}`);

        expect(res.status).toBe(200);
        expect(res.body.id).toBe(proyecto.body.id);
        expect(res.body.name).toBe(proyecto.body.name);
    });

    it('actualiza un proyecto', async () => {
        const proyecto = await request(app).post('/api/projects')
            .set('Authorization', `Bearer ${token}`)
            .send({ name: 'Proyecto 1', description: 'Descripción' });

        const res = await request(app).put(`/api/projects/${proyecto.body.id}`)
            .set('Authorization', `Bearer ${token}`)
            .send({ name: 'Proyecto actualizado' });

        expect(res.status).toBe(200);
        expect(res.body.name).toBe('Proyecto actualizado');
    });

    it('elimina un proyecto', async () => {
        const proyecto = await request(app).post('/api/projects')
            .set('Authorization', `Bearer ${token}`)
            .send({ name: 'Proyecto 1', description: 'Descripción' });

        const res = await request(app).delete(`/api/projects/${proyecto.body.id}`)
            .set('Authorization', `Bearer ${token}`);

        expect(res.status).toBe(204);
    });

});