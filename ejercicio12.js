const secureUrlRegex = /https:\/\/[^\s]+/g;

const text = "Visita Google en https://www.google.com o la documentación en http://docs.io. También https://example.net/page.";

console.log("--- Ejercicio 12: Encontrar URLs Seguras (HTTPS) ---");

const foundUrls = text.match(secureUrlRegex);
console.log("URLs seguras encontradas:");
console.log(foundUrls);