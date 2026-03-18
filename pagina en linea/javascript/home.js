document.addEventListener("DOMContentLoaded", () => {
    
    // --- 1. LÓGICA DE LOGIN ---
    const loginForm = document.getElementById("login_formulario");
    
    if (loginForm) {
        loginForm.addEventListener("submit", async (e) => {
            e.preventDefault();

            const formData = new FormData(loginForm);
            const datos = Object.fromEntries(formData.entries());

            try {
                const respuesta = await fetch("http://localhost:3000/api/login", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify(datos)
                });

                const resultado = await respuesta.json();

                if (respuesta.ok) {
                    alert("¡Bienvenido a Conecta Emprendedores!");
                    // Al estar ambos en la carpeta /html/, no necesitas puntos ni barras
                    window.location.href = "home.html"; 
                } else {
                    alert("Error: " + resultado.mensaje);
                }
            } catch (error) {
                console.error("Error de conexión:", error);
                alert("No se pudo conectar con el servidor.");
            }
        });
    }

    // --- 2. LÓGICA DEL MENÚ (SIDEBAR) ---
    window.toggleMenu = function() {
        // En login es <nav id="sidebar">, en home es <aside class="sidebar">
        const sidebar = document.getElementById("sidebar") || document.querySelector(".sidebar");
        if (sidebar) {
            sidebar.classList.toggle("active");
        }
    };

    // --- 3. CERRAR SESIÓN (Solo para Home) ---
    const logoutBtn = document.querySelector(".logout");
    if (logoutBtn) {
        logoutBtn.addEventListener("click", () => {
            window.location.href = "login.html";
        });
    }
});