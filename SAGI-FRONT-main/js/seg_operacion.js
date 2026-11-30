
// ==========================================
// SAGI - SEGUIMIENTO DE OPERACIONES
// ==========================================

document.addEventListener("DOMContentLoaded", function () {

    // ==========================================
    // DATOS DE DEMOSTRACIÓN
    // ==========================================

    const operaciones = {

        OPE001: {
            id: "OPE001",
            cliente: "Roberto Sánchez",
            propiedad: "CASA001",
            tipo: "Venta",
            fecha: "20/11/2026",
            asesor: "Asesor CasaFast",
            estado: "En proceso",

            etapas: [
                ["Negociación", "Acuerdo comercial entre las partes.", "Completada"],
                ["Documentación", "Recopilación y revisión de documentos.", "En proceso"],
                ["Revisión", "Verificación de requisitos y documentación.", "Pendiente"],
                ["Formalización", "Firma de contrato o documentos correspondientes.", "Pendiente"],
                ["Cierre", "Finalización de la operación inmobiliaria.", "Pendiente"]
            ],

            documentos: [
                ["Identificación oficial", "Documento de identificación del cliente.", "Recibido"],
                ["Escrituras del inmueble", "Documento que acredita la propiedad.", "Pendiente"],
                ["Comprobante de domicilio", "Documento para verificar el domicilio.", "Pendiente"]
            ],

            historial: [
                ["20/11/2026", "Inicio de operación", "Se inició el proceso de compraventa.", "Asesor CasaFast"],
                ["22/11/2026", "Negociación", "Se acordó el precio de la propiedad.", "Asesor CasaFast"]
            ],

            proximaAccion: "Solicitar y revisar los documentos pendientes para continuar con la operación."
        },

        OPE002: {
            id: "OPE002",
            cliente: "Laura Martínez",
            propiedad: "DEP002",
            tipo: "Renta",
            fecha: "21/11/2026",
            asesor: "Asesor CasaFast",
            estado: "En proceso",

            etapas: [
                ["Negociación", "Acuerdo de las condiciones de arrendamiento.", "Completada"],
                ["Documentación", "Recopilación de documentos del arrendatario.", "En proceso"],
                ["Revisión", "Verificación de los documentos recibidos.", "Pendiente"],
                ["Formalización", "Preparación y firma del contrato de arrendamiento.", "Pendiente"],
                ["Cierre", "Entrega del inmueble y conclusión de la renta.", "Pendiente"]
            ],

            documentos: [
                ["Identificación oficial", "Documento de identificación del cliente.", "Recibido"],
                ["Comprobante de domicilio", "Documento para verificar el domicilio.", "Pendiente"],
                ["Comprobante de ingresos", "Documento para acreditar capacidad de pago.", "Recibido"]
            ],

            historial: [
                ["21/11/2026", "Inicio de operación", "Se inició el proceso de arrendamiento.", "Asesor CasaFast"],
                ["23/11/2026", "Negociación", "Se acordaron las condiciones de renta.", "Asesor CasaFast"]
            ],

            proximaAccion: "Solicitar el comprobante de domicilio y continuar con la revisión documental."
        },

        OPE003: {
            id: "OPE003",
            cliente: "Gabriela Torres",
            propiedad: "CASA003",
            tipo: "Venta",
            fecha: "22/11/2026",
            asesor: "Asesor CasaFast",
            estado: "Pendiente de documentación",

            etapas: [
                ["Negociación", "Acuerdo comercial entre las partes.", "Completada"],
                ["Documentación", "Recopilación de documentos del inmueble y cliente.", "Pendiente"],
                ["Revisión", "Verificación de requisitos y documentación.", "Pendiente"],
                ["Formalización", "Preparación de documentos para la firma.", "Pendiente"],
                ["Cierre", "Finalización de la operación inmobiliaria.", "Pendiente"]
            ],

            documentos: [
                ["Identificación oficial", "Documento de identificación del cliente.", "Recibido"],
                ["Escrituras del inmueble", "Documento que acredita la propiedad.", "Pendiente"],
                ["Comprobante de domicilio", "Documento para verificar el domicilio.", "Pendiente"],
                ["Documentación adicional", "Documentos complementarios de la operación.", "Pendiente"]
            ],

            historial: [
                ["22/11/2026", "Inicio de operación", "Se registró el inicio del proceso de compraventa.", "Asesor CasaFast"],
                ["23/11/2026", "Negociación", "Se acordó el precio de la propiedad.", "Asesor CasaFast"]
            ],

            proximaAccion: "Solicitar los documentos faltantes al cliente para continuar con la operación."
        },

        OPE004: {
            id: "OPE004",
            cliente: "Andrés Ramírez",
            propiedad: "CASA003",
            tipo: "Renta",
            fecha: "15/11/2026",
            asesor: "Asesor CasaFast",
            estado: "Concluida",

            etapas: [
                ["Negociación", "Acuerdo de las condiciones de arrendamiento.", "Completada"],
                ["Documentación", "Recopilación de documentos necesarios.", "Completada"],
                ["Revisión", "Verificación de los documentos.", "Completada"],
                ["Formalización", "Firma del contrato de arrendamiento.", "Completada"],
                ["Cierre", "Entrega del inmueble y conclusión de la renta.", "Completada"]
            ],

            documentos: [
                ["Identificación oficial", "Documento de identificación del cliente.", "Recibido"],
                ["Comprobante de domicilio", "Documento para verificar el domicilio.", "Recibido"],
                ["Contrato de arrendamiento", "Contrato firmado por las partes.", "Recibido"]
            ],

            historial: [
                ["15/11/2026", "Inicio de operación", "Se inició el proceso de arrendamiento.", "Asesor CasaFast"],
                ["17/11/2026", "Documentación", "Se completó la documentación requerida.", "Asesor CasaFast"],
                ["20/11/2026", "Formalización", "Se firmó el contrato de arrendamiento.", "Asesor CasaFast"],
                ["22/11/2026", "Cierre", "La operación de renta fue concluida.", "Asesor CasaFast"]
            ],

            proximaAccion: "La operación fue concluida. No existen acciones pendientes."
        },

        OPE005: {
            id: "OPE005",
            cliente: "María López",
            propiedad: "DEP002",
            tipo: "Venta",
            fecha: "23/11/2026",
            asesor: "Asesor CasaFast",
            estado: "Cancelada",

            etapas: [
                ["Negociación", "Acuerdo comercial entre las partes.", "Completada"],
                ["Documentación", "Recopilación de documentos necesarios.", "Cancelada"],
                ["Revisión", "Verificación de requisitos y documentación.", "Cancelada"],
                ["Formalización", "Firma de contrato o documentos correspondientes.", "Cancelada"],
                ["Cierre", "Finalización de la operación inmobiliaria.", "Cancelada"]
            ],

            documentos: [
                ["Identificación oficial", "Documento de identificación del cliente.", "Recibido"],
                ["Escrituras del inmueble", "Documento que acredita la propiedad.", "Pendiente"]
            ],

            historial: [
                ["23/11/2026", "Inicio de operación", "Se registró el inicio del proceso de venta.", "Asesor CasaFast"],
                ["24/11/2026", "Cancelación", "Se canceló la operación y se detuvo el proceso.", "Asesor CasaFast"]
            ],

            proximaAccion: "La operación fue cancelada. No se realizarán nuevas actividades."
        }

    };


    // ==========================================
    // OBTENER ID DE LA URL
    // ==========================================

    const parametros = new URLSearchParams(window.location.search);

    const idOperacion = parametros.get("id");

    const operacion = operaciones[idOperacion];


    // ==========================================
    // VALIDAR OPERACIÓN
    // ==========================================

    if (!operacion) {

        alert("No se encontró la operación solicitada.");

        window.location.href = "operaciones.html";

        return;
    }


    // ==========================================
    // FUNCIÓN PARA COLOCAR TEXTO
    // ==========================================

    function colocarTexto(id, valor) {

        const elemento = document.getElementById(id);

        if (elemento) {
            elemento.textContent = valor || "No especificado";
        }

    }


    // ==========================================
    // FUNCIÓN PARA ASIGNAR ESTADOS
    // ==========================================

    function obtenerClaseEstado(estado) {

        if (estado === "Completada" || estado === "Recibido") {
            return "disponible";
        }

        if (estado === "Cancelada") {
            return "cancelado";
        }

        return "pendiente";

    }


    // ==========================================
    // RESUMEN DE LA OPERACIÓN
    // ==========================================

    colocarTexto("avatarSeguimiento", operacion.tipo.charAt(0));

    colocarTexto("claveSeguimiento", operacion.id);

    colocarTexto("clienteSeguimiento", operacion.cliente);

    colocarTexto("estadoSeguimiento", operacion.estado);

    colocarTexto("tipoSeguimiento", operacion.tipo);

    colocarTexto("propiedadSeguimiento", operacion.propiedad);

    colocarTexto("fechaSeguimiento", operacion.fecha);

    colocarTexto("asesorSeguimiento", operacion.asesor);


    // Color del estado general

    const estadoGeneral = document.getElementById("estadoSeguimiento");

    if (estadoGeneral) {

        estadoGeneral.classList.remove(
            "pendiente",
            "disponible",
            "cancelado"
        );

        estadoGeneral.classList.add(
            obtenerClaseEstado(operacion.estado)
        );

    }


    // ==========================================
    // MOSTRAR ETAPAS DEL PROCESO
    // ==========================================

    const cuerpoEtapas = document.getElementById("cuerpoEtapas");

    if (cuerpoEtapas) {

        cuerpoEtapas.innerHTML = "";

        operacion.etapas.forEach(function (etapa) {

            const fila = document.createElement("tr");

            fila.innerHTML = `
                <td>${etapa[0]}</td>
                <td>${etapa[1]}</td>
                <td>
                    <span class="estado ${obtenerClaseEstado(etapa[2])}">
                        ${etapa[2]}
                    </span>
                </td>
            `;

            cuerpoEtapas.appendChild(fila);

        });

    }


    // ==========================================
    // MOSTRAR DOCUMENTACIÓN
    // ==========================================

    const cuerpoDocumentos = document.getElementById("cuerpoDocumentos");

    if (cuerpoDocumentos) {

        cuerpoDocumentos.innerHTML = "";

        operacion.documentos.forEach(function (documento) {

            const fila = document.createElement("tr");

            fila.innerHTML = `
                <td>${documento[0]}</td>
                <td>${documento[1]}</td>
                <td>
                    <span class="estado ${obtenerClaseEstado(documento[2])}">
                        ${documento[2]}
                    </span>
                </td>
            `;

            cuerpoDocumentos.appendChild(fila);

        });

    }


    // ==========================================
    // MOSTRAR HISTORIAL
    // ==========================================

    const cuerpoHistorial = document.getElementById("cuerpoHistorial");

    if (cuerpoHistorial) {

        cuerpoHistorial.innerHTML = "";

        operacion.historial.forEach(function (actividad) {

            const fila = document.createElement("tr");

            fila.innerHTML = `
                <td>${actividad[0]}</td>
                <td>${actividad[1]}</td>
                <td>${actividad[2]}</td>
                <td>${actividad[3]}</td>
            `;

            cuerpoHistorial.appendChild(fila);

        });

    }


    // ==========================================
    // MOSTRAR PRÓXIMA ACCIÓN
    // ==========================================

    colocarTexto("proximaAccion", operacion.proximaAccion);


    // ==========================================
    // REGRESAR AL DETALLE DE LA OPERACIÓN
    // ==========================================

    const botonDetalle = document.getElementById("btnDetalleOperacion");

    if (botonDetalle) {

        botonDetalle.href =
            `det_operacion.html?id=${encodeURIComponent(operacion.id)}`;

    }

});
