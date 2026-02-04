const { Paquete } = require('../models');

const getAllPaquetes = async (req, res) => {
    try {
        const paquetes = await Paquete.findAll();
        res.json(paquetes);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

const createPaquete = async (req, res) => {
    try {
        const { codigoSeguimiento, origen, destino, estado } = req.body;

        if (!codigoSeguimiento || !origen || !destino || !estado) {
            return res.status(400).json({ message: 'Todos los campos son obligatorios' });
        }

        const exists = await Paquete.findOne({ where: { codigoSeguimiento } });
        if (exists) {
            return res.status(409).json({ message: 'El código de seguimiento ya existe' });
        }

        const newPaquete = await Paquete.create({
            codigoSeguimiento,
            origen,
            destino,
            estado
        });

        res.status(201).json(newPaquete);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

const getPaqueteById = async (req, res) => {
    try {
        const id = req.params.id;
        const paquete = await Paquete.findByPk(id);
        if (!paquete) return res.status(404).json({ message: 'Paquete no encontrado' });
        res.json(paquete);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

const updatePaquete = async (req, res) => {
    try {
        const id = req.params.id;
        const { origen, destino, estado } = req.body;

        const paquete = await Paquete.findByPk(id);
        if (!paquete) return res.status(404).json({ message: 'Paquete no encontrado' });

        paquete.origen = origen || paquete.origen;
        paquete.destino = destino || paquete.destino;
        paquete.estado = estado || paquete.estado;

        await paquete.save();
        res.json(paquete);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

const deletePaquete = async (req, res) => {
    try {
        const id = req.params.id;
        const deleted = await Paquete.destroy({ where: { id } });

        if (!deleted) return res.status(404).json({ message: 'Not Found' });

        res.status(204).send();
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

module.exports = { getAllPaquetes, createPaquete, getPaqueteById, updatePaquete, deletePaquete };
