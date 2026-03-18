function mostrar(seccion){

document.getElementById("perfil").style.display="none";
document.getElementById("proyectos").style.display="none";
document.getElementById("mensajes").style.display="none";

document.getElementById(seccion).style.display="block";

}


function cerrarSesion(){

alert("Sesión cerrada");

window.location.href="login.html";

}