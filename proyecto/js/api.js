const API_BASE = "/api";
const TIPOS_CULTIVO = ["Alimentario", "Flor", "Hierba", "Frutal", "Otro"];

class ApiError extends Error {
    constructor(estado, mensaje, errores) {
        super(mensaje);
        this.estado = estado;
        this.errores = errores || {};
    }
}

async function api(ruta, opciones = {}) {
    const cabeceras = { "Content-Type": "application/json" };
    const token = obtenerToken();
    if (token) {
        cabeceras.Authorization = "Bearer " + token;
    }

    let respuesta;
    try {
        respuesta = await fetch(API_BASE + ruta, {
            method: opciones.metodo || "GET",
            headers: cabeceras,
            body: opciones.cuerpo === undefined ? undefined : JSON.stringify(opciones.cuerpo)
        });
    } catch (error) {
        throw new ApiError(0, "No se pudo conectar con el servidor. Revisa tu conexión.");
    }

    let datos = null;
    try {
        datos = await respuesta.json();
    } catch (error) {
        datos = null;
    }

    if (!respuesta.ok) {
        if (respuesta.status === 401 && token) {
            cerrarSesion();
            location.replace(rutaLogin());
        }
        throw new ApiError(
            respuesta.status,
            (datos && datos.mensaje) || "No se pudo completar la solicitud.",
            datos && datos.errores
        );
    }
    return datos;
}

function formatoFecha(fecha) {
    const partes = fecha.split("-");
    return partes[2] + "/" + partes[1] + "/" + partes[0];
}
