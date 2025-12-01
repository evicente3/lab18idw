function cargarNombresUsuarios() {
    const url = "https://jsonplaceholder.typicode.com/users";
    
    fetch(url)
        .then(response => {
            if (!response.ok) {
                throw new Error('Error al obtener la lista de usuarios');
            }
        })
        .then(usuarios => {
            console.log("--- Ejercicio 5: Nombres de Usuarios (Promesas) ---");
            console.log("Lista de Nombres:");
            usuarios.forEach((usuario, index) => {
                console.log(`${index + 1}. ${usuario.name}`);
            });
        })
        .catch(error => {
            console.error("Error al cargar los usuarios:", error);
        });
}

cargarNombresUsuarios();