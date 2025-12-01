const htmlTagRegex = /<[^>]+>/g;

const htmlText = "<h1>Hola</h1> mundo <p>Esto es un párrafo.</p>";

console.log("--- Ejercicio 13: Quitar Etiquetas HTML ---");

// Reemplazar todas las etiquetas encontradas con una cadena vacía
const plainText = htmlText.replace(htmlTagRegex, "");

console.log(`Texto Original: "${htmlText}"`);
console.log(`Texto Limpio: "${plainText.trim()}"`);