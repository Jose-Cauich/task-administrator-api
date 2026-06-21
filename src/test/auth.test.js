const request = require('supertest');
const app = require('../app');
const { PrismaClient } = require('@prisma/client');
const { PrismaPg } = require('@prisma/adapter-pg');
const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL });

const prisma = new PrismaClient({ adapter });

beforeEach(async () => {
    await prisma.task.deleteMany();
    await prisma.user.deleteMany();
});

afterAll(async () => {
    await prisma.$disconnect();
});

describe('Registrar usuario', () => {

    it('registrar un usuario nuevo', async () => {
        const res = await request(app).post('/api/auth/register').send({ name: 'Test User', email: 'test@example.com', password: 'password123' });

        expect(res.status).toBe(201);
        expect(res.body).toHaveProperty('token');
        expect(res.body.userSinPass).not.toHaveProperty('password');
    });

});