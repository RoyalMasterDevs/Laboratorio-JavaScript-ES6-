// Laboratorio JavaScript ES6+ - Coderfy
console.log("Sandbox de Coderfy listo. Comienza con el Ejercicio 1.");

const nombre = "Marco"
const edad = 17
const ciudad = "Qro"
const profesion = "Developer"
const salario = 0
const activo = false

console.log(`Hola ${nombre}, tienes ${edad} años, vives en ${ciudad} , tu profesion es ${profesion} con un salario de ${salario} pesos mexicanos y tu estado es ${activo}`)

console.log("la variable nombre tiene un tipo de dato:  " + typeof nombre);
console.log("la variable edad tiene un tipo de dato:  " + typeof edad);
console.log("la variable ciudad tiene un tipo de dato:  " + typeof ciudad);
console.log("la variable profesion tiene un tipo de dato:  " + typeof profesion);
console.log("la variable salario tiene un tipo de dato:  " + typeof salario);
console.log("la variable activo tiene un tipo de dato:  " + typeof activo);


console.log("¿Cuál es la diferencia entre let y const?");
console.warn("let puede cambiar su valor en cualquier parte del codigo y const es un valor fijo")
console.log("¿Qué sucede si intentas reasignar una variable declarada con const?");
console.warn("arrojara error")
console.log("¿Qué devuelve typeof cuando evaluamos un número?");
console.warn("regresa number")

// if (edad < 18) {
//   console.error("el usuario debe ser mayor de edad")
// }
// else if (!activo) {
//   console.error("el usuario debe ser un usuario activo")
// }
// else if (salario <= 0) {
//   console.error("salario debe ser mayor a cero")
// }

if (edad < 18 || !activo || salario <= 0) {
  console.error("inconsistencia en los datos, revise.")
}



// function sumar(a, b) {
//     if(typeof a == "number" && typeof b == "number"){
//       return a+b
//     } else {
//       console.error("ingrese caracteres de tipo numerico")
//     }
// }

// function restar(a, b) {
//         if(typeof a == "number" && typeof b == "number"){
//       return a-b
//     } else {
//       console.error("ingrese caracteres de tipo numerico")
//     }
// }

// function multiplicar(a, b) {
//         if(typeof a == "number" && typeof b == "number"){
//       return a*b
//     } else {
//       console.error("ingrese caracteres de tipo numerico")
//     }
// }

const sumar = (a, b) => {
  if (typeof a == "number" && typeof b == "number") {
    return a + b
  } else {
    console.error("ingrese caracteres de tipo numerico")
  }
}

const restar = (a, b) => {
  if (typeof a == "number" && typeof b == "number") {
    return a - b
  } else {
    console.error("ingrese caracteres de tipo numerico")
  }
}

const multiplicar = (a, b) => {
  if (typeof a == "number" && typeof b == "number") {
    return a * b
  } else {
    console.error("ingrese caracteres de tipo numerico")
  }
}

const empleado = {
  nombre: "Carlos",

  presentar: function () {
    console.error(this.nombre)
  }
};

const empleado_flecha = {
  nombre: "Carlos",
  presentar() {
    const flecha = () => {
      console.error(this.nombre)
    }
    function normal() {
      console.log(this.nombre);
    }
    flecha()
    normal()

  }
}
console.error("no comprendi mucho el tema de this :(")
//empleado.presentar()
//empleado_flecha.presentar()

const productos = [
  { nombre: "Laptop", precio: 15000 },
  { nombre: "Mouse", precio: 350 },
  { nombre: "Teclado", precio: 800 },
  { nombre: "Monitor", precio: 4500 },
  { nombre: "Audífonos", precio: 1200 }
];

const for_each = productos.forEach((index) => {
  console.error(" for each " + JSON.stringify(index))
})

const map_productos = productos.map((index) => {
  console.error(" map " + index.nombre)
})

const filter_productos = productos.filter((index) => {
  return index.precio > 1000
})

const find_productos = productos.find((index) => {
  return index.nombre == "Monitor"
})
const reduce_productos = productos.reduce((acc, p) => acc + p.precio, 0) / productos.length
console.warn(reduce_productos)