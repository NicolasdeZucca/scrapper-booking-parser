# Scrapper Booking

Este proyecto es un scraper modular para Booking.com, desarrollado con Node.js y Playwright. Permite obtener información de alojamientos según los datos de viaje ingresados por el usuario.

## Características

- Solicita datos de viaje por consola (destino, fechas, cantidad de personas, etc.).
- Navega automáticamente por Booking.com y extrae títulos de alojamientos.
- Estructura modular para facilitar el mantenimiento y la escalabilidad.
- Preparado para integración con bases de datos y procesamiento avanzado.

## Tecnologías

- Node.js
- Playwright
- ES Modules

## Estructura de carpetas

```
src/
├── config/         # Configuración global
├── controllers/    # Lógica principal del scraper
├── models/         # Modelos de datos (ej: Mongoose)
├── services/       # Funciones auxiliares y helpers
├── utils/          # Utilidades generales (ej: entrada de usuario)
└── index.ts        # Punto de entrada principal
```

## Instalación

1. Clona el repositorio:
   ```
   git clone https://github.com/tu-usuario/scrapper-booking.git
   cd scrapper-booking
   ```
2. Instala dependencias:
   ```
   npm install
   npx playwright install
   ```

## Uso

Ejecuta el scraper con:

```
node app.js
```

Sigue las instrucciones en consola para ingresar los datos de tu viaje.

## Estado

🚧 Proyecto en desarrollo.  
Las funcionalidades y la documentación se irán ampliando.
