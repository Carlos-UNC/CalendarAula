async function login() {
    const nombre_usuario = document.getElementById('usuario').value;
    const password = document.getElementById('password').value;
    const errorEl = document.getElementById('error');

    try {
        const res = await fetch('http://localhost:3000/api/auth/login', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ nombre_usuario, password })
        });

        const data = await res.json();

        if (!res.ok) {
            errorEl.textContent = data.error;
            return;
        }

        // 💾 guardar token
        localStorage.setItem('token', data.token);

        // 💾 guardar usuario completo (incluye rol)
        localStorage.setItem('usuario', JSON.stringify(data.usuario));

        // 🚀 ir al calendario
        window.location.href = 'index.html';

    } catch (error) {
        errorEl.textContent = 'Error de conexión';
    }
}