const express = require('express');
const mysql = require("mysql2");
const cors = require('cors');
const path = require('path');

const app = express();

// --- CONFIGURACIONES ---
app.use(express.json());
app.use(cors());

// Servir archivos estáticos
app.use(express.static(path.join(__dirname, 'pagina en linea')));
app.use('/html', express.static(path.join(__dirname, 'pagina en linea/html')));

// --- CONEXIÓN A LA BASE DE DATOS ---
const conexion = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "Stiven",
    database: "conecta_emprendedores"
});

conexion.connect(function(error){
    if(error){
        console.error('Error detallado:', error.message);
        return;
    }
    console.log('✅ Conexión exitosa a la base de datos');
});

// --- RUTAS API ---

// 1. Obtener todos los emprendedores (Para cargar la tabla)
app.get('/emprendedores', (req, res) => {
    const sql = 'SELECT * FROM emprendedores';
    conexion.query(sql, (err, results) => {
        if (err) {
            console.error("Error al consultar:", err);
            return res.status(500).json({ error: 'Error al obtener datos' });
        }
        res.json(results);
    });
});

// 2. Obtener UN emprendedor por ID (Para la función consultarPorId)
app.get('/emprendedores/:id', (req, res) => {
    const { id } = req.params;
    const sql = 'SELECT * FROM emprendedores WHERE id_emprendedor = ?';
    conexion.query(sql, [id], (err, result) => {
        if (err) return res.status(500).json({ error: err.message });
        if (result.length > 0) res.json(result[0]);
        else res.status(404).json({ mensaje: 'No encontrado' });
    });
});

// 3. Registrar nuevo (POST)
app.post('/api/emprendedores', (req, res) => {
    const data = req.body;
    const sql = 'INSERT INTO emprendedores SET ?';
    conexion.query(sql, data, (err, result) => {
        if (err) {
            console.error(err);
            return res.status(500).json({ error: 'Error al insertar' });
        }
        res.status(201).json({ mensaje: '¡Usuario registrado!', id: result.insertId });
    });
});

// 4. Actualizar emprendedor (PUT - Para la función actualizarRegistro)
app.put('/emprendedores/:id', (req, res) => {
    const { id } = req.params;
    const nuevosDatos = req.body;
    const sql = 'UPDATE emprendedores SET ? WHERE id_emprendedor = ?';
    conexion.query(sql, [nuevosDatos, id], (err) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json({ mensaje: 'Actualizado correctamente' });
    });
});

// 5. Eliminar emprendedor (DELETE - Para la función eliminar)
app.delete('/emprendedores/:id', (req, res) => {
    const { id } = req.params;
    const sql = 'DELETE FROM emprendedores WHERE id_emprendedor = ?';
    conexion.query(sql, [id], (err) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json({ mensaje: 'Eliminado correctamente' });
    });
});




// RUTA PARA INICIAR SESIÓN (LOGIN)
app.post('/api/login', (req, res) => {
    const { correo, password } = req.body;

    // Buscamos en la base de datos un usuario con ese correo Y esa contraseña
    const sql = 'SELECT * FROM emprendedores WHERE correo = ? AND password = ?';

    conexion.query(sql, [correo, password], (err, results) => {
        if (err) {
            console.error("Error en MySQL:", err);
            return res.status(500).json({ error: 'Error en el servidor' });
        }

        if (results.length > 0) {
            // Si hay resultados, significa que los datos son correctos
            res.json({ mensaje: '¡Inicio de sesión exitoso!', usuario: results[0].nombre });
        } else {
            // Si no hay resultados, los datos están mal
            res.status(401).json({ error: 'Correo o contraseña incorrectos' });
        }
    });
});

// --- INICIO DEL SERVIDOR ---
app.listen(3000, () => {
    console.log('🚀 Servidor API corriendo en http://localhost:3000');
});