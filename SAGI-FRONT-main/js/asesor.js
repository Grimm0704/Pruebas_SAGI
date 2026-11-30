
/* ==========================================
   1. FORMULARIO DE CAPTACIÓN DE INMUEBLES
========================================== */

const operacion = document.getElementById("operacion");
const seccionVenta = document.getElementById("seccionVenta");
const seccionRenta = document.getElementById("seccionRenta");

if (operacion && seccionVenta && seccionRenta) {

    function mostrarCondiciones() {

        seccionVenta.style.display = "none";
        seccionRenta.style.display = "none";

        if (operacion.value === "venta") {
            seccionVenta.style.display = "block";
        } else if (operacion.value === "renta") {
            seccionRenta.style.display = "block";
        }
    }

    operacion.addEventListener("change", mostrarCondiciones);
    mostrarCondiciones();
}


/* ==========================================
   2. INFORMACIÓN DE LAS PROPIEDADES
========================================== */

const propiedades = {

    CASA001: {
        nombre: "Casa residencial",
        tipo: "Casa",
        operacion: "Venta",
        precio: "$2,500,000 MXN",
        estado: "Disponible",
        ciudad: "Culiacán",
        colonia: "Las Quintas",
        habitaciones: 3,
        banos: 2,
        terreno: "150 m²",
        construccion: "120 m²",
        propietario: "Juan Pérez López",
        telefono: "667 123 4567",
        correo: "juan@ejemplo.com",
        direccion: "Av. Ejemplo #123",
        codigoPostal: "80060",

        exclusividad: "Sí",
        avaluo: "$2,450,000 MXN",

        descripcion: "Casa residencial ubicada en la colonia Las Quintas, con tres habitaciones, dos baños y amplios espacios para la convivencia familiar.",

        documentos: [
            {
                nombre: "Identificación oficial.pdf",
                estado: "Recibido",
                observacion: "Documento recibido correctamente.",
                archivo: "../../assets/documentos/CASA001/identificacion.pdf"
            },
            {
                nombre: "Escrituras.pdf",
                estado: "Pendiente",
                observacion: "Pendiente de revisión administrativa.",
                archivo: null
            },
            {
                nombre: "Comprobante de domicilio.pdf",
                estado: "Recibido",
                observacion: "Documento recibido correctamente.",
                archivo: "../../assets/documentos/CASA001/comprobante.pdf"
            }
        ],

        imagenes: [
            "../../assets/img/propiedades/Casa001/Casa001.jpg",
            "../../assets/img/propiedades/Casa001/Casa001(1).jpg",
            "../../assets/img/propiedades/Casa001/Casa001(2).jpg",
            "../../assets/img/propiedades/Casa001/Casa001(3).jpg"
        ]
    },


    DEP002: {
        nombre: "Departamento moderno",
        tipo: "Departamento",
        operacion: "Renta",
        precio: "$8,000 MXN/mes",
        estado: "Apartada",
        ciudad: "Culiacán",
        colonia: "Centro",
        habitaciones: 2,
        banos: 1,
        terreno: "85 m²",
        construccion: "85 m²",
        propietario: "María López",
        telefono: "667 987 6543",
        correo: "maria@ejemplo.com",
        direccion: "Calle Hidalgo #456",
        codigoPostal: "80000",

        exclusividad: "Sí",
        avaluo: "No disponible",

        descripcion: "Departamento moderno ubicado en la colonia Centro, ideal para personas que buscan un espacio funcional y cercano a servicios comerciales.",

        documentos: [
            {
                nombre: "Identificación oficial.pdf",
                estado: "Recibido",
                observacion: "Documento recibido correctamente.",
                archivo: "../../assets/documentos/DEP002/identificacion.pdf"
            },
            {
                nombre: "Contrato de arrendamiento.pdf",
                estado: "Pendiente",
                observacion: "Pendiente de elaboración.",
                archivo: null
            }
        ],

        imagenes: [
            "../../assets/img/propiedades/Casa002/Casa002.jpg",
            "../../assets/img/propiedades/Casa002/Casa002(1).jpg",
            "../../assets/img/propiedades/Casa002/Casa002(2).jpg"
        ]
    },


    CASA003: {
        nombre: "Casa familiar",
        tipo: "Casa",
        operacion: "Venta",
        precio: "$1,800,000 MXN",
        estado: "Pendiente de revisión",
        ciudad: "Culiacán",
        colonia: "Villa Verde",
        habitaciones: 3,
        banos: 2,
        terreno: "140 m²",
        construccion: "110 m²",
        propietario: "Carlos Ramírez",
        telefono: "667 555 1234",
        correo: "carlos@ejemplo.com",
        direccion: "Blvd. Las Torres #789",
        codigoPostal: "80100",

        exclusividad: "No",
        avaluo: "$1,750,000 MXN",

        descripcion: "Casa familiar ubicada en Villa Verde, con tres habitaciones, dos baños y espacios adecuados para una familia.",

        documentos: [
            {
                nombre: "Identificación oficial.pdf",
                estado: "Recibido",
                observacion: "Documento recibido correctamente.",
                archivo: "../../assets/documentos/CASA003/identificacion.pdf"
            },
            {
                nombre: "Escrituras.pdf",
                estado: "Pendiente",
                observacion: "Pendiente de revisión administrativa.",
                archivo: null
            },
            {
                nombre: "Comprobante de domicilio.pdf",
                estado: "Pendiente",
                observacion: "Documento todavía no recibido.",
                archivo: null
            },
            {
                nombre: "Avalúo.pdf",
                estado: "Recibido",
                observacion: "Documento recibido correctamente.",
                archivo: "../../assets/documentos/CASA003/avaluo.pdf"
            }
        ],

        imagenes: [
            "../../assets/img/propiedades/Casa003/Casa003.jpg",
            "../../assets/img/propiedades/Casa003/Casa003(1).jpg",
            "../../assets/img/propiedades/Casa003/Casa003(2).jpg",
            "../../assets/img/propiedades/Casa003/Casa003(3).jpg",
            "../../assets/img/propiedades/Casa003/Casa003(4).jpg"
        ]
    }

};


