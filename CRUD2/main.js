import fs from "fs";
import PromptSync from "prompt-sync";
import {
    agregarProducto,
    verProductos,
    actualizarProducto,
    eliminarProducto
} from "./inventario.js";

const prompt = PromptSync();

let leerTexto = fs.readFileSync("inventario.json", "utf-8");
let datos = JSON.parse(leerTexto);

let opcion = "";
while (opcion !== "5") {
    console.log("---Menú---");
    console.log("1 = Agregar Producto");
    console.log("2 = Ver Productos");
    console.log("3 = Actualizar Producto");
    console.log("4 = Eliminar Producto");
    console.log("5 = Salir");
    opcion = prompt("Elija una opcion: ");

    switch (opcion) {
        case "1" :
            agregarProducto(datos);
        break;

        case "2" :
            verProductos(datos);
        break;

        case "3" :
            actualizarProducto(datos);
        break;

        case "4" :
            eliminarProducto(datos);
        break;

        case "5" :
            console.log("Cerrando programa...");
            process.exit();
        break;

        default:
            console.log("Opcion invalida");
        break;
    }
}