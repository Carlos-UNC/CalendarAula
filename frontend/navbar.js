async function cargarNavbar() {
    const res = await fetch('navbar.html');
    const html = await res.text();
    document.getElementById('navbar').innerHTML = html;

    const usuario = JSON.parse(localStorage.getItem('usuario'));

    if (usuario) {
        document.getElementById('usuarioNombre').textContent =
            usuario.nombre + " (" + usuario.rol + ")";
    }
}

function logout() {
    localStorage.removeItem('token');
    localStorage.removeItem('usuario');
    window.location.href = 'login.html';
}

cargarNavbar();