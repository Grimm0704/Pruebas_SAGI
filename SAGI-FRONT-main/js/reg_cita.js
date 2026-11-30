// ==========================================
// SAGI - REGISTRO DE CITAS
// ==========================================

document.addEventListener("DOMContentLoaded", function () {

    const formulario = document.getElementById("formularioCita");

    const tipoCliente = document.getElementById("tipoCliente");
    const clienteCita = document.getElementById("clienteCita");

    const fechaCita = document.getElementById("fechaCita");

    const CLAVE_ALMACENAMIENTO = "sagiCitas";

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
            lugar: "Inmueble",
            direccion: "",
            observaciones: "",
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
            lugar: "Oficina",
            direccion: "",
            observaciones: "",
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
            lugar: "Inmueble",
            direccion: "",
            observaciones: "",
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
            lugar: "Oficina",
            direccion: "",
            observaciones: "",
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
            lugar: "Oficina",
            direccion: "",
            observaciones: "",
            estado: "Programada"
        }
    ];

    // Inicializar almacenamiento si todavía no existe
    function obtenerCitas() {

        const datosGuardados = localStorage.getItem(CLAVE_ALMACENAMIENTO);

        if (datosGuardados) {
            return JSON.parse(datosGuardados);
        }

        localStorage.setItem(
            CLAVE_ALMACENAMIENTO,
            JSON.stringify(citasIniciales)
        );

        return citasIniciales;
    }

    // ==========================================
    // CLIENTES DISPONIBLES
    // ==========================================

    const clientes = {
        Prospecto: [
            { id: "PROS001", nombre: "Roberto Sánchez" },
            { id: "PROS002", nombre: "Laura Martínez" },
            { id: "PROS003", nombre: "Gabriela Torres" },
            { id: "PROS004", nombre: "Andrés Ramírez" }
        ],

        Propietario: [
            { id: "PROP001", nombre: "Juan Pérez López" },
            { id: "PROP002", nombre: "María López" },
            { id: "PROP003", nombre: "Carlos Ramírez" }
        ]
    };

    // Cambiar clientes según el tipo seleccionado
    tipoCliente.addEventListener("change", function () {

        const tipo = tipoCliente.value;

        clienteCita.innerHTML =
            '<option value="">Seleccionar cliente</option>';

        if (!tipo || !clientes[tipo]) {
            return;
        }

        clientes[tipo].forEach(cliente => {

            const opcion = document.createElement("option");

            opcion.value = cliente.id;
            opcion.textContent = cliente.nombre;

            clienteCita.appendChild(opcion);
        });

    });

    // ==========================================
    // FECHA MÍNIMA
    // ==========================================

    const hoy = new Date();
    const fechaLocal = new Date(
        hoy.getTime() - hoy.getTimezoneOffset() * 60000
    ).toISOString().split("T")[0];

    fechaCita.min = fechaLocal;

    // ==========================================
    // GENERAR CLAVE DE CITA
    // ==========================================

    function generarClave() {

        const citas = obtenerCitas();

        const mayorNumero = citas.reduce((mayor, cita) => {

            const numero = parseInt(cita.id.replace("CIT", ""), 10);

            return Math.max(mayor, numero);

        }, 0);

        return "CIT" + String(mayorNumero + 1).padStart(3, "0");
    }

    // ==========================================
    // FORMATEAR FECHA Y HORA
    // ==========================================

    function formatearFecha(fecha) {

        const [anio, mes, dia] = fecha.split("-");

        return `${dia}/${mes}/${anio}`;
    }

    function formatearHora(hora) {

        const [horas, minutos] = hora.split(":");

        const horaNumero = Number(horas);
        const periodo = horaNumero >= 12 ? "PM" : "AM";

        const hora12 = horaNumero % 12 || 12;

        return `${String(hora12).padStart(2, "0")}:${minutos} ${periodo}`;
    }

    // ==========================================
    // REGISTRAR CITA
    // ==========================================

    formulario.addEventListener("submit", function (evento) {

        evento.preventDefault();

        if (!formulario.checkValidity()) {
            formulario.reportValidity();
            return;
        }

        const tipo = tipoCliente.value;
        const clienteId = clienteCita.value;

        const clienteSeleccionado = clientes[tipo].find(
            cliente => cliente.id === clienteId
        );

        if (!clienteSeleccionado) {
            alert("Selecciona un cliente válido.");
            return;
        }

        const fechaSeleccionada = fechaCita.value;

        if (fechaSeleccionada < fechaLocal) {
            alert("No puedes registrar una cita con fecha anterior a hoy.");
            return;
        }

        const nuevaCita = {

            id: generarClave(),

            clienteId: clienteId,
            cliente: clienteSeleccionado.nombre,
            tipoCliente: tipo,

            tipo: document.getElementById("tipoCita").value,

            propiedad:
                document.getElementById("propiedadCita").value || "Sin propiedad",

            fecha: formatearFecha(fechaSeleccionada),

            hora: formatearHora(
                document.getElementById("horaCita").value
            ),

            lugar: document.getElementById("lugarCita").value,

            direccion:
                document.getElementById("direccionCita").value.trim(),

            observaciones:
                document.getElementById("observacionesCita").value.trim(),

            estado: "Programada"
        };

        const citas = obtenerCitas();

        citas.push(nuevaCita);

        localStorage.setItem(
            CLAVE_ALMACENAMIENTO,
            JSON.stringify(citas)
        );

        alert(
            "Cita registrada correctamente.\nClave: " + nuevaCita.id
        );

        window.location.href = "citas.html";

    });

});