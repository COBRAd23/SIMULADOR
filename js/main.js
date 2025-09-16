// Constantes: Se usan para valores que no cambiarán, como el título del simulador.
const TITULO_SIMULADOR = "Gestor de Tareas";

// Array: Usaremos un array para guardar las tareas.
const tareas = [];

// 1. Entrada de datos y procesamiento: `agregarTarea()`
// Esta función pide al usuario una nueva tarea y la añade al array.
function agregarTarea() {
    let nuevaTarea = prompt("Ingresa una nueva tarea:");
    if (nuevaTarea) { // Verifica que el usuario no deje el campo vacío
        tareas.push(nuevaTarea);
        console.log(`Tarea "${nuevaTarea}" agregada.`);
        alert("¡Tarea agregada con éxito!");
    } else {
        alert("No se agregó ninguna tarea.");
    }
}

// 2. Procesamiento y salida: `mostrarTareas()`
// Esta función recorre el array y muestra todas las tareas en la consola.
function mostrarTareas() {
    console.log("--- Tareas Actuales ---");
    if (tareas.length === 0) {
        console.log("No hay tareas pendientes.");
    } else {
        for (let i = 0; i < tareas.length; i++) {
            console.log(`${i + 1}. ${tareas[i]}`);
        }
    }
}

// 3. Entrada y procesamiento: `eliminarTarea()`
// Esta función pide el índice de una tarea y la elimina si existe.
function eliminarTarea() {
    mostrarTareas(); // Muestra las tareas para que el usuario sepa qué eliminar
    if (tareas.length > 0) {
        let indice = parseInt(prompt("Ingresa el número de la tarea que quieres eliminar:"));
        if (!isNaN(indice) && indice > 0 && indice <= tareas.length) {
            tareas.splice(indice - 1, 1);
            console.log(`Tarea número ${indice} eliminada.`);
            alert("Tarea eliminada con éxito.");
        } else {
            alert("Índice de tarea inválido.");
        }
    } else {
        alert("No hay tareas para eliminar.");
    }
}

let opcion;
do {
    opcion = prompt(
        `--- ${TITULO_SIMULADOR} ---\n\n` +
        `Elige una opción:\n` +
        `1. Agregar tarea\n` +
        `2. Mostrar tareas\n` +
        `3. Eliminar tarea\n` +
        `0. Salir`
    );

    switch (opcion) {
        case "1":
            agregarTarea();
            break;
        case "2":
            mostrarTareas();
            break;
        case "3":
            eliminarTarea();
            break;
        case "0":
            alert("¡Gracias por usar el simulador! ¡Hasta la próxima!");
            break;
        default:
            alert("Opción no válida. Por favor, elige un número del 0 al 3.");
            break;
    }

} while (opcion !== "0");

console.log("Simulador finalizado.");