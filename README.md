# Práctica: Visualización de Estudiantes

Este proyecto es una pequeña práctica de JavaScript con módulos ES6 que muestra una lista de estudiantes en una página web.

## Estructura del proyecto

- `index.html` — Página principal.
- `data.js` — Datos de los estudiantes (exporta `estudiantes`).
- `services.js` — Función `obtenerEstudiantes()` que simula una API con `Promise` y `setTimeout`.
- `main.js` — Lógica para obtener los estudiantes y mostrarlos en el DOM.

## Requisitos

- Navegador moderno (Chrome, Edge, Firefox).
- VS Code (recomendado).
- Opcional: Node.js (para usar `npx live-server`) o Python (para usar `python -m http.server`).

> Nota: Los módulos ES6 (import/export) requieren servir los archivos vía HTTP (no funcionan correctamente abriendo `file://` en muchos navegadores). Usa un servidor local como Live Server o `python -m http.server`.

## Ejecutar en VS Code (Live Server)

1. Abre la carpeta del proyecto en VS Code.
2. Instala la extensión "Live Server" (si no está instalada).
3. Haz clic derecho en `index.html` y selecciona "Open with Live Server".
4. Live Server abrirá la página en `http://127.0.0.1:5500/` (o en otro puerto disponible).

Si Live Server no abre automáticamente, comprueba la consola de VS Code o intenta abrir la URL indicada manualmente en tu navegador.

## Ejecutar con Python (servidor ligero)

Si tienes Python instalado (3.x):

# Ejecutar `main.js`

Este archivo explica de forma breve y directa cómo ejecutar el script principal `main.js` para visualizar la lista de estudiantes.

IMPORTANTE: `main.js` usa módulos ES6 (import/export). Para que funcionen debes servir los archivos por HTTP (no abrir `index.html` con `file://`).

Opciones rápidas para ejecutar `main.js`:

1) Usando Python (recomendado, muy sencillo):

```powershell
# Abre PowerShell en la carpeta del proyecto y ejecuta:
python -m http.server 8000
```

Luego abre en tu navegador:

```
http://localhost:8000
```

2) Usando Live Server en VS Code (si la extensión está instalada):

- Abre la carpeta del proyecto en VS Code.
- Haz clic derecho en `index.html` y selecciona "Open with Live Server".

Después de cualquiera de las dos opciones, `main.js` se cargará automáticamente y verás la lista de estudiantes en la página.

Si ves solo el texto "Cargando estudiantes...", abre las DevTools del navegador (F12) y revisa la consola para ver errores.

Si necesitas que ajuste el README o añada pasos para subir a GitHub, dime y lo añado.