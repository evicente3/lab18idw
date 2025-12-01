async function cargarNombresUsuarios() {
    const url = "https://jsonplaceholder.typicode.com/users";
    try {
        const response = await fetch(url);
        
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }      
        const usuarios = await response.json();
        console.log("--- Ejercicio 6: Nombres de Usuarios (Async/Await) ---");
        console.log("Lista de Nombres:");
        usuarios.forEach((usuario, index) => {
            console.log(`${index + 1}. ${usuario.name}`);
        });
    } catch (error) {
        console.error("Error al cargar los usuarios:", error);
    }
}
cargarNombresUsuarios();