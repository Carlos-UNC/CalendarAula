const TOKEN = localStorage.getItem('token');

if (!TOKEN) {
    window.location.href = 'login.html';
}

const tablaContainer = document.getElementById('tablaContainer');
const fechaInput = document.getElementById('fecha');

// hoy por defecto
fechaInput.value = new Date().toISOString().split('T')[0];

fechaInput.addEventListener('change', cargarTabla);

// 🚀 iniciar
cargarTabla();

async function cargarTabla() {
    const fecha = fechaInput.value;

    const [aulasRes, reservasRes] = await Promise.all([
        fetch('/api/aulas', {
            headers: { Authorization: 'Bearer ' + TOKEN }
        }),
        fetch(`/api/reservas?fecha=${fecha}`, {
            headers: { Authorization: 'Bearer ' + TOKEN }
        })
    ]);

    const aulas = await aulasRes.json();
    const reservas = await reservasRes.json();

    construirTabla(aulas, reservas);
}
function construirTabla(aulas, reservas) {

    let html = '<table>';

    // 🧱 HEADER
    html += '<tr><th>Hora</th>';

    aulas.forEach(a => {
        html += `<th>${a.nombre}</th>`;
    });

    html += '</tr>';

    // 🕒 HORAS
    for (let h = 8; h <= 22; h++) {

        let horaStr = h.toString().padStart(2, '0') + ':00';

        html += `<tr>`;
        html += `<td class="hora">${horaStr}</td>`;

        aulas.forEach(aula => {

            const reserva = reservas.find(r =>
                r.aula_id === aula.id &&
                horaDentro(horaStr, r.hora_inicio, r.hora_fin)
            );

            if (reserva) {
                const claseColor = obtenerClaseColor(reserva.orientacion);
                html += `
                    <td class="reserva ${claseColor}">
                        ${reserva.titulo}<br>
                        ${reserva.materia_nombre || ''}
                    </td>
                `;
            } else {
                html += `<td></td>`;
            }

        });

        html += `</tr>`;
    }

    html += '</table>';

    tablaContainer.innerHTML = html;
}
function horaDentro(hora, inicio, fin) {
    return hora >= inicio && hora < fin;
}

function obtenerClaseColor(orientacion) {
    if (!orientacion) return 'otros';

    orientacion = orientacion.toLowerCase();

    if (orientacion.includes('licenciatura')) return 'licenciatura';
    if (orientacion.includes('posgrado')) return 'posgrado';
    if (orientacion.includes('profesorado')) return 'profesorado';
    if (orientacion.includes('comunicacion')) return 'comunicacion';

    return 'otros';
}
