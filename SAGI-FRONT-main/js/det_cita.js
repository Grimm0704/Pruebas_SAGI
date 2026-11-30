
// ==========================================
// SAGI - DETALLE DE CITA
// ==========================================

document.addEventListener("DOMContentLoaded", function () {

    const CLAVE_ALMACENAMIENTO = "sagiCitas";

    // ==========================================
    // OBTENER IDENTIFICADOR DE LA URL
    // ==========================================

    const parametros = new URLSearchParams(window.location.search);

    const idCita = parametros.get("id");

    // ==========================================
    // OBTENER CITAS DEL ALMACENAMIENTO
    // ==========================================

    const datosGuardados = localStorage.getItem(CLAVE_ALMACENAMIENTO);

    if (!datosGuardados) {
        alert("No hay citas registradas en el sistema.");
        window.location.href = "citas.html";
        return;
    }

    const citas = JSON.parse(datosGuardados);

    // Buscar la cita solicitada
    const cita = citas.find(elemento => elemento.id === idCita);

    // Verificar que exista
    if (!cita) {
        alert("No se encontró la cita solicitada.");
        window.location.href = "citas.html";
        return;
    }

    // ==========================================
    // FUNCIÓN PARA MOSTRAR INFORMACIÓN
    // ==========================================

    function colocarTexto(id, valor) {

        const elemento = document.getElementById(id);

        if (elemento) {
            elemento.textContent = valor || "No especificado";
        }
    }

    // ==========================================
    // MOSTRAR RESUMEN
    // ==========================================

    colocarTexto("claveCita", cita.id);
    colocarTexto("nombreCliente", cita.cliente);

    colocarTexto(
        "avatarCita",
        cita.cliente ? cita.cliente.charAt(0).toUpperCase() : "C"
    );

    colocarTexto("estadoCita", cita.estado);

    // Actualizar clase visual del estado
    const estadoElemento = document.getElementById("estadoCita");

    estadoElemento.classList.remove(
        "pendiente",
        "disponible",
        "cancelado"
    );

    if (cita.estado === "Programada") {
        estadoElemento.classList.add("pendiente");
    } else if (cita.estado === "Completada") {
        estadoElemento.classList.add("disponible");
    } else {
        estadoElemento.classList.add("cancelado");
    }

    // ==========================================
    // INFORMACIÓN DEL CLIENTE
    // ==========================================

    colocarTexto("clienteDetalle", cita.cliente);
    colocarTexto("tipoClienteDetalle", cita.tipoCliente);
    colocarTexto("clienteIdDetalle", cita.clienteId);

    // ==========================================
    // INFORMACIÓN DE LA CITA
    // ==========================================

    colocarTexto("tipoCitaDetalle", cita.tipo);

    colocarTexto(
        "propiedadDetalle",
        cita.propiedad === "Sin propiedad" ? "No relacionada" : cita.propiedad
    );

    colocarTexto("fechaDetalle", cita.fecha);
    colocarTexto("horaDetalle", cita.hora);

    // ==========================================
    // UBICACIÓN
    // ==========================================

    const lugares = {
        Inmueble: "En el inmueble",
        Oficina: "Oficina CasaFast",
        Domicilio: "Domicilio del cliente",
        Virtual: "Reunión virtual"
    };

    colocarTexto(
        "lugarDetalle",
        lugares[cita.lugar] || cita.lugar
    );

    colocarTexto("direccionDetalle", cita.direccion);

    // ==========================================
    // OBSERVACIONES
    // ==========================================

    colocarTexto(
        "observacionesDetalle",
        cita.observaciones || "Sin observaciones registradas."
    );

});
