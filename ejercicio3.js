function cargarUsuario() {
    const url = "https://jsonplaceholder.typicode.com/users/10";
    fetch(url)
        .then(response => {
            if (!response.ok) {
                throw new Error('Error al obtener datos del usuario');
            }
            return response.json();
        })
        .then(data => {
            console.log("--- Ejercicio 3: Fetch con Promesas ---");
            console.log(`Nombre: ${data.name}`);
            console.log(`Username: ${data.username}`);
            console.log(`Email: ${data.email}`);
        })
        .catch(error => {
            console.error("Error en la carga del usuario:", error);
        });
}
cargarUsuario();