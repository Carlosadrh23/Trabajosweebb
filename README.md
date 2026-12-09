# MTG Lifecounter

Contador de vida para 2 jugadores de Magic: The Gathering, hecho con **React + TypeScript + Vite** (Node.js).

## Funcionalidad

- Cada jugador inicia con **20** puntos de vida.
- Cada jugador tiene un botón **-** (resta 1) y un botón **+** (suma 1).
- La vida **nunca puede ser menor a cero**.
- Cada jugador tiene un **nombre** en su modelo de datos; al escribir en el input se actualiza el nombre del jugador.
- El botón **Reset** pide confirmación y regresa la vida de ambos jugadores a 20.

## Estructura

```
src/
├── hooks/
│   └── usePlayer.ts       # Modelo de datos del jugador: name, counter y sus funciones
├── components/
│   └── Player.tsx         # Componente del jugador (input de nombre, vida y botones)
├── App.tsx                # Crea los dos jugadores y el botón Reset
├── main.tsx
└── index.css
```

### `usePlayer`

Hook que guarda el estado de cada jugador:

| Propiedad / función | Descripción |
| --- | --- |
| `name` | Nombre del jugador |
| `counter` | Puntos de vida (inicia en 20) |
| `increaseCounter()` | Suma 1 |
| `decreaseCounter()` | Resta 1 sin bajar de 0 |
| `resetCounter()` | Regresa la vida a 20 |
| `updateName(nombre)` | Actualiza el nombre |

## Requisitos

- [Node.js](https://nodejs.org/) 20 o superior

## Cómo correrlo

```bash
npm install
npm run dev
```

Abre la dirección que aparece en la terminal (normalmente http://localhost:5173).

## Otros comandos

```bash
npm run build     # Compila para producción
npm run preview   # Sirve la versión compilada
```
