// URL de la API
const API_URL = "http://localhost:3000/emprendedores";


// CARGAR EMPRENDEDORES
function cargar(){

fetch(API_URL)
.then(res => res.json())
.then(data => {

const tabla = document.querySelector("#tabla tbody");
tabla.innerHTML = "";

data.forEach(emp => {

tabla.innerHTML += `
<tr>
<td>${emp.id_emprendedor}</td>
<td>${emp.nombre}</td>
<td>${emp.proyecto}</td>
<td>${emp.correo}</td>
<td>${emp.telefono}</td>
<td>${emp.direccion}</td>
<td>
<button class="btn-borrar" onclick="eliminar(${emp.id_emprendedor})">Eliminar</button>
</td>
</tr>
`;

});

})
.catch(error => console.log("Error al cargar:", error));

}


// GUARDAR EMPRENDEDOR
function guardar(){

const datos = {
nombre: document.getElementById("nombre").value,
proyecto: document.getElementById("proyecto").value,
correo: document.getElementById("correo").value,
telefono: document.getElementById("telefono").value,
direccion: document.getElementById("direccion").value
};

fetch(API_URL,{
method:"POST",
headers:{
"Content-Type":"application/json"
},
body:JSON.stringify(datos)
})
.then(res => res.json())
.then(data => {
alert("Emprendedor guardado");
cargar();
limpiarFormulario();
})
.catch(error => console.log("Error:", error));

}


// ELIMINAR EMPRENDEDOR
function eliminar(id){

if(confirm("¿Deseas eliminar este emprendedor?")){

fetch(API_URL + "/" + id,{
method:"DELETE"
})
.then(res => res.json())
.then(data => {
cargar();
})
.catch(error => console.log("Error:", error));

}

}


// LIMPIAR FORMULARIO
function limpiarFormulario(){

document.getElementById("nombre").value = "";
document.getElementById("proyecto").value = "";
document.getElementById("correo").value = "";
document.getElementById("telefono").value = "";
document.getElementById("direccion").value = "";

}


// CONSULTAR POR CORREO
function consultarCorreo(){

const correo = document.getElementById("correobuscar").value;

if(!correo){
alert("Ingrese un correo para consultar");
return;
}

fetch(API_URL + "/correo/" + correo)
.then(res => res.json())
.then(data => {

if(data.length === 0){
alert("No se encontró el emprendedor");
return;
}

document.getElementById("nombre").value = data[0].nombre;
document.getElementById("proyecto").value = data[0].proyecto;
document.getElementById("correo").value = data[0].correo;
document.getElementById("telefono").value = data[0].telefono;
document.getElementById("direccion").value = data[0].direccion;

})
.catch(error => console.log("Error:", error));

}


// ACTUALIZAR POR CORREO
function actualizarCorreo(){

const correo = document.getElementById("correobuscar").value;

if(!correo){
alert("Primero consulte un correo");
return;
}

const datos = {
nombre: document.getElementById("nombre").value,
proyecto: document.getElementById("proyecto").value,
telefono: document.getElementById("telefono").value,
direccion: document.getElementById("direccion").value
};

fetch(API_URL + "/correo/" + correo,{
method:"PUT",
headers:{
"Content-Type":"application/json"
},
body:JSON.stringify(datos)
})
.then(res => res.json())
.then(data => {
alert("Datos actualizados correctamente");
cargar();
})
.catch(error => console.log("Error:", error));

}


// CARGAR DATOS AL ABRIR LA PAGINA
cargar();