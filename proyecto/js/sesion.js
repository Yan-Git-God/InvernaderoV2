const CLAVE_SESION = "invernadero_sesion";
const RAIZ_SITIO = new URL("../", document.currentScript.src).href;

function guardarSesion(token, usuario) {
    sessionStorage.setItem(CLAVE_SESION, JSON.stringify({ token, usuario }));
}

function leerSesion() {
    try {
        return JSON.parse(sessionStorage.getItem(CLAVE_SESION));
    } catch (error) {
        return null;
    }
}

function obtenerToken() {
    const sesion = leerSesion();
    return sesion ? sesion.token : null;
}

function usuarioActual() {
    const sesion = leerSesion();
    return sesion ? sesion.usuario : null;
}

function cerrarSesion() {
    sessionStorage.removeItem(CLAVE_SESION);
}

function rutaLogin() {
    return RAIZ_SITIO + "index.html";
}

function rutaPanel(usuario) {
    return RAIZ_SITIO + usuario.rol + "/inicio.html";
}

function exigirRol(rol) {
    const actual = usuarioActual();
    if (!actual) {
        location.replace(rutaLogin());
        return;
    }
    if (actual.rol !== rol) {
        location.replace(rutaPanel(actual));
    }
}

async function iniciarSesion(usuario, password) {
    const respuesta = await api("/auth/login", { metodo: "POST", cuerpo: { usuario, password } });
    guardarSesion(respuesta.token, respuesta.usuario);
    return respuesta.usuario;
}

async function registrarCuenta(datos) {
    const respuesta = await api("/auth/registro", { metodo: "POST", cuerpo: datos });
    guardarSesion(respuesta.token, respuesta.usuario);
    return respuesta.usuario;
}
