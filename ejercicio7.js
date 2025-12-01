document.getElementById('cargarBtn').addEventListener('click', cargarUsuario);

function cargarUsuario() {
    const url = "https://jsonplaceholder.typicode.com/users/2";
    
    fetch(url)
        .then(response => {
            if (!response.ok) {
                throw new Error('Error al obtener datos del usuario');
            }
            return response.json();
        })
        .then(data => {
            document.getElementById('nombre-usuario').textContent = data.name;
            document.getElementById('email-usuario').textContent = data.email;
            document.getElementById('ciudad-usuario').textContent = data.address.city;
        })
        .catch(error => {
            console.error("Error al cargar y mostrar el usuario:", error);
            document.getElementById('usuario-info').innerHTML = 
                `<p style="color: red;">Error: ${error.message}</p>`;
        });
}