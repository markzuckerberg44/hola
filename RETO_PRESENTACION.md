# Reto de práctica para la presentación

## Situación

El profesor entrega este frontend hecho en React. Tienes **5 minutos para revisarlo** y luego **10 minutos para hacer los cambios**. Al final debes guardar los cambios con Git y subirlos al repositorio preparado para la evaluación.

## Tarea

1. Centra el título **«Plan de trabajo»** en la página del documento.
2. Agrega una opción a la barra lateral que diga **«Resumen»**.
3. Al seleccionarla, debe navegar a una ruta nueva: **`/resumen`**.
4. Crea esa página con un título, una frase breve y un enlace o botón para volver al documento principal.
5. Revisa el cambio con Git, crea un commit y haz push.
6. En Coolify, verifica que se despliegue el commit nuevo. Si el profesor dejó despliegue automático tras el push, observa los logs; si no, pulsa `Deploy`.
7. Confirma que el deployment termine correctamente, que el contenedor esté healthy y que funcionen `/` y `/resumen/` en el dominio preparado.

## Revisión de 5 minutos

Antes de editar, encuentra:

- El comando para ejecutar el proyecto en `package.json`.
- El punto de entrada (`src/main.jsx`).
- La configuración de rutas (`src/App.jsx`).
- La barra lateral (`src/components/Sidebar.jsx`).
- La página y sus estilos (`src/pages/DocumentPage.jsx`, `src/styles.css`).

No instales otra librería de rutas: el proyecto ya tiene React Router configurado.

## Git al terminar

```bash
git status
git diff
git add src
git commit -m "Agrega ruta de resumen"
git push
```

El proyecto está publicado en `https://github.com/markzuckerberg44/hola`. Si vas a subir cambios, confirma que `git remote -v` muestre el remoto correcto y que tu cuenta tenga permiso de escritura. Si solo vas a practicar localmente, puedes completar el reto sin hacer `push`.

Después del push, no asumas que Coolify despliega automáticamente. Comprueba los logs del recurso configurado y sigue el flujo que dejó el profesor.

## Iniciar el proyecto

```bash
npm install
npm run dev
```

Abre la URL local que muestre Vite, normalmente `http://localhost:5173`.
