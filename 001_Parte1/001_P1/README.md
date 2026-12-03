# ⚔️ Entregable 1: ¡Dragones contra Robots! 🐉🤖

Aplicación web sencilla desarrollada con **Angular 22** (con `signal` y flujo de control `@if`) que implementa un marcador interactivo para un enfrentamiento entre **Dragones 🐉** y **Robots 🤖**.

---

## 🎯 Objetivo del proyecto

Practicar en Angular el enlace de datos en plantilla y la actualización reactiva de la interfaz ante la interacción del usuario, todo dentro de un único componente raíz (`App`) y una sola vista.

---

## ✨ Funcionalidades implementadas

- **Marcador inicial en cero**: Ambos equipos (`Dragones 🐉` y `Robots 🤖`) comienzan con `0` puntos mediante señales reactivas (`signal(0)`).
- **Suma de puntos por equipo**:
  - Botón **`Gol del dragón ✨`**: incrementa en `1` la puntuación de Dragones usando `sumarDragon()` y `.update()`.
  - Botón **`Gol del robot 🎉`**: incrementa en `1` la puntuación de Robots usando `sumarRobots()` y `.update()`.
- **Estado del enfrentamiento en tiempo real**: mediante el bloque `@if` / `@else if` / `@else` en la plantilla se muestra dinámicamente:
  - `¡Dragones van ganando! 🏆` cuando Dragones supera a Robots.
  - `¡Robots van ganando! 🏆` cuando Robots supera a Dragones.
  - `¡Empate!` cuando ambos equipos tienen la misma puntuación (al inicio y al reiniciar).
- **Reinicio de partida**:
  - Botón **`Reiniciar partido 🔄`**: restablece ambas puntuaciones a `0` mediante `reiniciarPartida()` y `.set(0)`.
- **Diseño visual**: interfaz oscura con tarjetas diferenciadas por equipo, marcador tabular centrado y diseño responsive para pantallas pequeñas (`@media (max-width: 680px)`).

---

## 🧩 Implementación técnica

Toda la lógica y vista del marcador reside en el componente raíz `App`:

- **`src/app/app.ts`**:
  - Define los signals `puntosDragones = signal(0)` y `puntosRobots = signal(0)`.
  - Implementa los métodos `sumarDragon()`, `sumarRobots()` y `reiniciarPartida()`.
- **`src/app/app.html`**:
  - Renderiza el encabezado de presentación, los nombres de ambos equipos, el marcador (`{{ puntosDragones() }}` y `{{ puntosRobots() }}`), los botones con eventos `(click)` y el mensaje condicional con `@if`.
- **`src/app/app.css`**:
  - Estilos del contenedor principal, tarjetas de equipos, marcador central, botones con efectos hover/focus y reglas responsive.

---

## 📁 Estructura relevante del proyecto

```text
001_P1/
├── angular.json          # Configuración de Angular CLI y build (SSR habilitado)
├── package.json          # Dependencias y scripts npm (Angular 22.3.0)
├── README.md             # Documentación del proyecto
└── src/
    ├── index.html        # Documento HTML principal
    ├── styles.css        # Estilos globales
    ├── main.ts           # Punto de entrada en navegador
    ├── main.server.ts    # Punto de entrada para SSR
    ├── server.ts         # Servidor Express para SSR
    └── app/
        ├── app.ts        # Lógica y signals del marcador
        ├── app.html      # Plantilla HTML del marcador
        ├── app.css       # Estilos del componente App
        ├── app.config.ts # Configuración de la aplicación
        └── app.routes.ts # Definición de rutas
```

---

## 🚀 Cómo ejecutar el proyecto

### Requisitos previos

- **Node.js** y **npm** instalados.
- **Angular CLI** (opcional de forma global; también se puede ejecutar vía `npm`).

### 1. Instalar dependencias

```bash
npm install
```

### 2. Iniciar el servidor de desarrollo

```bash
npm start
```

*(Equivalente a `ng serve`)*

Abre tu navegador en `http://localhost:4200/` para ver y probar el marcador. La página se recargará automáticamente si modificas algún archivo fuente.

### 3. Compilar para producción

```bash
npm run build
```

*(Equivalente a `ng build`; genera los artefactos en el directorio `dist/`)*

### 4. Ejecutar pruebas unitarias

```bash
npm test
```

*(Ejecuta los tests unitarios con Vitest mediante `ng test`)*
