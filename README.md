# Práctica React para la presentación

Pequeño editor de documentos inspirado en Word, creado con React y Vite. El proyecto está preparado como punto de partida para practicar inspección rápida, cambios de interfaz, rutas y Git.

## Ejecutar

Necesitas Node.js y npm. En la carpeta del proyecto:

```bash
npm install
npm run dev
```

Abre la dirección local que imprime Vite, normalmente `http://localhost:5173`.

## Mapa del código

- `src/main.jsx`: conecta React, el navegador de rutas y la aplicación.
- `src/App.jsx`: define las páginas disponibles mediante React Router.
- `src/components/Sidebar.jsx`: navegación lateral.
- `src/components/Topbar.jsx`: barra superior.
- `src/pages/DocumentPage.jsx`: documento actual.
- `src/styles.css`: estilos de la interfaz.
- `Dockerfile`: compila React y empaqueta el resultado para Nginx.
- `nginx.conf`: permite que React Router resuelva rutas como `/resumen/` incluso al recargar.
- `RETO_PRESENTACION.md`: ejercicio cronometrado; contiene las tareas, no la solución.

Empieza el reto con una copia limpia, revisa los archivos antes de editar y usa `git diff` para ver tus cambios.

## Desplegar en Coolify

El proyecto está preparado para construirse desde el `Dockerfile`. Si el profesor ya dejó una aplicación de Coolify conectada al repositorio, úsala en vez de crear otra.

- Rama: `main`
- Build Pack: `Dockerfile`
- Puerto interno: `80`
- Directorio base: `/`

Después de `git push`, revisa si ese recurso despliega automáticamente. Si no, inicia `Deploy` en Coolify. En `Deployment Logs`, espera a que termine y confirma que el contenedor quede healthy. Abre el dominio configurado por el profesor y prueba tanto `/` como `/resumen/`.

El contenedor usa Nginx para entregar los archivos compilados. El `HEALTHCHECK` verifica la respuesta de Nginx dentro del propio contenedor; no comprueba por sí solo que el dominio público o la red estén funcionando.
