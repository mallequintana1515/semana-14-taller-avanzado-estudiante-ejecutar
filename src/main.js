const form = document.querySelector('#registrationForm');
const formMessage = document.querySelector('#formMessage');
const evaluateButton = document.querySelector('#btnEvaluar');
const chartElement = document.querySelector('#participationChart');

new Chart(chartElement, {
  type: 'bar',
  data: {
    labels: ['Agricultura', 'Tecnologia', 'Emprendimiento'],
    datasets: [
      {
        label: 'Participantes estimados',
        data: [28, 34, 22],
        borderWidth: 1
      }
    ]
  },
  options: {
    responsive: true,
    plugins: {
      legend: {
        display: true
      }
    },
    scales: {
      y: {
        beginAtZero: true,
        ticks: {
          precision: 0
        }
      }
    }
  }
});

// Se corrige el evento del boton para que muestre un diagnostico rapido valido.
evaluateButton.addEventListener('click', () => {
  mostrarDiagnosticoRapido();
});

form.addEventListener('submit', (event) => {
  event.preventDefault();

  const data = Object.fromEntries(new FormData(form));
  const name = data.studentName?.trim();
  const email = data.studentEmail?.trim();
  const workshop = data.workshop;
  const phone = data.phone?.trim();
  const accepted = document.querySelector('#acceptTerms').checked;

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const phonePattern = /^[0-9\s-+]+$/;
  const phoneDigits = phone.replace(/\D/g, '');

  if (!name || !email || !workshop || !phone) {
    showMessage('Debes completar todos los campos obligatorios.', 'error');
    return;
  }

  if (!emailPattern.test(email)) {
    showMessage('Ingresa un correo electrónico válido.', 'error');
    return;
  }

  if (!phonePattern.test(phone) || phoneDigits.length !== 10) {
    showMessage('El teléfono debe contener exactamente 10 dígitos.', 'error');
    return;
  }

  if (!accepted) {
    showMessage('Debes aceptar el uso de datos para continuar con la inscripción.', 'error');
    return;
  }

  showMessage(`Registro recibido para ${name}. Taller seleccionado: ${workshop}.`, 'success');
  form.reset();
});

function mostrarDiagnosticoRapido() {
  showMessage('Diagnóstico rápido: revisa el formulario, usa un correo válido y acepta los términos antes de enviar.', 'info');
}

function showMessage(message, type) {
  const statusClass = type === 'success'
    ? 'message-success'
    : type === 'info'
      ? 'message-info'
      : 'message-error';

  formMessage.className = `mt-3 ${statusClass}`;
  formMessage.textContent = message;
}
