# MTG - Contador de vida (2 jugadores)

Aplicación en Node.js para llevar los puntos de vida de dos jugadores de Magic: The Gathering.

## Funcionalidad

- Cada jugador inicia con **20** puntos de vida.
- Cada jugador tiene un botón **−** (resta 1) y un botón **+** (suma 1).
- La vida **nunca puede ser menor a cero**.
- El botón **Reiniciar** pide confirmación y regresa la vida de ambos jugadores a 20.

## Requisitos

- [Node.js](https://nodejs.org/) 18 o superior

## Cómo correrlo

```bash
npm install
npm start
```

Abre http://localhost:3000 en el navegador.

## Pruebas

```bash
npm test
```

## Estructura

```
├── server.js          # Servidor Express
├── public/
│   ├── index.html     # Interfaz
│   ├── styles.css     # Estilos
│   ├── vida.js        # Lógica de puntos (sumar, restar, reiniciar)
│   └── script.js      # Conecta los botones con la lógica
└── test/
    └── vida.test.js   # Pruebas unitarias
```
