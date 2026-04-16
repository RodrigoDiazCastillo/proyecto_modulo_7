const { Usuario, Pedido } = require('../models');
const { sequelize } = require('../config/db');

const userController = {
    // Obtener usuarios sin contraseña
    getAll: async (req, res) => {
        try {
            const usuarios = await Usuario.findAll({
                attributes: { exclude: ['password'] }
            });
            res.json(usuarios);
        } catch (error) {
            res.status(500).json({ error: 'Error al obtener usuarios' });
        }
    },

    // Obtener usuario con sus pedidos (Include)
    getWithOrders: async (req, res) => {
        try {
            const usuario = await Usuario.findByPk(req.params.id, {
                include: Pedido,
                attributes: { exclude: ['password'] }
            });
            if (!usuario) return res.status(404).json({ msg: 'No encontrado' });
            res.json(usuario);
        } catch (error) {
            res.status(500).json({ error: 'Error en la consulta' });
        }
    },

    // Transacción: Registro de usuario y su primer pedido
    registroCompleto: async (req, res) => {
        const t = await sequelize.transaction();
                try {
            const nuevoUser = await Usuario.create(req.body.usuario, { transaction: t });
            await Pedido.create({ ...req.body.pedido, usuarioId: nuevoUser.id }, { transaction: t });
            
            await t.commit();
            res.status(201).json({ msg: 'Usuario y pedido creados con éxito' });
        } catch (error) {
            await t.rollback();
            res.status(500).json({ error: 'Error en la transacción, se aplicó rollback' });
        }
    },

    // Actualizar usuario
    update: async (req, res) => {
        try {
            const [updated] = await Usuario.update(req.body, { where: { id: req.params.id } });
            if (!updated) return res.status(404).json({ msg: 'ID no encontrado' });
            res.json({ msg: 'Usuario actualizado con éxito' });
        } catch (error) {
            res.status(500).json({ error: 'Error al actualizar' });
        }
    },

    // Eliminar usuario
    delete: async (req, res) => {
        try {
            const deleted = await Usuario.destroy({ where: { id: req.params.id } });
            if (!deleted) return res.status(404).json({ msg: 'ID no encontrado' });
            res.json({ msg: 'Usuario eliminado' });
        } catch (error) {
            res.status(500).json({ error: 'Error al eliminar' });
        }
    }
};

module.exports = userController;