
const formulario = document.getElementById("loginform");

formulario.addEventListener("submit", function(event) {

    event.preventDefault();

    const usuario = document.getElementById("usuario").value;
    const password = document.getElementById("password").value;
    const rol = document.getElementById("rol").value;

    if (usuario === "" || password === "" || rol === "") {
        alert("Completa todos los campos.");
        return;
    }

    // Redireccion segun el perfil seleccionado
    switch (rol) {

        case "asesor":
            window.location.href = "pages/asesor/asesor.html";
            break;

        case "administrador":
            window.location.href = "pages/administrador/dashboard.html";
            break;

        case "gerente":
            window.location.href = "pages/gerente/dashboard.html";
            break;

        case "propietario":
            window.location.href = "pages/propietario/dashboard.html";
            break;

        case "cliente":
            window.location.href = "pages/cliente/catalogo.html";
            break;

    }

});

