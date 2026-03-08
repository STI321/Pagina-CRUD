// REGISTRAR EMPRENDEDOR
function registrar(){

const datos = {
nombre: document.getElementById("nombre").value,
correo: document.getElementById("correo").value,
proyecto: document.getElementById("proyecto").value,
telefono: document.getElementById("telefono").value,
direccion: document.getElementById("direccion").value
};

fetch("http://localhost:3000/emprendedores",{
method:"POST",
headers:{
"Content-Type":"application/json"
},
body:JSON.stringify(datos)
})
.then(res => res.json())
.then(data => {
alert(data.mensaje);
});

}


// MOSTRAR EMPRENDEDORES
function mostrar(){

fetch("http://localhost:3000/emprendedores")
.then(res => res.json())
.then(data => {

const tabla = document.getElementById("tabla");
tabla.innerHTML="";

data.forEach(emp => {

tabla.innerHTML += `
<tr>
<td>${emp.id_emprendedor}</td>
<td>${emp.nombre}</td>
<td>${emp.correo}</td>
<td>${emp.proyecto}</td>
<td>${emp.telefono}</td>
<td>${emp.direccion}</td>
</tr>
`;

});

});

}


// CONSULTAR POR CORREO
function consultarCorreo(){

const correo = document.getElementById("correoBuscar").value;

fetch("http://localhost:3000/emprendedores/correo/"+correo)
.then(res => res.json())
.then(data => {

if(data.length === 0){
alert("No se encontró el emprendedor");
return;
}

document.getElementById("nombre").value = data[0].nombre;
document.getElementById("proyecto").value = data[0].proyecto;
document.getElementById("telefono").value = data[0].telefono;
document.getElementById("direccion").value = data[0].direccion;

});

}


// ACTUALIZAR POR CORREO
function actualizarCorreo(){

const correo = document.getElementById("correoBuscar").value;

fetch("http://localhost:3000/emprendedores/correo/"+correo,{
method:"PUT",
headers:{
"Content-Type":"application/json"
},
body:JSON.stringify({
nombre:document.getElementById("nombre").value,
proyecto:document.getElementById("proyecto").value,
telefono:document.getElementById("telefono").value,
direccion:document.getElementById("direccion").value
})
})
.then(res=>res.json())
.then(data=>{
alert(data.mensaje);
});

}


// ELIMINAR EMPRENDEDOR
function eliminar(){

const id = document.getElementById("idEliminar").value;

fetch("http://localhost:3000/emprendedores/"+id,{
method:"DELETE"
})
.then(res=>res.json())
.then(data=>{
alert(data.mensaje);
mostrar();
});

}