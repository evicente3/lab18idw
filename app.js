import multiplicar from "./multiplicacionDivision.js";
import { sumar, restar } from "./sumaResta.js";
import { dividir } from "./multiplicacionDivision.js";

console.log("--- Ejercicio 9: Sistema Modular ---");

const resSuma = sumar(10, 5);
console.log(`10 + 5 = ${resSuma}`);
const resResta = restar(10, 5);
console.log(`10 - 5 = ${resResta}`);
const resMultiplicar = multiplicar(10, 5);
console.log(`10 * 5 = ${resMultiplicar}`); 
try {
      const resDividir1 = dividir(10, 5);
    console.log(`10 / 5 = ${resDividir1}`);
      const resDividir2 = dividir(10, 0);
    console.log(`10 / 0 = ${resDividir2}`); 
} catch (error) {
    console.error(`Error en división: "${error.message}"`);
}
