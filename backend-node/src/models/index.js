const sequelize = require('../config/database');
const Usuario = require('./usuarios.model');
const Paquete = require('./paquetes.model');
const bcrypt = require('bcryptjs');

const initDb = async () => {
    try {
        await sequelize.sync({ force: false });
        console.log('Database synced');

        const adminExists = await Usuario.findOne({ where: { username: 'admin' } });
        if (!adminExists) {
            const hashedPassword = await bcrypt.hash('admin123', 10);
            await Usuario.create({ username: 'admin', password: hashedPassword, role: 'ADMIN' });
            console.log('Admin user created');
        }

        const userExists = await Usuario.findOne({ where: { username: 'user' } });
        if (!userExists) {
            const hpass = await bcrypt.hash('user123', 10);
            await Usuario.create({ username: 'user', password: hpass, role: 'USUARIO' });
            console.log('Standard user created');
        }

    } catch (error) {
        console.error('Unable to connect to the database:', error);
    }
};

module.exports = { Usuario, Paquete, initDb, sequelize };
