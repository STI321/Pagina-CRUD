const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

const conexion = mysql.createConnection({
host: "localhost",
user: "root",
password: "Stiven",
database: "conecta_emprendedores"
});

conexion.connect((error)=>{
if(error){
console.log("Error de conexión:", error);
}else{
console.log("Conectado a la base de datos");
}
});

app.get("/emprendedores",(req,res)=>{

conexion.query("SELECT * FROM emprendedores",(error,resultado)=>{

if(error){
console.log(error);
}else{
res.json(resultado);
}

});

});

// --- RUTA PARA GUARDAR (POST) ---
app.post("/emprendedores", (req, res) => {
const { nombre, proyecto, correo, telefono, direccion } = req.body;
const sql = "INSERT INTO emprendedores (nombre, proyecto, correo, telefono, direccion) VALUES (?, ?, ?, ?, ?)";

conexion.query(sql, [nombre, proyecto, correo, telefono, direccion], (error, resultado) => {
if (error) {
console.log("Error al insertar:", error);
res.status(500).json({ mensaje: "Error al guardar" });
} else {
console.log("Emprendedor guardado con éxito");
res.json({ mensaje: "Emprendedor guardado con éxito" });
}
});
});

// --- RUTA PARA ELIMINAR (DELETE) ---
app.delete("/emprendedores/:id", (req, res) => {
const id = req.params.id;
conexion.query("DELETE FROM emprendedores WHERE id_emprendedor = ?", [id], (error, resultado) => {
if (error) {
console.log("Error al eliminar:", error);
res.status(500).json({ mensaje: "Error al eliminar" });
} else {
console.log("Emprendedor eliminado con éxito");
res.json({ mensaje: "Eliminado correctamente" });
}
});
});



app.listen(3000, ()=>{
    console.log("Servidor corriendo en puerto 3000");
});