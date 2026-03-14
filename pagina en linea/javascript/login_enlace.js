const formulario = document.getElementById('login_formulario');

formulario.addEventListener('submit', async (e) => {
    e.preventDefault(); // Evita que la página se recargue

    const formData = new FormData(formulario);
    const data = Object.fromEntries(formData);

    try {
        const response = await fetch('http://localhost:3000/api/login', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data)
        });

        const result = await response.json();

        if (response.ok) {
            alert(result.mensaje);
            // Si el login es correcto, te manda a la tabla de administración
            window.location.href = '../index.html'; 
        } else {
            // Si el correo o clave están mal, muestra el error del servidor
            alert("Error: " + result.error);
        }
    } catch (error) {
        console.error("Error al conectar:", error);
        alert("No se pudo conectar con el servidor. Verifica que esté encendido.");
    }
});