
// ==========================================
// SAGI - DETALLE DE OPERACIONES
// ==========================================

document.addEventListener("DOMContentLoaded", function () {

    // ==========================================
    // DATOS DE DEMOSTRACIÓN
    // ==========================================

    const operaciones = {

        OPE001: {
            id: "OPE001",
            cliente: "Roberto Sánchez",
            tipoCliente: "Prospecto",
            idCliente: "PROS001",

            propiedad: "CASA001",
            tipoInmueble: "Casa residencial",
            ubicacion: "Culiacán, Sinaloa",
            precioPublicado: "$2,500,000 MXN",

            tipo: "Venta",
            precioAcordado: "$2,450,000 MXN",
            fechaInicio: "20/11/2026",
            asesor: "Asesor CasaFast",

            estado: "En proceso",
            estadoDocumentacion: "En revisión",
            documentosPendientes: "2 documentos",

            observacionesDocumentacion:
                "Se encuentra pendiente la revisión de documentación necesaria para continuar con la operación.",

            observaciones:
                "Operación de compraventa en proceso de revisión y formalización."
        },

        OPE002: {
            id: "OPE002",
            cliente: "Laura Martínez",
            tipoCliente: "Prospecto",
            idCliente: "PROS002",

            propiedad: "DEP002",
            tipoInmueble: "Departamento",
            ubicacion: "Culiacán, Sinaloa",
            precioPublicado: "$10,000 MXN / mes",

            tipo: "Renta",
            precioAcordado: "$9,500 MXN / mes",
            fechaInicio: "21/11/2026",
            asesor: "Asesor CasaFast",

            estado: "En proceso",
            estadoDocumentacion: "En revisión",
            documentosPendientes: "1 documento",

            observacionesDocumentacion:
                "Se encuentra pendiente la revisión de un documento para continuar con el contrato de arrendamiento.",

            observaciones:
                "Operación de renta en proceso de negociación y formalización del contrato."
        },

        OPE003: {
            id: "OPE003",
            cliente: "Gabriela Torres",
            tipoCliente: "Prospecto",
            idCliente: "PROS003",

            propiedad: "CASA003",
            tipoInmueble: "Casa familiar",
            ubicacion: "Culiacán, Sinaloa",
            precioPublicado: "$1,800,000 MXN",

            tipo: "Venta",
            precioAcordado: "$1,750,000 MXN",
            fechaInicio: "22/11/2026",
            asesor: "Asesor CasaFast",

            estado: "Pendiente de documentación",
            estadoDocumentacion: "Documentación incompleta",
            documentosPendientes: "3 documentos",

            observacionesDocumentacion:
                "Es necesario recibir y revisar los documentos pendientes antes de continuar con el proceso de compraventa.",

            observaciones:
                "El cliente está interesado en adquirir la propiedad. La operación está pendiente de completar la documentación."
        },

        OPE004: {
            id: "OPE004",
            cliente: "Andrés Ramírez",
            tipoCliente: "Prospecto",
            idCliente: "PROS004",

            propiedad: "CASA003",
            tipoInmueble: "Casa familiar",
            ubicacion: "Culiacán, Sinaloa",
            precioPublicado: "$8,000 MXN / mes",

            tipo: "Renta",
            precioAcordado: "$8,000 MXN / mes",
            fechaInicio: "15/11/2026",
            asesor: "Asesor CasaFast",

            estado: "Concluida",
            estadoDocumentacion: "Documentación completa",
            documentosPendientes: "0 documentos",

            observacionesDocumentacion:
                "La documentación correspondiente a la operación se encuentra completa.",

            observaciones:
                "La operación de renta fue concluida satisfactoriamente."
        },

        OPE005: {
            id: "OPE005",
            cliente: "María López",
            tipoCliente: "Propietario",
            idCliente: "PROP002",

            propiedad: "DEP002",
            tipoInmueble: "Departamento",
            ubicacion: "Culiacán, Sinaloa",
            precioPublicado: "$1,200,000 MXN",

            tipo: "Venta",
            precioAcordado: "$1,200,000 MXN",
            fechaInicio: "23/11/2026",
            asesor: "Asesor CasaFast",

            estado: "Cancelada",
            estadoDocumentacion: "Proceso detenido",
            documentosPendientes: "No aplica",

            observacionesDocumentacion:
                "La operación fue cancelada, por lo que no se continuará con la integración documental.",

            observaciones:
                "La operación fue cancelada y no continuará su proceso comercial."
        }

    };


    // ==========================================
    // OBTENER IDENTIFICADOR DE LA URL
    // ==========================================

    const parametros = new URLSearchParams(window.location.search);

    const idOperacion = parametros.get("id");

    const operacion = operaciones[idOperacion];


    // ==========================================
    // VERIFICAR QUE EXISTA LA OPERACIÓN
    // ==========================================

    if (!operacion) {

        alert("No se encontró la operación solicitada.");

        window.location.href = "operaciones.html";

        return;
    }


    // ==========================================
    // FUNCIÓN PARA COLOCAR INFORMACIÓN
    // ==========================================

    function colocarTexto(id, valor) {

        const elemento = document.getElementById(id);

        if (elemento) {

            elemento.textContent =
                valor || "No especificado";

        }

    }


    // ==========================================
    // RESUMEN DE LA OPERACIÓN
    // ==========================================

    colocarTexto("avatarOperacion", operacion.tipo.charAt(0));

    colocarTexto("claveOperacion", operacion.id);

    colocarTexto("tipoOperacion", operacion.tipo);

    colocarTexto("estadoOperacion", operacion.estado);


    // Cambiar el color del estado

    const estadoElemento = document.getElementById("estadoOperacion");

    estadoElemento.classList.remove(
        "pendiente",
        "disponible",
        "cancelado"
    );

    if (operacion.estado === "En proceso" ||
        operacion.estado === "Pendiente de documentación") {

        estadoElemento.classList.add("pendiente");

    } else if (operacion.estado === "Concluida") {

        estadoElemento.classList.add("disponible");

    } else {

        estadoElemento.classList.add("cancelado");

    }


    // ==========================================
    // INFORMACIÓN DEL CLIENTE
    // ==========================================

    colocarTexto("nombreCliente", operacion.cliente);

    colocarTexto("tipoCliente", operacion.tipoCliente);

    colocarTexto("idCliente", operacion.idCliente);


    // ==========================================
    // INFORMACIÓN DEL INMUEBLE
    // ==========================================

    colocarTexto("clavePropiedad", operacion.propiedad);

    colocarTexto("tipoInmueble", operacion.tipoInmueble);

    colocarTexto("ubicacionPropiedad", operacion.ubicacion);

    colocarTexto("precioPublicado", operacion.precioPublicado);


    // ==========================================
    // INFORMACIÓN COMERCIAL
    // ==========================================

    colocarTexto("tipoOperacionDetalle", operacion.tipo);

    colocarTexto("precioAcordado", operacion.precioAcordado);

    colocarTexto("fechaInicio", operacion.fechaInicio);

    colocarTexto("asesorResponsable", operacion.asesor);


    // ==========================================
    // SITUACIÓN DOCUMENTAL
    // ==========================================

    colocarTexto(
        "estadoDocumentacion",
        operacion.estadoDocumentacion
    );

    colocarTexto(
        "documentosPendientes",
        operacion.documentosPendientes
    );

    colocarTexto(
        "observacionesDocumentacion",
        operacion.observacionesDocumentacion
    );


    // ==========================================
    // OBSERVACIONES GENERALES
    // ==========================================

    colocarTexto(
        "observacionesOperacion",
        operacion.observaciones
    );


    // ==========================================
    // ENLACE AL SEGUIMIENTO
    // ==========================================

    const botonSeguimiento = document.getElementById(
        "btnSeguimientoOperacion"
    );

    if (botonSeguimiento) {

        botonSeguimiento.href =
            `seg_operacion.html?id=${encodeURIComponent(operacion.id)}`;

    } else {

        console.error("No se encontró el botón de seguimiento.");

    }

});
