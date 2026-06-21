const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const { PrismaClient } = require('@prisma/client');
const { PrismaPg } = require('@prisma/adapter-pg');

const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL });


const prisma = new PrismaClient({ adapter });



const authservice = {

    async register(data) {

        const existe = await prisma.user.findUnique({ where: { email: data.email } }) //repository

        if (existe) {
            throw new Error("El correo ya está registrado")
        }

        else {

            const contrasenaHash = await bcrypt.hash(data.password, 10)
            const NewUser = await prisma.user.create({

                data: {
                    name: data.name,
                    email: data.email,
                    password: contrasenaHash
                }
            })
            const token = jwt.sign({ id: NewUser.id, email: NewUser.email }, process.env.JWT_SECRET, { expiresIn: "1d" })
            const { password, ...userSinPass } = NewUser;
            return { userSinPass, token }
        }

    },


    async login(data) {

        const user = await prisma.user.findUnique({ where: { email: data.email } }) //obj completo

        if (user) {
            const validation = await bcrypt.compare(data.password, user.password);

            if (validation) {

                const token = jwt.sign({ id: user.id, email: user.email }, process.env.JWT_SECRET, { expiresIn: "1d" });
                const { password, ...userSinPass } = user;
                return { userSinPass, token }
            }

            else throw new Error("Las crendenciales son incorrectas")

        } else {
            throw new Error("no se encontro el usuario");
        }
    }
}

module.exports = authservice; 