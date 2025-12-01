const passwordRegex = /^(?=.*[A-Z])(?=.*[a-z])(?=.*[0-9]).{8,}$/;

console.log("--- Ejercicio 11: Validar Contraseña Fuerte ---");

console.log(`"Pass1234": ${passwordRegex.test("Pass1234")}`);   
console.log(`"pass1234": ${passwordRegex.test("pass1234")}`);   
console.log(`"Passcode": ${passwordRegex.test("Passcode")}`);  
console.log(`"P1m": ${passwordRegex.test("P1m")}`);             
console.log(`"P@ssword1": ${passwordRegex.test("P@ssword1")}`);