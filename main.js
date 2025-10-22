import { obtenerEstudiantes } from "./services.js";

async function mostrarEstudiantes() {
    const loadingElement = document.getElementById('loading');
    const errorElement = document.getElementById('error');
    const containerElement = document.getElementById('studentsContainer');

    try {
        // Mostrar loading
        loadingElement.style.display = 'block';
        errorElement.style.display = 'none';
        containerElement.innerHTML = '';

        const lista = await obtenerEstudiantes();
        
        // Crear y mostrar las tarjetas de estudiantes
        lista.forEach(estudiante => {
            const studentCard = document.createElement('div');
            studentCard.className = 'student-card';
            studentCard.innerHTML = `
                <h2>${estudiante.nombre}</h2>
                <div class="student-info">
                    <p><strong>ID:</strong> ${estudiante.id}</p>
                    <p><strong>Carrera:</strong> ${estudiante.carrera}</p>
                </div>
            `;
            containerElement.appendChild(studentCard);
        });

    } catch (error) {
        // Mostrar error
        errorElement.style.display = 'block';
        errorElement.textContent = error || 'Error al cargar los estudiantes';
    } finally {
        // Ocultar loading
        loadingElement.style.display = 'none';
    }
}

// Iniciar la carga de estudiantes cuando el documento esté listo
document.addEventListener('DOMContentLoaded', mostrarEstudiantes);
