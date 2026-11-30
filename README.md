# FitVal — Aplicación web del gimnasio

Aplicación web desarrollada con React, TypeScript, Redux Toolkit y Vite para gestionar los planes y las clases de un gimnasio.

## Requisitos

- Node.js
- npm

## Instalación

Clona el repositorio y ejecuta:

```bash
npm install
```

## Arrancar el proyecto

Necesitas dos terminales abiertas en la carpeta del proyecto.

**Terminal 1 — API (json-server)**

```bash
npm run api
```

La API estará disponible en `http://localhost:3001`.

**Terminal 2 — Aplicación web (Vite)**

```bash
npm run dev
```

La aplicación estará disponible en `http://localhost:5173`.

## Páginas de la aplicación

### 1. Planes

Página principal con los planes disponibles del gimnasio.

![Página de planes](docs/capturas/planes.png)

### 2. Horario de clases

Listado de clases del gimnasio, incluyendo la actividad Yoga.

![Horario de clases](docs/capturas/horario.png)

### 3. Detalle de una clase

Información detallada de una clase seleccionada.

![Detalle de una clase](docs/capturas/detalle.png)

### 4. Inicio de sesión

Formulario para acceder como socio o personal del gimnasio.

![Inicio de sesión](docs/capturas/login.png)

### 5. Registro

Formulario para crear una nueva cuenta.

![Registro](docs/capturas/registro.png)

### 6. Panel del personal

Panel privado para crear y eliminar clases del gimnasio.

![Panel del personal](docs/capturas/panel.png)

## Tecnologías utilizadas

- React
- TypeScript
- Vite
- Redux Toolkit
- RTK Query
- React Router
- React Hook Form
- Zod
- Vitest
- Testing Library
- json-server
