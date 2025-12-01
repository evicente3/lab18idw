document.getElementById('cargarBtn').addEventListener('click', cargarUsuario);
async function cargarUsuario() {
    const url = "https://jsonplaceholder.typicode.com/users/2";
    try {
        const response = await fetch(url);
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        const data = await response.json();
        document.getElementById('nombre-usuario').textContent = data.name;
        document.getElementById('email-usuario').textContent = data.email;
        document.getElementById('ciudad-usuario').textContent = data.address.city;
    } catch (error) {
        console.error("Error al cargar y mostrar el usuario:", error);
        document.getElementById('usuario-info').innerHTML = 
            `<p style="color: red;">Error: ${error.message}</p>`;
    }
}