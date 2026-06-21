const request = require('supertest');
const app = require('../app');
const { PrismaClient } = require('@prisma/client');


describe("Esto es una prueba del login", () => {

    it("Prueba de login", async () => {

        const resultado = await request(app).post("/api/auth/login").send({ email: 'test@example.com', password: 'password123' })
        
        expect(resultado.status).toBe(200);
        expect(resultado.body).toHaveProperty('token');
        expect(resultado.body).not.toHaveProperty('password');
        expect(resultado.body.userSinPass).toHaveProperty('email');

    });
})