const TOKEN = localStorage.getItem('token');
const usuario = JSON.parse(localStorage.getItem('usuario'));

if (!TOKEN) {
    window.location.href = 'login.html';
}
console.log("usuario: ".usuario  )

// 🚫 bloquear rol consulta
if (usuario.rol === 'consulta') {
    alert("No tenés permisos para crear reservas");
    window.location.href = 'index.html';
}

// 🎯 manejar estado según rol
const estadoContainer = document.getElementById('estadoContainer');

if (usuario.rol === 'usuario') {
    estadoContainer.style.display = 'none';
}

// 📌 cargar combos (simplificado)
async function cargarSelect(url, selectId) {
    const res = await fetch(url, {
        headers: { Authorization: 'Bearer ' + TOKEN }
    });
    const data = await res.json();

    const select = document.getElementById(selectId);

    data.forEach(item => {
        const option = document.createElement('option');
        option.value = item.id;
        option.textContent = item.nombre || item.nombre_completo;
        select.appendChild(option);
    });
}

// ⚡ cargar datos iniciales
cargarSelect('/api/aulas', 'aula_id');
cargarSelect('/api/tipos_reserva', 'tipo_reserva_id');
cargarSelect('/api/materias', 'materia_id');
cargarSelect('/api/profesores', 'profesor_id');

// 📤 enviar formulario
document.getElementById('formReserva').addEventListener('submit', async (e) => {
    e.preventDefault();

    const data = {
        aula_id: document.getElementById('aula_id').value,
        tipo_reserva_id: document.getElementById('tipo_reserva_id').value,
        materia_id: document.getElementById('materia_id').value || null,
        profesor_id: document.getElementById('profesor_id').value || null,
        disertante: document.getElementById('disertante').value || null,
        titulo: document.getElementById('titulo').value,
        fecha: document.getElementById('fecha').value,
        hora_inicio: document.getElementById('hora_inicio').value,
        hora_fin: document.getElementById('hora_fin').value,
        estado: usuario.rol === 'usuario'
            ? 'pendiente'
            : document.getElementById('estado').value
    };

    const res = await fetch('/api/reservas', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': 'Bearer ' + TOKEN
        },
        body: JSON.stringify(data)
    });

    const result = await res.json();

    if (res.ok) {
        document.getElementById('mensaje').innerText = "✅ Reserva creada";
    } else {
        document.getElementById('mensaje').innerText = result.error;
    }
});