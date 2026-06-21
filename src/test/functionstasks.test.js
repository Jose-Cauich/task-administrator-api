const request = require('supertest');
const app = require('../app');
const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

let token;
let taskId;

beforeEach(async () => {
    await prisma.task.deleteMany();
    await prisma.user.deleteMany();

    const response = await request(app).post('/api/auth/register').send({ name: 'Test', email: 'test@test.com', password: 'password123' });
    token = response.body.token;
});

afterAll(async () => {
    await prisma.$disconnect();
});


describe('Tasks', () => {

    it('crea una tarea', async () => {
        const response = await request(app).post('/api/tasks').set('Authorization', `Bearer ${token}`)
            .send({ title: 'Tarea 3', priority: 'HIGH' });

        expect(response.status).toBe(201);
        expect(response.body).toHaveProperty('id');
        expect(response.body.title).toBe('Tarea 3');
        expect(response.body.status).toBe('PENDING');
        taskId = response.body.id;
    });

    it('obtiene todas las tareas', async () => {

        const TAREA = await request(app).post('/api/tasks').set('Authorization', `Bearer ${token}`)
            .send({ title: 'Tarea 3', priority: 'HIGH' });

        const response = await request(app).get('/api/tasks').set('Authorization', `Bearer ${token}`);

        expect(response.status).toBe(200);
        expect(Array.isArray(response.body.tasks)).toBe(true);
        expect(response.body.tasks.length).toBeGreaterThan(0);
    });

    it('obtiene una tarea por id', async () => {

        const TAREA = await request(app).post('/api/tasks').set('Authorization', `Bearer ${token}`)
            .send({ title: 'Tarea 3', priority: 'HIGH' });

        const response = await request(app).get(`/api/tasks/${TAREA.body.id}`)
            .set('Authorization', `Bearer ${token}`);

        expect(response.status).toBe(200);
        expect(response.body.id).toBe(TAREA.body.id);
        expect(response.body.title).toBe(TAREA.body.title);
    });

    it('actualiza una tarea', async () => {

        const TAREA = await request(app).post('/api/tasks').set('Authorization', `Bearer ${token}`)
            .send({ title: 'Tarea 3', priority: 'HIGH' });

        const response = await request(app).put(`/api/tasks/${TAREA.body.id}`)
            .set('Authorization', `Bearer ${token}`)
            .send({ title: 'Tarea actualizada', status: 'IN_PROGRESS' });

        expect(response.status).toBe(200);
        expect(response.body.title).toBe('Tarea actualizada');
        expect(response.body.status).toBe('IN_PROGRESS');
    });

    it('elimina una tarea', async () => {

        const TAREA = await request(app).post('/api/tasks').set('Authorization', `Bearer ${token}`)
            .send({ title: 'Tarea 3', priority: 'HIGH' });

        const response = await request(app).delete(`/api/tasks/${TAREA.body.id}`)
            .set('Authorization', `Bearer ${token}`);

        expect(response.status).toBe(204);
    });

});