const sentenceSplitRegex = /([.?!])\s*/g;

const text = "Hola. Cómo estás? Bien! Todo bien por aquí.";

console.log("--- Ejercicio 14: Dividir un Texto en Oraciones ---");
const withSeparator = text.replace(sentenceSplitRegex, "$1|"); 

const sentences = withSeparator.split('|')
    .map(s => s.trim()) 
    .filter(s => s.length > 0); 
console.log(`Texto Original: "${text}"`);
console.log("Oraciones Encontradas:");
console.log(sentences);