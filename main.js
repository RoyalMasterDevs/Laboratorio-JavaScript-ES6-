// // Laboratorio JavaScript ES6+ - Coderfy
// console.log("Sandbox de Coderfy listo. Comienza con el Ejercicio 1.");
// // Instrucciones
// // En main.js, crea variables para almacenar:

// let nombre = "Dago"
// let edad = 45
// let ciudad = "Durango"
// let profesion = "I.S.C con M.T.I"
// let salario = "Variable $$"
// let activo = true

// console.log(`Hola ${nombre}\n tengo ${edad} años\n mi profesion es ${profesion}`)

// console.log(`La variable nombre es de tipo: ` + typeof (nombre))
// console.log(`La variable edad es de tipo: ` + typeof (edad))
// console.log(`La variable ciudad es de tipo: ` + typeof (ciudad))
// console.log(`La variable profesion es de tipo: ` + typeof (profesion))
// console.log(`La variable salario es de tipo: ` + typeof (salario))
// console.log(`La variable activo es de tipo: ` + typeof (activo))


// // Situación
// // Imagina que tenemos un sistema que determina si un empleado puede acceder a una capacitación.

// // Reglas
// // Debe tener al menos 18 años.
// // Debe estar activo.
// // Debe tener un salario mayor a cero.

// edad = 18
// activo = true
// salario = 10000

// if ((edad >= 18) && (activo) && (salario > 0)) {
//   console.log("El empleado debe de terner capacitacion ok ")
// }


// //funciones 

// // function sumar(a, b) {
// //     return a+b
// // }

// // function restar(a, b) {
// //     return a-b
// // }

// // function multiplicar(a, b) {
// //     return a*b
// // }

// //funciones de flecha

// const sumar = (a, b) => {
//   return a + b
// };

// const restar = (a, b) => {
//   return a - b
// };

// const multiplicar = (a, b) => {
//   return a * b
// };

// // Parte C. Investigar el comportamiento de this
// // Crea este objeto:

// const empleado = {
//   nombre: "Carlos",

//   presentar: function () {
//     console.log(this.nombre)
//   }
// };

// const productos = [
//     { nombre: "Laptop", precio: 15000 },
//     { nombre: "Mouse", precio: 350 },
//     { nombre: "Teclado", precio: 800 },
//     { nombre: "Monitor", precio: 4500 },
//     { nombre: "Audífonos", precio: 1200 }
// ];

// // Instrucciones
// // Utiliza forEach() para imprimir todos los productos.
// // Utiliza map() para obtener un nuevo arreglo solamente con los nombres.
// // Utiliza filter() para obtener los productos con precio mayor a $1,000.
// // Utiliza find() para encontrar el objeto correspondiente al "Monitor".
// // Utiliza reduce() para calcular el valor total del inventario.

// // 1. forEach(): Imprimir todos los productos
// console.log("1. LISTA DE PRODUCTOS");

// productos.forEach(producto => {
//     console.log(`${producto.nombre}: $${producto.precio}`);
// });

// // 2. map(): Obtener solamente los nombres
// const nombres = productos.map(producto => producto.nombre);

// console.log("\n2. NOMBRES DE LOS PRODUCTOS");
// console.log(nombres);

// // 3. filter(): Productos con precio mayor a $1,000
// const productosCaros = productos.filter(producto => producto.precio > 1000);

// console.log("\n3. PRODUCTOS MAYORES A $1,000");
// console.log(productosCaros);

// // 4. find(): Encontrar el producto Monitor
// const monitor = productos.find(producto => producto.nombre === "Monitor");

// console.log("\n4. PRODUCTO ENCONTRADO");
// console.log(monitor);

// // 5. reduce(): Calcular el valor total del inventario
// const totalInventario = productos.reduce((total, producto) => {
//     return total + producto.precio;
// }, 0);

// console.log("\n5. VALOR TOTAL DEL INVENTARIO");
// console.log(`$${totalInventario.toLocaleString("es-MX")}`);



// // 1. Seleccionar el input utilizando querySelector()
// const taskInput = document.querySelector("#task-input");

// // 2. Seleccionar el formulario utilizando getElementById()
// const taskForm = document.getElementById("task-form");

