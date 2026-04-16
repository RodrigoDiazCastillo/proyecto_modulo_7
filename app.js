const express = require('express');
const { conectarDB, sequelize } = require('./config/db');
const userRoutes = require('./routes/userRoutes');

const app = express();
app.use(express.json());

// Conexión y Sincronización
conectarDB();
sequelize.sync({ force: false }); 

app.use('/usuarios', userRoutes);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`🚀 Servidor en puerto ${PORT}`));