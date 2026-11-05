# Práctica React: editor de documentos

Frontend pequeño hecho con React, Vite y React Router. Úsalo para practicar cambios de interfaz, creación de páginas, navegación y Git en una situación parecida a la evaluación.

## Preparar y ejecutar

Necesitas Node.js y npm instalados. En Terminal:

```bash
git clone https://github.com/markzuckerberg44/hola.git
cd hola
npm install
npm run dev
```

Abre la dirección local que muestre Vite, normalmente `http://localhost:5173/`. Para detener el servidor, vuelve a la terminal y presiona `Ctrl+C`.

## Conocer el proyecto

- `src/main.jsx`: punto de entrada; monta React y React Router.
- `src/App.jsx`: declara las rutas y qué página se muestra en cada una.
- `src/components/Sidebar.jsx`: navegación lateral y enlaces a las rutas.
- `src/components/Topbar.jsx`: barra superior.
- `src/pages/DocumentPage.jsx`: contenido de la página inicial (`/`).
- `src/styles.css`: estilos de las páginas y componentes.
- `vite.config.js`: activa el complemento de React para Vite.
- `Dockerfile` y `nginx.conf`: construcción y entrega del frontend con Nginx.
- `RETO_PRESENTACION.md`: simulación cronometrada de la evaluación.

Una ruta conecta una dirección, como `/resumen`, con un componente de página. La ruta se declara en `App.jsx`; el enlace que permite navegar a ella está en el componente que contiene ese enlace, por ejemplo `Sidebar.jsx`; el contenido se guarda normalmente en `src/pages/`.

## Retos progresivos

Hazlos en orden. Antes de cada reto, revisa el proyecto y explica en voz alta qué archivo cambiarías y por qué. No mires soluciones: define tú cómo cumplir cada requisito.

### Reto 1 — Ajuste visual · 3 minutos

1. Cambia el color del botón **Compartir**.
2. Asegúrate de que el texto siga siendo legible.
3. Comprueba el resultado en el navegador.

**Se considera listo cuando:** el botón tiene el nuevo color y el resto de la interfaz conserva sus estilos.

### Reto 2 — Alineación y revisión · 5 minutos

1. Centra el título **Plan de trabajo** dentro del documento.
2. Usa `git diff` para identificar qué cambió.

**Se considera listo cuando:** el título está centrado en la página y puedes señalar el cambio de CSS que lo logró.

### Reto 3 — Nueva página y navegación · 10 minutos

1. Añade **Resumen** a la barra lateral.
2. Crea la página con el título **Resumen del proyecto** y una frase descriptiva.
3. Declara la ruta `/resumen` y conecta el enlace de la barra lateral con ella.
4. Añade un enlace o botón en Resumen que vuelva a `/`.
5. Comprueba que `/` y `/resumen` funcionan también al recargar cada página.

**Se considera listo cuando:** puedes navegar ida y vuelta, y recargar ambas rutas sin obtener una página en blanco o un error 404.

### Reto 4 — Otra ruta independiente · 12 minutos

1. Crea una página **Equipo** con una descripción breve y una lista de integrantes.
2. Añade el enlace **Equipo** en la barra lateral.
3. Declara la ruta `/equipo`.
4. Incluye una forma de volver al documento principal.

**Se considera listo cuando:** `/`, `/resumen` y `/equipo` muestran páginas distintas y todos sus enlaces llevan al destino correcto.

### Reto 5 — Renderizar datos · 15 minutos

1. En la página Equipo, guarda los integrantes en un arreglo de objetos con `id` y `nombre`.
2. Muestra cada integrante usando `.map()`.
3. Añade al menos tres integrantes y usa su `id` como `key` de React.

**Se considera listo cuando:** la lista aparece desde los datos y al agregar un integrante al arreglo aparece en la interfaz sin copiar y pegar un bloque JSX.

### Reto 6 — Interacción con estado · 18 minutos

1. Añade un campo para escribir una tarea y un botón **Agregar**.
2. Guarda las tareas en estado de React.
3. Al enviar, agrega la tarea a la lista y limpia el campo.
4. Evita agregar tareas vacías o compuestas solo por espacios.

**Se considera listo cuando:** agregar tareas actualiza la lista sin recargar la página y una entrada vacía no crea una fila.

### Reto 7 — Control de Git · 8 minutos

1. Crea una rama llamada `feature/resumen`.
2. Haz uno de los retos anteriores.
3. Revisa `git status` y `git diff`.
4. Agrega solo los archivos del cambio, crea un commit con un mensaje descriptivo y sube la rama.

Comandos que podrías necesitar:

```bash
git switch -c feature/resumen
git status
git diff
git add src/App.jsx src/components/Sidebar.jsx src/pages/Resumen.jsx
git commit -m "Agrega página de resumen"
git push -u origin feature/resumen
```

**Se considera listo cuando:** el commit está en la rama correcta y puedes explicar la diferencia entre guardar un commit local y subirlo con `git push`. Para subir cambios a este repositorio, tu cuenta debe tener permiso de escritura.

### Reto 8 — Preparar el despliegue · avanzado

1. Ejecuta `npm run build` y comprueba que se genere `dist/`.
2. Revisa el `Dockerfile` y explica qué hace cada etapa.
3. Despliega la rama desde Coolify con el Build Pack **Dockerfile** y el puerto interno **80**.
4. Revisa los logs del despliegue y prueba `/`, `/resumen` y `/equipo` desde el dominio que entregue Coolify.

**Se considera listo cuando:** el despliegue termina correctamente, la aplicación responde en el dominio y las rutas siguen funcionando al recargar.

## Flujo rápido de trabajo

```bash
git status
git diff
git add ARCHIVOS_QUE_CAMBIASTE
git commit -m "Describe el cambio"
git push
```

Si `git push` falla porque no existe `origin`, revisa primero `git remote -v`. No inventes una URL remota: usa la del repositorio que te asignaron y confirma que tu cuenta tenga permiso de escritura.

## Coolify (opcional)

El proyecto incluye un `Dockerfile` para que Coolify compile y sirva el frontend con Nginx. Configuración esperada:

- Rama: `main` o la rama que estés practicando.
- Build Pack: `Dockerfile`.
- Puerto interno: `80`.
- Directorio base: `/`.

Después de subir un commit, comprueba si Coolify despliega automáticamente. Si no, inicia un despliegue manual y revisa los logs. Un contenedor healthy confirma que pasó su comprobación local; abre también el dominio para verificar el acceso desde el navegador.
