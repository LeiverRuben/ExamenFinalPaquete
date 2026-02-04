const express = require('express');
const router = express.Router();
const paqueteController = require('../controllers/paqueteController');
const { authenticateToken, authorize } = require('../middleware/auth');

/**
 * @swagger
 * /paquetes:
 *   get:
 *     summary: List packages
 *     tags: [Paquetes]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: List of packages
 */
router.get('/', authenticateToken, authorize(['ADMIN', 'USUARIO']), paqueteController.getAllPaquetes);

/**
 * @swagger
 * /paquetes:
 *   post:
 *     summary: Create package
 *     tags: [Paquetes]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               codigoSeguimiento:
 *                 type: string
 *               origen:
 *                 type: string
 *               destino:
 *                 type: string
 *               estado:
 *                 type: string
 *     responses:
 *       201:
 *         description: Created
 */
router.post('/', authenticateToken, authorize(['ADMIN', 'USUARIO']), paqueteController.createPaquete);

/**
 * @swagger
 * /paquetes/{id}:
 *   get:
 *     summary: Get package by ID
 *     tags: [Paquetes]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Package found
 */
router.get('/:id', authenticateToken, authorize(['ADMIN', 'USUARIO']), paqueteController.getPaqueteById);

/**
 * @swagger
 * /paquetes/{id}:
 *   put:
 *     summary: Update package
 *     tags: [Paquetes]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               origen:
 *                 type: string
 *               destino:
 *                 type: string
 *               estado:
 *                 type: string
 *     responses:
 *       200:
 *         description: Updated
 */
router.put('/:id', authenticateToken, authorize(['ADMIN']), paqueteController.updatePaquete);

router.delete('/:id', authenticateToken, authorize(['ADMIN']), paqueteController.deletePaquete);

module.exports = router;
