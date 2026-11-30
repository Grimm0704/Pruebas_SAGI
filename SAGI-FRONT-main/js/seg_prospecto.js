
// ==========================================
// SAGI - SEGUIMIENTO DE PROSPECTOS
// ==========================================

document.addEventListener("DOMContentLoaded", function () {

    // ==========================================
    // DATOS DE DEMOSTRACIÓN
    // ==========================================

    const prospectos = {

        PROS001: {
            id: "PROS001",
            nombre: "Roberto Sánchez",
            telefono: "667 111 2233",
            correo: "No especificado",
            operacion: "Compra",
            presupuesto: "$2,500,000",
            medio: "No especificado",
            estado: "En seguimiento",

            historial: [
                {
                    fecha: "2026-11-21",
                    hora: "10:00",
                    tipo: "Llamada",
                    resultado: "Contacto establecido",
                    descripcion: "Se estableció contacto inicial con el prospecto.",
                    responsable: "Asesor CasaFast"
                },
                {
                    fecha: "2026-11-23",
                    hora: "12:30",
                    tipo: "Mensaje",
                    resultado: "Interesado",
                    descripcion: "El prospecto confirmó su interés en adquirir una propiedad.",
                    responsable: "Asesor CasaFast"
                }
            ]
        },

        PROS002: {
            id: "PROS002",
            nombre: "Laura Martínez",
            telefono: "667 222 3344",
            correo: "No especificado",
            operacion: "Renta",
            presupuesto: "$10,000 / mes",
            medio: "No especificado",
            estado: "Nuevo",
            historial: []
        },

        PROS003: {
            id: "PROS003",
            nombre: "Gabriela Torres",
            telefono: "667 333 4455",
            correo: "No especificado",
            operacion: "Compra",
            presupuesto: "$1,800,000",
            medio: "No especificado",
            estado: "Interesado",
            historial: []
        },

        PROS004: {
            id: "PROS004",
            nombre: "Andrés Ramírez",
            telefono: "667 444 5566",
            correo: "No especificado",
            operacion: "Renta",
            presupuesto: "$8,000 / mes",
            medio: "No especificado",
            estado: "Convertido",
            historial: []
        }

    };


    // ==========================================
    // OBTENER ID DEL PROSPECTO
    // ==========================================

    const parametros = new URLSearchParams(window.location.search);

    const idProspecto = parametros.get("id");

    const prospecto = prospectos[idProspecto];


    // ==========================================
    // VALIDAR PROSPECTO
    // ==========================================

    if (!prospecto) {

        alert("No se encontró el prospecto solicitado.");

        window.location.href = "prospectos.html";

        return;
    }


    // ==========================================
    // FUNCIONES GENERALES
    // ==========================================

    function colocarTexto(id, valor) {

        const elemento = document.getElementById(id);

        if (elemento) {
            elemento.textContent = valor || "No especificado";
        }

    }


    function obtenerFechaLocal() {

        const fecha = new Date();

        const anio = fecha.getFullYear();

        const mes = String(fecha.getMonth() + 1).padStart(2, "0");

        const dia = String(fecha.getDate()).padStart(2, "0");

        return `${anio}-${mes}-${dia}`;

    }


    function formatearFecha(fecha) {

        if (!fecha) return "No especificada";

        const partes = fecha.split("-");

        return `${partes[2]}/${partes[1]}/${partes[0]}`;

    }


    function obtenerClaveHistorial() {

        return `sagiHistorial_${idProspecto}`;

    }


    function obtenerClaveProxima() {

        return `sagiProxima_${idProspecto}`;

    }


    // ==========================================
    // MOSTRAR DATOS DEL PROSPECTO
    // ==========================================

    colocarTexto("avatarSeguimiento", prospecto.nombre.charAt(0));

    colocarTexto("nombreSeguimiento", prospecto.nombre);

    colocarTexto("claveSeguimiento", prospecto.id);

    colocarTexto("telefonoSeguimiento", prospecto.telefono);

    colocarTexto("correoSeguimiento", prospecto.correo);

    colocarTexto("operacionSeguimiento", prospecto.operacion);

    colocarTexto("presupuestoSeguimiento", prospecto.presupuesto);

    colocarTexto("medioSeguimiento", prospecto.medio);

    colocarTexto("estadoSeguimiento", prospecto.estado);

    // ==========================================
    // ENLACE AL SEGUIMIENTO
    // ==========================================

    const botonSeguimiento = document.getElementById("btnSeguimiento");

    if (botonSeguimiento) {

        botonSeguimiento.href =
            `seguimiento_prospecto.html?id=${encodeURIComponent(prospecto.id)}`;

    }


    // ==========================================
    // COLOR DEL ESTADO
    // ==========================================

    const estadoElemento = document.getElementById("estadoSeguimiento");

    if (estadoElemento) {

        estadoElemento.classList.remove(
            "pendiente",
            "disponible",
            "cancelado"
        );

        if (prospecto.estado === "Convertido") {

            estadoElemento.classList.add("disponible");

        } else if (prospecto.estado === "No interesado") {

            estadoElemento.classList.add("cancelado");

        } else {

            estadoElemento.classList.add("pendiente");

        }

    }


    // ==========================================
    // CARGAR HISTORIAL GUARDADO
    // ==========================================

    let historial = JSON.parse(
        localStorage.getItem(obtenerClaveHistorial)
    );

    if (!Array.isArray(historial)) {

        historial = prospecto.historial;

        localStorage.setItem(
            obtenerClaveHistorial(),
            JSON.stringify(historial)
        );

    }


    // ==========================================
    // MOSTRAR HISTORIAL
    // ==========================================

    function mostrarHistorial() {

        const cuerpo = document.getElementById(
            "cuerpoHistorialProspecto"
        );

        if (!cuerpo) return;

        cuerpo.innerHTML = "";

        if (historial.length === 0) {

            const fila = document.createElement("tr");

            const celda = document.createElement("td");

            celda.colSpan = 6;

            celda.textContent = "No hay actividades registradas.";

            fila.appendChild(celda);

            cuerpo.appendChild(fila);

            return;
        }


        // Mostrar primero las actividades más recientes

        const actividadesOrdenadas = [...historial].sort(function (a, b) {

            return `${b.fecha} ${b.hora}`.localeCompare(
                `${a.fecha} ${a.hora}`
            );

        });


        actividadesOrdenadas.forEach(function (actividad) {

            const fila = document.createElement("tr");

            const valores = [
                formatearFecha(actividad.fecha),
                actividad.hora,
                actividad.tipo,
                actividad.resultado,
                actividad.descripcion,
                actividad.responsable
            ];

            valores.forEach(function (valor) {

                const celda = document.createElement("td");

                celda.textContent = valor;

                fila.appendChild(celda);

            });

            cuerpo.appendChild(fila);

        });

    }


    // ==========================================
    // REGISTRAR NUEVA ACTIVIDAD
    // ==========================================

    const formularioActividad = document.getElementById(
        "formularioActividad"
    );

    const fechaActividad = document.getElementById("fechaActividad");

    if (fechaActividad) {
        fechaActividad.max = obtenerFechaLocal();
    }


    if (formularioActividad) {

        formularioActividad.addEventListener("submit", function (evento) {

            evento.preventDefault();

            const nuevaActividad = {

                fecha: fechaActividad.value,

                hora: document.getElementById("horaActividad").value,

                tipo: document.getElementById("tipoActividad").value,

                resultado: document.getElementById("resultadoActividad").value,

                descripcion: document.getElementById("descripcionActividad").value.trim(),

                responsable: "Asesor CasaFast"

            };


            // Validar fecha

            if (nuevaActividad.fecha > obtenerFechaLocal()) {

                alert("La fecha de la actividad no puede ser futura.");

                return;
            }


            // Agregar actividad al historial

            historial.push(nuevaActividad);


            // Guardar en localStorage

            localStorage.setItem(
                obtenerClaveHistorial(),
                JSON.stringify(historial)
            );


            // Actualizar tabla

            mostrarHistorial();


            // Limpiar formulario

            formularioActividad.reset();

            alert("La actividad se registró correctamente.");

        });

    }


    // ==========================================
    // CARGAR PRÓXIMA ACTIVIDAD
    // ==========================================

    const formularioProxima = document.getElementById(
        "formularioProximaActividad"
    );

    const fechaProxima = document.getElementById(
        "fechaProximaActividad"
    );

    if (fechaProxima) {

        fechaProxima.min = obtenerFechaLocal();

    }


    function mostrarProximaActividad() {

        const actividad = JSON.parse(
            localStorage.getItem(obtenerClaveProxima())
        );

        const elemento = document.getElementById(
            "proximaActividadRegistrada"
        );

        if (!elemento) return;

        if (!actividad) {

            elemento.textContent = "No hay actividades programadas.";

            return;
        }


        elemento.textContent =
            `${actividad.tipo} | ${formatearFecha(actividad.fecha)} | ` +
            `${actividad.hora} | ${actividad.descripcion}`;

    }


    // ==========================================
    // PROGRAMAR PRÓXIMA ACTIVIDAD
    // ==========================================

    if (formularioProxima) {

        formularioProxima.addEventListener("submit", function (evento) {

            evento.preventDefault();

            const nuevaActividad = {

                tipo: document.getElementById(
                    "tipoProximaActividad"
                ).value,

                fecha: fechaProxima.value,

                hora: document.getElementById(
                    "horaProximaActividad"
                ).value,

                descripcion: document.getElementById(
                    "descripcionProximaActividad"
                ).value.trim()

            };


            // Validar fecha

            if (nuevaActividad.fecha < obtenerFechaLocal()) {

                alert("La fecha programada no puede ser anterior a hoy.");

                return;
            }


            // Guardar próxima actividad

            localStorage.setItem(
                obtenerClaveProxima(),
                JSON.stringify(nuevaActividad)
            );


            // Actualizar información

            mostrarProximaActividad();


            // Limpiar formulario

            formularioProxima.reset();

            alert("La próxima actividad fue programada correctamente.");

        });

    }


    // ==========================================
    // ENLACE AL DETALLE DEL PROSPECTO
    // ==========================================

    const botonDetalle = document.getElementById(
        "btnDetalleProspecto"
    );

    if (botonDetalle) {

        botonDetalle.href =
            `det_prospecto.html?id=${encodeURIComponent(idProspecto)}`;

    }


    // ==========================================
    // INICIALIZAR INFORMACIÓN
    // ==========================================

    mostrarHistorial();

    mostrarProximaActividad();

});
