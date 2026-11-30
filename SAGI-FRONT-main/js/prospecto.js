
// DATOS FICTICIOS DE LOS PROSPECTOS

const prospectos = {

    PROS001: {
        nombre: "Roberto Sánchez",
        telefono: "667 111 2233",
        correo: "roberto@ejemplo.com",
        medio: "WhatsApp",
        operacion: "Compra",
        tipo: "Casa",
        ciudad: "Culiacán",
        colonia: "Tres Ríos",
        presupuestoMin: "$1,500,000 MXN",
        presupuestoMax: "$2,500,000 MXN",
        habitaciones: "3",
        banos: "2",
        observaciones: "Busca una casa en Tres Ríos."
    },

    PROS002: {
        nombre: "Laura Martínez",
        telefono: "667 222 3344",
        correo: "laura@ejemplo.com",
        medio: "Teléfono",
        operacion: "Renta",
        tipo: "Departamento",
        ciudad: "Culiacán",
        colonia: "Centro",
        presupuestoMin: "$7,000 MXN",
        presupuestoMax: "$10,000 MXN",
        habitaciones: "2",
        banos: "1",
        observaciones: "Busca un departamento para rentar."
    },

    PROS003: {
        nombre: "Gabriela Torres",
        telefono: "667 333 4455",
        correo: "gabriela@ejemplo.com",
        medio: "Instagram",
        operacion: "Compra",
        tipo: "Casa",
        ciudad: "Culiacán",
        colonia: "Las Quintas",
        presupuestoMin: "$1,000,000 MXN",
        presupuestoMax: "$1,800,000 MXN",
        habitaciones: "3",
        banos: "2",
        observaciones: "Busca una casa familiar."
    }

};


// OBTENER LA CLAVE DE LA URL

const parametros = new URLSearchParams(window.location.search);

const clave = parametros.get("id");


// BUSCAR EL PROSPECTO

const prospecto = prospectos[clave];


// MOSTRAR LA INFORMACION

if (prospecto) {

    function colocarTexto(id, valor) {
        const elemento = document.getElementById(id);

        if (elemento) {
            elemento.textContent = valor;
        }
    }

    colocarTexto("nombreProspecto", prospecto.nombre);
    colocarTexto("claveProspecto", clave);

    colocarTexto("nombreDetalle", prospecto.nombre);
    colocarTexto("telefonoDetalle", prospecto.telefono);
    colocarTexto("correoDetalle", prospecto.correo);
    colocarTexto("medioContactoDetalle", prospecto.medio);

    colocarTexto("operacionDetalle", prospecto.operacion);
    colocarTexto("tipoPropiedadDetalle", prospecto.tipo);
    colocarTexto("ciudadDetalle", prospecto.ciudad);
    colocarTexto("coloniaDetalle", prospecto.colonia);

    colocarTexto("presupuestoMinDetalle", prospecto.presupuestoMin);
    colocarTexto("presupuestoMaxDetalle", prospecto.presupuestoMax);

    colocarTexto("habitacionesDetalle", prospecto.habitaciones);
    colocarTexto("banosDetalle", prospecto.banos);

    colocarTexto("observacionesDetalle", prospecto.observaciones);

    // ==========================================
    // ENLACE AL SEGUIMIENTO
    // ==========================================

    const botonSeguimiento = document.getElementById("btnSeguimiento");

    if (botonSeguimiento) {

        botonSeguimiento.href =
            `seg_prospecto.html?id=${encodeURIComponent(prospecto.id)}`;

    }

} else {

    alert("No se encontró el prospecto solicitado.");

}
