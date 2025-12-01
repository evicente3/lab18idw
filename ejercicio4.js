async function cargarUsuario() {
    const url = "https://jsonplaceholder.typicode.com/users/10";
    try {
        const response = await fetch(url);
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        const data = await response.json();
        console.log("--- Ejercicio 4: Fetch con Async/Await ---");
        console.log(`Nombre: ${data.name}`);
        console.log(`Username: ${data.username}`);
        console.log(`Email: ${data.email}`);
    } catch (error) {
        console.error("Error en la carga del usuario:", error);
    }
}

cargarUsuario();