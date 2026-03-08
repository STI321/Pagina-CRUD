const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

/* ==========================
   CONEXIÓN A MYSQL
========================== */

const conexion = mysql.createConnection({
host: "localhost",
user: "root",
password: "Stiven",
database: "conecta_emprendedores"
});

conexion.connect(error => {

if(error){
console.log("❌ Error de conexión:", error);
}else{
console.log("✅ Conectado a la base de datos MySQL");
}

});


/* ==========================
   MOSTRAR EMPRENDEDORES
========================== */

app.get("/emprendedores",(req,res)=>{

const sql = "SELECT * FROM emprendedores";

conexion.query(sql,(error,resultado)=>{

if(error){
console.log("Error al consultar:",error);
res.status(500).json({mensaje:"Error al consultar"});
}else{
res.json(resultado);
}

});

});


/* ==========================
   REGISTRAR EMPRENDEDOR
========================== */

app.post("/emprendedores",(req,res)=>{

const {nombre,proyecto,correo,telefono,direccion} = req.body;

const sql = `
INSERT INTO emprendedores
(nombre,proyecto,correo,telefono,direccion)
VALUES (?,?,?,?,?)
`;

conexion.query(sql,[nombre,proyecto,correo,telefono,direccion],(error,resultado)=>{

if(error){
console.log("Error al insertar:",error);
res.status(500).json({mensaje:"Error al guardar"});
}else{
res.json({mensaje:"Emprendedor registrado correctamente"});
}

});

});


/* ==========================
   ELIMINAR EMPRENDEDOR
========================== */

app.delete("/emprendedores/:id",(req,res)=>{

const id = req.params.id;

const sql = "DELETE FROM emprendedores WHERE id_emprendedor=?";

conexion.query(sql,[id],(error,resultado)=>{

if(error){
console.log("Error al eliminar:",error);
res.status(500).json({mensaje:"Error al eliminar"});
}else{
res.json({mensaje:"Emprendedor eliminado correctamente"});
}

});

});


/* ==========================
   CONSULTAR POR CORREO
========================== */

app.get("/emprendedores/correo/:correo",(req,res)=>{

const correo = req.params.correo;

const sql = "SELECT * FROM emprendedores WHERE correo=?";

conexion.query(sql,[correo],(error,resultado)=>{

if(error){
console.log("Error al consultar:",error);
res.status(500).json({mensaje:"Error al consultar"});
}else{
res.json(resultado);
}

});

});


/* ==========================
   ACTUALIZAR POR CORREO
========================== */

app.put("/emprendedores/correo/:correo",(req,res)=>{

const correo = req.params.correo;

const {nombre,proyecto,telefono,direccion} = req.body;

const sql = `
UPDATE emprendedores
SET nombre=?, proyecto=?, telefono=?, direccion=?
WHERE correo=?
`;

conexion.query(sql,[nombre,proyecto,telefono,direccion,correo],(error,resultado)=>{

if(error){
console.log("Error al actualizar:",error);
res.status(500).json({mensaje:"Error al actualizar"});
}else{
res.json({mensaje:"Datos actualizados correctamente"});
}

});

});


/* ==========================
SERVIDOR
========================== */

app.listen(3000,()=>{
console.log("🚀 Servidor corriendo en http://localhost:3000");
});