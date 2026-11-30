
// ==========================================
// SAGI - GESTIÓN Y CONSULTA DE CITAS
// ==========================================

document.addEventListener("DOMContentLoaded", function () {

    const CLAVE_ALMACENAMIENTO = "sagiCitas";

    const buscarCita = document.getElementById("buscarCita");
    const filtroTipo = document.getElementById("filtroTipo");
    const filtroEstado = document.getElementById("filtroEstadoCita");

    const tabla = document.getElementById("tablaCitas");
    const cuerpoTabla = tabla.querySelector("tbody");

    const contador = document.getElementById("contadorCitas");

    // ==========================================
    // DATOS INICIALES
    // ==========================================

    const citasIniciales = [
        {
            id: "CIT001",
            clienteId: "PROS001",
            cliente: "Roberto Sánchez",
            tipoCliente: "Prospecto",
            tipo: "Visita",
            propiedad: "CASA001",
            fecha: "28/11/2026",
            hora: "10:00 AM",
            estado: "Programada"
        },
        {
            id: "CIT002",
            clienteId: "PROS002",
            cliente: "Laura Martínez",
            tipoCliente: "Prospecto",
            tipo: "Reunión",
            propiedad: "DEP002",
            fecha: "29/11/2026",
            hora: "12:00 PM",
            estado: "Programada"
        },
        {
            id: "CIT003",
            clienteId: "PROS003",
            cliente: "Gabriela Torres",
            tipoCliente: "Prospecto",
            tipo: "Visita",
            propiedad: "CASA003",
            fecha: "25/11/2026",
            hora: "09:00 AM",
            estado: "Completada"
        },
        {
            id: "CIT004",
            clienteId: "PROS004",
            cliente: "Andrés Ramírez",
            tipoCliente: "Prospecto",
            tipo: "Firma",
            propiedad: "CASA003",
            fecha: "24/11/2026",
            hora: "04:00 PM",
            estado: "Cancelada"
        },
        {
            id: "CIT005",
            clienteId: "PROP002",
            cliente: "María López",
            tipoCliente: "Propietario",
            tipo: "Reunión",
            propiedad: "DEP002",
            fecha: "30/11/2026",
            hora: "11:00 AM",
            estado: "Programada"
        }
    ];

    // ==========================================
    // OBTENER CITAS GUARDADAS
    // ==========================================

    function obtenerCitas() {

        const datos = localStorage.getItem(CLAVE_ALMACENAMIENTO);

        if (datos) {
            return JSON.parse(datos);
        }

        localStorage.setItem(
            CLAVE_ALMACENAMIENTO,
            JSON.stringify(citasIniciales)
        );

        return citasIniciales;
    }

    let citas = obtenerCitas();

    // ==========================================
    // SEGURIDAD PARA MOSTRAR TEXTO
    // ==========================================

    function escaparHTML(texto) {

        return String(texto ?? "").replace(/[&<>"']/g, caracter => ({
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;"
        })[caracter]);
    }

    // ==========================================
    // MOSTRAR ESTADO
    // ==========================================

    function claseEstado(estado) {

        if (estado === "Programada") {
            return "pendiente";
        }

        if (estado === "Completada") {
            return "disponible";
        }

        return "cancelado";
    }

    // ==========================================
    // MOSTRAR CITAS EN LA TABLA
    // ==========================================

    function mostrarCitas() {

        cuerpoTabla.innerHTML = "";

        citas.forEach(cita => {

            const fila = document.createElement("tr");

            fila.innerHTML = `
                <td>${escaparHTML(cita.id)}</td>
                <td>${escaparHTML(cita.cliente)}</td>
                <td>${escaparHTML(cita.tipo)}</td>
                <td>${escaparHTML(cita.propiedad)}</td>
                <td>${escaparHTML(cita.fecha)}</td>
                <td>${escaparHTML(cita.hora)}</td>

                <td>
                    <span class="estado ${claseEstado(cita.estado)}">
                        ${escaparHTML(cita.estado)}
                    </span>
                </td>

                <td>
                    <a href="det_cita.html?id=${encodeURIComponent(cita.id)}"
                       class="btn-tabla">
                        Ver detalles
                    </a>
                </td>
            `;

            cuerpoTabla.appendChild(fila);

        });

        actualizarEstadisticas();
        filtrarCitas();
    }

    // ==========================================
    // ACTUALIZAR ESTADÍSTICAS
    // ==========================================

    function actualizarEstadisticas() {

        const total = citas.length;

        const programadas = citas.filter(
            cita => cita.estado === "Programada"
        ).length;

        const completadas = citas.filter(
            cita => cita.estado === "Completada"
        ).length;

        const canceladas = citas.filter(
            cita => cita.estado === "Cancelada"
        ).length;

        document.getElementById("totalCitas").textContent = total;

        document.getElementById("citasProgramadas").textContent =
            programadas;

        document.getElementById("citasCompletadas").textContent =
            completadas;

        document.getElementById("citasCanceladas").textContent =
            canceladas;
    }

    // ==========================================
    // BUSCAR Y FILTRAR
    // ==========================================

    function filtrarCitas() {

        const texto = buscarCita.value.toLowerCase().trim();

        const tipoSeleccionado = filtroTipo.value;
        const estadoSeleccionado = filtroEstado.value;

        let cantidadVisible = 0;

        citas.forEach(cita => {

            const coincideBusqueda = [

                cita.id,
                cita.cliente,
                cita.propiedad

            ].some(valor =>
                String(valor).toLowerCase().includes(texto)
            );

            const coincideTipo =
                tipoSeleccionado === "" ||
                cita.tipo === tipoSeleccionado;

            const coincideEstado =
                estadoSeleccionado === "" ||
                cita.estado === estadoSeleccionado;

            const mostrar =
                coincideBusqueda &&
                coincideTipo &&
                coincideEstado;

            const fila = Array.from(cuerpoTabla.rows).find(
                fila => fila.cells[0].textContent === cita.id
            );

            if (fila) {
                fila.style.display = mostrar ? "" : "none";
            }

            if (mostrar) {
                cantidadVisible++;
            }

        });

        contador.textContent =
            cantidadVisible +
            (cantidadVisible === 1 ? " cita" : " citas");
    }

    // ==========================================
    // EVENTOS
    // ==========================================

    buscarCita.addEventListener("input", filtrarCitas);

    filtroTipo.addEventListener("change", filtrarCitas);

    filtroEstado.addEventListener("change", filtrarCitas);

    // ==========================================
    // INICIALIZAR
    // ==========================================

    mostrarCitas();

});
