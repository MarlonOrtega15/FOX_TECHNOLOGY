const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');
const app = express();

app.use(cors());
app.use(express.json());

const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: 'Andres.69', // Cambia esto por tu clave de MySQL
    database: 'fox_technology'
});

db.connect(err => {
    if (err) throw err;
    console.log("🦊 Conexión exitosa a la base de datos Fox Tech");
});

// Rutas de API
app.get('/api/productos', (req, res) => {
    db.query('SELECT * FROM productos', (err, results) => {
        if (err) res.status(500).send(err);
        else res.json(results);
    });
});

app.post('/api/productos', (req, res) => {
    const { nombre, precio, stock, imagen_url, categoria } = req.body;
    db.query('INSERT INTO productos (nombre, precio, stock, imagen_url, categoria) VALUES (?,?,?,?,?)', 
    [nombre, precio, stock, imagen_url, categoria], (err) => {
        if (err) res.status(500).send(err);
        else res.json({ message: "Producto creado" });
    });
});

app.put('/api/productos/:id', (req, res) => {
    const { precio, stock } = req.body;
    db.query('UPDATE productos SET precio = ?, stock = ? WHERE id = ?', [precio, stock, req.params.id], (err) => {
        if (err) res.status(500).send(err);
        else res.json({ message: "Sincronizado" });
    });
});

app.delete('/api/productos/:id', (req, res) => {
    db.query('DELETE FROM productos WHERE id = ?', [req.params.id], (err) => {
        if (err) res.status(500).send(err);
        else res.json({ message: "Eliminado" });
    });
});

app.listen(3000, () => console.log("🚀 Servidor Fox Tech en http://localhost:3000"));