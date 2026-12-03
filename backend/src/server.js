const app = require("./app");
const { PORT } = require("./config/env");
const { conectarDb } = require("./config/db");

async function iniciar() {
    await conectarDb();
    app.listen(PORT, () => {
        console.log("servidor escuchando en el puerto " + PORT);
    });
}

iniciar().catch((error) => {
    console.error("no se pudo iniciar el servidor:", error.message);
    process.exit(1);
});
