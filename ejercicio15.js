const dateRegex = /^\d{2}\/\d{2}\/\d{4}$/; 

console.log("--- Ejercicio 15: Validar Formato de Fecha (dd/mm/yyyy) ---");

console.log(`"25/12/2025": ${dateRegex.test("25/12/2025")}`);
console.log(`"1/12/2025": ${dateRegex.test("1/12/2025")}`);    
console.log(`"25-12-2025": ${dateRegex.test("25-12-2025")}`); 
console.log(`"25/12/25": ${dateRegex.test("25/12/25")}`);    