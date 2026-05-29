const express = require('express');
const { Pool } = require('pg');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

const pool = new Pool({
    user: 'postgres',        // tu usuario (casi siempre postgres)
    host: 'localhost',
    database: 'soundwave_db', // nombre de tu DB
    password: '123456',  // tu contraseña real
    port: 5432,
});

// Endpoint para obtener el catálogo de canciones
app.get('/api/canciones', async (req, res) => {
    try {
        // llamamos a la función de postgres
        const result = await pool.query('SELECT * FROM obtener_catalogo()'); 
        
        res.json(result.rows); // ACA estaba la clave 🔥

    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Error en el servidor' });
    }
});

app.listen(3000, () => console.log('Backend corriendo en http://localhost:3000'));