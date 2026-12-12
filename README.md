## Descripción
Permite visualizar los datos de los usuarios y sus publicaciones.

## Framework utilizado
Interfaz construida con React, Vite, React Router.

## API consumida
JSONPlaceholder es una API pública de prueba. Sus datos son simulados y se utilizan para practicar integración frontend.

https://jsonplaceholder.typicode.com/users
https://jsonplaceholder.typicode.com/posts

## Requisitos
- Node.js 18 o superior
- npm

## Instalación y ejecución
```bash
npm install
npm run dev
```
Abra la dirección local que muestra Vite (normalmente http://localhost:5173).

Para validar la compilación:
```bash
npm run build
```

## Resumen

Tiene un diseño adaptable.
Consume la API con fetch.
Utiliza `async/await` para solicitudes asíncronas y `map` y `filter` para búsqueda/filtrado. Los arreglos originales se conservan.
Gestiona el estado con `useState` y efectos con `useEffect`.
Estados de carga, error, reintento y resultados vacíos.

# Estructura
S3_InterfazReactFlutter_TriguerosJoseth
 `index.html`
 `README.md`
 `package.json`
 `src`
 `src/App.jsx`: navegación y vistas
 `src/services/api.js`: consumir y validar la API.
 `src/components/`: tarjetas de usuario, publicaciones y mensajes de estado.
 `src/styles.css`: estilos y reglas responsivas.

# Rutas:
 `/`: directorio de usuarios, búsqueda dinámica por nombre, correo o empresa.
`/publicaciones`: publicaciones con filtro por usuario.