/* ==========================================
   3. CONSULTAR LA PROPIEDAD SELECCIONADA
========================================== */

const parametros = new URLSearchParams(window.location.search);
const clave = parametros.get("id");
const claveNormalizada = clave ? clave.toUpperCase() : "";

const propiedad = propiedades[claveNormalizada];


/* ==========================================
   4. FUNCIONES AUXILIARES
========================================== */

// Coloca información solamente si el elemento existe.
function colocarTexto(id, valor) {

    const elemento = document.getElementById(id);

    if (elemento) {
        elemento.textContent = valor ?? "-";
    }
}


/* ==========================================
   5. GALERÍA DE FOTOGRAFÍAS
========================================== */

let indiceFotoActual = 0;
let galeriaActual = [];

const fotoPrincipal = document.getElementById("fotoPrincipal");
const contadorFotos = document.getElementById("contadorFotos");

const botonAnterior = document.querySelector(".flecha-galeria.anterior");
const botonSiguiente = document.querySelector(".flecha-galeria.siguiente");


function actualizarGaleria() {

    if (!fotoPrincipal || galeriaActual.length === 0) {
        return;
    }

    fotoPrincipal.src = galeriaActual[indiceFotoActual];

    if (contadorFotos) {
        contadorFotos.textContent =
            `${indiceFotoActual + 1} / ${galeriaActual.length}`;
    }
}


// Función utilizada por los botones de la galería.
window.cambiarFoto = function(direccion) {

    if (galeriaActual.length <= 1) {
        return;
    }

    indiceFotoActual += direccion;

    if (indiceFotoActual >= galeriaActual.length) {
        indiceFotoActual = 0;
    }

    if (indiceFotoActual < 0) {
        indiceFotoActual = galeriaActual.length - 1;
    }

    actualizarGaleria();
};


function cargarGaleria(propiedad) {

    galeriaActual = propiedad.imagenes || [];
    indiceFotoActual = 0;

    actualizarGaleria();

    // Ocultar flechas cuando solo hay una fotografía.
    const mostrarFlechas = galeriaActual.length > 1;

    if (botonAnterior) {
        botonAnterior.style.display = mostrarFlechas ? "block" : "none";
    }

    if (botonSiguiente) {
        botonSiguiente.style.display = mostrarFlechas ? "block" : "none";
    }
}


/* ==========================================
   6. MOSTRAR DOCUMENTACIÓN
========================================== */

