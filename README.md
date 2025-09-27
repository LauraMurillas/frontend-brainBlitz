# Frontend BrainBlitz

## Descripción General

Este proyecto es el frontend para el juego de trivia multijugador BrainBlitz. Se conecta a la API del backend para gestionar usuarios, partidas, preguntas y funcionalidades de inteligencia artificial. Está construido con React y TypeScript, y está diseñado para ser responsivo y fácil de usar.

## Estructura del Proyecto

```
frontend-BrainBlitz/
├── public/
│   └── index.html          # Archivo HTML principal
├── src/
│   ├── api/                # Funciones para interactuar con la API del backend
│   ├── components/         # Componentes de la interfaz de usuario
│   ├── pages/              # Páginas de la aplicación
│   ├── services/           # Servicios para WebSocket y Firebase
│   ├── App.tsx             # Componente principal de la aplicación
│   ├── index.tsx           # Punto de entrada de la aplicación React
│   └── types/              # Tipos y interfaces de TypeScript
├── package.json             # Configuración de npm
├── tsconfig.json            # Configuración de TypeScript
└── README.md                # Documentación del proyecto
```

## Instalación

1. Clona el repositorio:
   ```bash
   git clone <URL_DEL_REPOSITORIO>
   cd frontend-BrainBlitz
   ```

2. Instala las dependencias:
   ```bash
   npm install
   ```

3. Asegúrate de tener configurado el backend y de que esté corriendo.

4. Inicia la aplicación:
   ```bash
   npm start
   ```

5. Abre tu navegador y visita `http://localhost:3000` para ver la aplicación en acción.

## Funcionalidades

- **Autenticación de Usuarios**: Registro y login de usuarios.
- **Gestión de Partidas**: Listado de partidas públicas y unirse a ellas.
- **Interacción en Tiempo Real**: Participación en partidas usando WebSockets.
- **Gestión de Preguntas**: Crear, listar y gestionar preguntas.
- **Generación de Preguntas con IA**: Generar preguntas utilizando inteligencia artificial.

## Contribuciones

Las contribuciones son bienvenidas. Si deseas contribuir, por favor abre un issue o un pull request.

## Contacto

Para preguntas o soporte, por favor contacta a [tu_email@example.com].