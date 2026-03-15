const formulario = document.getElementById('login_formulario');

formulario.addEventListener('submit', async (e) => {
    e.preventDefault(); // Evita que la página se recargue

    const formData = new FormData(formulario);
    const data = Object.fromEntries(formData);

    // VALIDACIÓN ANTES DE ENVIAR
    if (data.password.length < 6) {
        alert("La contraseña debe tener mínimo 6 caracteres");
        return;
    }
    if(!data.correo.includes("@")){
alert("Ingrese un correo válido");
return;
}

    try {
        const response = await fetch('http://localhost:3000/api/login', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data)
        });

        const result = await response.json();

        if (response.ok) {
            alert(result.mensaje);
            window.location.href = '../index.html'; 
        } else {
            alert("Error: " + result.error);
        }

    } catch (error) {
        console.error("Error al conectar:", error);
        alert("No se pudo conectar con el servidor. Verifica que esté encendido.");
    }
});