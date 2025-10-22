import { estudiantes } from "./data.js";

export function obtenerEstudiantes() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            try {
                if (estudiantes && estudiantes.length > 0) {
                    resolve(estudiantes);
                } else {
                    reject("No hay estudiantes registrados.");
                }
            } catch (error) {
                reject("Error al obtener los estudiantes: " + error.message);
            }
        }, 2000); // Simula el tiempo de espera de una API
    });
}