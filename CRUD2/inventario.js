import fs from "fs";
import PromptSync from "prompt-sync";

const prompt = PromptSync();

export function agregarProducto(datos) {
    let nombre = prompt("Ingrese el nombre del producto: ");

    let precio = parseFloat(prompt("Ingrese el precio: "));
    while (isNaN(precio) || precio <= 0) {
        console.log("Error: precio invalido");
        precio = parseFloat(prompt("Ingrese el precio: "));
    }

    let stock = parseInt(prompt("Ingrese el stock: "));
    while (isNaN(stock) || stock <= 0) {
        console.log("Error: stock invalido");
        stock = parseInt(prompt("Ingrese el stock: "));
    }

    let nuevoProducto = {nombre, precio, stock};
    datos.productos.push(nuevoProducto)

    guardarInventario(datos);

    console.log("Producto añadido correctamente!");
}

export function verProductos(datos) {
    if (datos.productos.length === 0) {
        console.log("Inventario vacio  ¡Agregue un producto!");
        return;
    }

    console.log("--Lista de los productos--");

    for (let i = 0; i < datos.productos.length; i++) {
        console.log((i+1)+"- Producto:", datos.productos[i].nombre);
        console.log("   Precio:", datos.productos[i].precio);
        console.log("   Stock:", datos.productos[i].stock);
        console.log("");
    }
}

export function actualizarProducto(datos) {
    let preguntarProducto = prompt("Que producto desea actualizar: ");
    
    let encontrado = 0;
    let opcion = "";
    let suma = 0;
    let resta = 0;

    for (let i = 0; i < datos.productos.length; i++) {
        if (preguntarProducto == datos.productos[i].nombre) {
            encontrado++;

            console.log("1 = sumar | 2 = restar | 3 = no editar");
            opcion = prompt("Que desea editar al precio: ");

            if (opcion == "1") {
                suma = parseInt(prompt("Cuanto desea sumar: "));
                datos.productos[i].precio += suma;
            } else if (opcion == "2") {
                resta = parseInt(prompt("Cuanto desea reatar: "));
                datos.productos[i].precio -= resta;
            }

            console.log("1 = sumar | 2 = restar | 3 = no editar");
            opcion = prompt("Que desea editar al stock: ");

             if (opcion == "1") {
                suma = parseInt(prompt("Cuanto desea sumar: "));
                datos.productos[i].stock += suma;
            } else if (opcion == "2") {
                resta = parseInt(prompt("Cuanto desea reatar: "));
                datos.productos[i].stock -= resta;
            }
            break;     
        }
    }

    if (encontrado == 0) {
        console.log("Producto no encontrado");
        return;
    }

    guardarInventario(datos);
}

export function eliminarProducto(datos) {
    let encontrado = 0;

    let preguntarProducto = prompt("Que producto desea eliminar: ");

    for (let i = 0; i < datos.productos.length; i++) {
        if (preguntarProducto == datos.productos[i].nombre) {
            encontrado++;

            datos.productos.splice(i, 1);
            break;
        }
    }
    
    if (encontrado == 0) {
        console.log("Producto no encontrado");
        return;
    }

    console.log("Producto eliminado exitosamente");

    guardarInventario(datos);
}

function guardarInventario(datos) {
    let convertirTexto = JSON.stringify(datos, null, 2);
    fs.writeFileSync("inventario.json", convertirTexto);
}