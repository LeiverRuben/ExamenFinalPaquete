const express = require('express');
require('dotenv').config();
const cors = require('cors');
const bodyParser = require('body-parser');

const authRoutes = require('./src/routes/authRoutes');
const paqueteRoutes = require('./src/routes/paqueteRoutes');
const setupSwagger = require('./src/config/swagger');
const { initDb } = require('./src/models');

const app = express();
const PORT = 3000;

// Initialize Database (MySQL)
initDb();

// Middleware
app.use(cors());
app.use(bodyParser.json());

// Documentation
setupSwagger(app);

// Routes
app.use('/auth', authRoutes);
app.use('/paquetes', paqueteRoutes);

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