// // 3. Seleccionar la lista utilizando querySelector()
// const taskList = document.querySelector("#task-list");

// // 4. Imprimir los elementos en consola
// console.log("Input:", taskInput);
// console.log("Formulario:", taskForm);
// console.log("Lista:", taskList);


// // 1. Seleccionar los elementos del HTML
// const taskInput = document.querySelector("#task-input");
// const taskForm = document.getElementById("task-form");
// const taskList = document.querySelector("#task-list");

// // 2. Escuchar el evento submit del formulario
// taskForm.addEventListener("submit", (event) => {

//   // Evitar que el formulario recargue la página
//   event.preventDefault();

//   // 3. Capturar el texto escrito por el usuario
//   const tarea = taskInput.value.trim();

//   // 4. Validar que no esté vacío
//   if (tarea === "") {
//     alert("Por favor, escribe una tarea.");
//     return;
//   }

//   // 5. Crear un nuevo elemento <li>
//   const li = document.createElement("li");

//   // 6. Asignar el texto al elemento
//   li.textContent = tarea;

//   // 7. Agregar el <li> a la lista
//   taskList.appendChild(li);

//   // 8. Limpiar el input
//   taskInput.value = "";

//   // 9. Colocar nuevamente el cursor en el input
//   taskInput.focus();

// });

// ======================================
// EJERCICIO 7. TRABAJAR CON LOCALSTORAGE
// ======================================

// 1. Seleccionar elementos del HTML
const taskInput = document.querySelector("#task-input");
const taskForm = document.getElementById("task-form");
const taskList = document.querySelector("#task-list");

// 2. Recuperar las tareas almacenadas
const datos = localStorage.getItem("tareas");

// 3. Convertir los datos JSON en un array
let tareas = datos ? JSON.parse(datos) : [];
tareas = tareas.map((tarea, index) =>
  typeof tarea === "string"
    ? { id: Date.now() + index, nombre: tarea, completada: false }
    : tarea
);

// 4. Función para guardar las tareas
function guardarTareas() {
  localStorage.setItem("tareas", JSON.stringify(tareas));
}

// 5. Función para mostrar las tareas en el DOM
function renderizarTareas() {

  // Limpiar la lista antes de volver a mostrarla
  taskList.innerHTML = "";

  tareas.forEach((tarea, index) => {

    // Crear elemento li
    const li = document.createElement("li");
    li.classList.toggle("completed", tarea.completada);

    const textoTarea = document.createElement("span");
    textoTarea.textContent = tarea.nombre;

    const acciones = document.createElement("div");
    acciones.className = "task-actions";

    // Crear botón para alternar el estado de la tarea
    const botonCompletar = document.createElement("button");
    botonCompletar.type = "button";
    botonCompletar.className = "btn-ghost";
    botonCompletar.textContent = tarea.completada ? "Marcar pendiente" : "Completar";
    botonCompletar.addEventListener("click", () => {
      tarea.completada = !tarea.completada;
      guardarTareas();
      renderizarTareas();
    });

    // Crear botón para eliminar
    const botonEliminar = document.createElement("button");
    botonEliminar.type = "button";
    botonEliminar.className = "btn-ghost";
    botonEliminar.textContent = "Eliminar";

    // Evento para eliminar la tarea
    botonEliminar.addEventListener("click", () => {

      tareas.splice(index, 1);

      guardarTareas();
      renderizarTareas();

    });

    acciones.appendChild(botonCompletar);
    acciones.appendChild(botonEliminar);
    li.appendChild(textoTarea);
    li.appendChild(acciones);

    // Agregar li a la lista
    taskList.appendChild(li);
  });
}

// 6. Escuchar el evento submit del formulario
taskForm.addEventListener("submit", (event) => {

  event.preventDefault();

  // Capturar el texto
  const tarea = taskInput.value.trim();

  if (tarea === "") {
    alert("Escribe una tarea.");
    return;
  }

  // Agregar tarea al array
  tareas.push({ id: Date.now(), nombre: tarea, completada: false });

  // Guardar en LocalStorage
  guardarTareas();

  // Actualizar el DOM
  renderizarTareas();

  // Limpiar input
  taskInput.value = "";
  taskInput.focus();
});

// 7. Mostrar las tareas al iniciar la aplicación
renderizarTareas();