function mostrarDocumentos(documentos) {

    const documentosLista = document.getElementById("documentosLista");

    if (!documentosLista) {
        return;
    }

    // Limpiar el contenido anterior.
    documentosLista.innerHTML = "";

    documentos.forEach(function(documento) {

        // Contenedor principal.
        const documentoItem = document.createElement("div");
        documentoItem.classList.add("documento-item");

        // Información del documento.
        const informacion = document.createElement("div");
        informacion.classList.add("documento-informacion");

        const nombre = document.createElement("strong");
        nombre.textContent = documento.nombre;

        const observacion = document.createElement("p");
        observacion.textContent = documento.observacion;

        informacion.appendChild(nombre);
        informacion.appendChild(observacion);

        // Estado del documento.
        const estado = document.createElement("span");
        estado.classList.add("estado-documento");
        estado.textContent = documento.estado;

        if (documento.estado === "Recibido") {
            estado.classList.add("recibido");
        } else {
            estado.classList.add("pendiente");
        }

        // Encabezado: información y estado.
        const encabezado = document.createElement("div");
        encabezado.classList.add("documento-encabezado");

        encabezado.appendChild(informacion);
        encabezado.appendChild(estado);

        // Contenedor de botones.
        const acciones = document.createElement("div");
        acciones.classList.add("acciones-documento");

        if (documento.archivo) {

            // Botón para visualizar el PDF.
            const botonVer = document.createElement("a");

            botonVer.href = documento.archivo;
            botonVer.target = "_blank";
            botonVer.rel = "noopener noreferrer";
            botonVer.classList.add("btn-ver-documento");
            botonVer.textContent = "Ver documento";

            // Botón para descargar el PDF.
            const botonDescargar = document.createElement("a");

            botonDescargar.href = documento.archivo;
            botonDescargar.download = documento.nombre;
            botonDescargar.classList.add("btn-descargar-documento");
            botonDescargar.textContent = "Descargar";

            acciones.appendChild(botonVer);
            acciones.appendChild(botonDescargar);

        } else {

            // Aviso cuando no existe un archivo.
            const sinArchivo = document.createElement("span");

            sinArchivo.classList.add("documento-sin-archivo");
            sinArchivo.textContent = "Sin archivo disponible";

            acciones.appendChild(sinArchivo);
        }

        // Agregar elementos al documento.
        documentoItem.appendChild(encabezado);
        documentoItem.appendChild(acciones);

        documentosLista.appendChild(documentoItem);

    });
}


/* ==========================================
   7. MOSTRAR INFORMACIÓN DEL INMUEBLE
========================================== */

const nombreDetalle = document.getElementById("nombreDetalle");

if (nombreDetalle) {

    if (propiedad) {

        // INFORMACIÓN PRINCIPAL

        colocarTexto("nombreDetalle", propiedad.nombre);
        colocarTexto("claveDetalle", claveNormalizada);
        colocarTexto("operacionDetalle", propiedad.operacion);
        colocarTexto("precioDetalle", propiedad.precio);
        colocarTexto("precioComercialDetalle", propiedad.precio);
        colocarTexto("estadoDetalle", propiedad.estado);


        // INFORMACIÓN GENERAL

        colocarTexto("nombreGeneralDetalle", propiedad.nombre);
        colocarTexto("tipoDetalle", propiedad.tipo);
        colocarTexto("operacionGeneralDetalle", propiedad.operacion);
        colocarTexto("estadoGeneralDetalle", propiedad.estado);


        // UBICACIÓN

        colocarTexto("ciudadDetalle", propiedad.ciudad);
        colocarTexto("ciudadUbicacionDetalle", propiedad.ciudad);
        colocarTexto("coloniaDetalle", propiedad.colonia);
        colocarTexto("direccionDetalle", propiedad.direccion);
        colocarTexto("codigoPostalDetalle", propiedad.codigoPostal);


        // CARACTERÍSTICAS

        colocarTexto("habitacionesDetalle", propiedad.habitaciones);
        colocarTexto("banosDetalle", propiedad.banos);
        colocarTexto("terrenoDetalle", propiedad.terreno);
        colocarTexto("construccionDetalle", propiedad.construccion);


        // RESUMEN DE CARACTERÍSTICAS

        colocarTexto(
            "habitacionesResumen",
            propiedad.habitaciones + " habitaciones"
        );

        colocarTexto(
            "banosResumen",
            propiedad.banos + " baños"
        );

        colocarTexto(
            "terrenoResumen",
            propiedad.terreno + " de terreno"
        );

        colocarTexto(
            "construccionResumen",
            propiedad.construccion + " de construcción"
        );


        // INFORMACIÓN DEL PROPIETARIO

        colocarTexto("propietarioDetalle", propiedad.propietario);
        colocarTexto("telefonoDetalle", propiedad.telefono);
        colocarTexto("correoDetalle", propiedad.correo);


        // CONDICIONES COMERCIALES

        colocarTexto("exclusividadDetalle", propiedad.exclusividad);
        colocarTexto("avaluoDetalle", propiedad.avaluo);


        // DESCRIPCIÓN

        colocarTexto("descripcionDetalle", propiedad.descripcion);


        // DOCUMENTACIÓN

        mostrarDocumentos(propiedad.documentos);


        // GALERÍA

        cargarGaleria(propiedad);


    } else {

        nombreDetalle.textContent = "Inmueble no encontrado";

        colocarTexto("claveDetalle", claveNormalizada || "No disponible");

        const documentosLista = document.getElementById("documentosLista");

        if (documentosLista) {
            documentosLista.textContent = "No hay documentos disponibles.";
        }

    }

}
