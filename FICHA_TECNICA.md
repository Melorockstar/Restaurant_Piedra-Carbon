# Ficha Técnica — Piedra y Carbón

## 1. ¿Qué es?

Aplicación web completa para la gestión de un restaurante ("Piedra y Carbón"). Permite:

- Visualización pública del menú, galería de imágenes, equipo de trabajo, información de contacto y valores del restaurante.
- Panel de administración privado para gestionar (crear, editar, eliminar) platos del menú, imágenes de la galería, miembros del equipo y configuración general (WhatsApp, Telegram, dirección, mapa).
- Exportación e importación del menú en JSON y descarga del menú como imagen PNG.
- Tema claro/oscuro, navegación responsive, búsqueda y filtrado de platos, y funcionalidad offline mediante Service Worker.

## 2. Tecnologías utilizadas

| Tecnología | Versión | Propósito |
|---|---|---|
| HTML5 | — | Estructura semántica de la aplicación |
| CSS3 | — | Diseño visual, temas claro/oscuro, animaciones, responsive design |
| JavaScript (Vanilla ES5/ES6) | — | Toda la lógica del frontend y administración |
| Node.js | 18+ | Entorno de ejecución del servidor backend |
| Express | 4.18 | Framework HTTP para servir archivos estáticos y API REST |
| JSON Web Tokens (jsonwebtoken) | 9.0 | Autenticación del panel de administración |
| bcryptjs | 2.4 | Hash de contraseña de administrador |
| cors | 2.8 | Middleware de seguridad para peticiones cross-origin |
| Service Worker (sw.js) | — | Cacheo offline de recursos estáticos |
| IndexedDB | — | Almacenamiento local de imágenes grandes (galería y equipo) |
| localStorage | — | Almacenamiento local de datos pequeños (menú, config, auth, tema) |
| html2canvas (CDN) | — | Captura del menú como imagen PNG |
| Font Awesome (CDN) | 6 | Iconografía de la interfaz |
| Google Fonts (CDN) | — | Tipografías Playfair Display y plus Jakarta Sans |

## 3. Justificación de tecnologías

### Frontend vanilla (sin framework)

- **Por qué:** La aplicación es de una sola página con funcionalidad acotada. Un framework como React, Vue o Angular agregaría complejidad innecesaria (bundlers, JSX, virtual DOM, curva de aprendizaje) para un proyecto de este tamaño. JavaScript vanilla es suficiente, más rápido de cargar y no requiere build step.

### Node.js + Express (backend)

- **Por qué:** Se necesita un backend para que los cambios del administrador sean globales (persistencia en servidor) y no queden limitados al navegador de cada usuario. Express es el estándar de facto para APIs REST en Node.js: liviano, maduro, con amplia documentación y ecosistema.

### JWT + bcryptjs (autenticación)

- **Por qué:** El panel de administración debe estar protegido. JWT permite autenticación stateless (sin sesiones en servidor), ideal para APIs REST. bcryptjs garantiza que la contraseña nunca se almacene en texto plano, incluso si el archivo `auth.json` se viera comprometido.

### Serverless-first (sin backend obligatorio)

- **Por qué:** La aplicación fue diseñada originalmente para funcionar sin servidor (GitHub Pages). Solo cuando se necesita persistencia global se agrega el backend. Esto se logra mediante un patrón de **fallback automático**: el frontend intenta conectar con la API; si no hay respuesta, opera exclusivamente con almacenamiento local.

## 4. Arquitectura

```
┌─────────────────────────────────────────────────────────┐
│                    Navegador (Cliente)                    │
│                                                          │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌─────────┐ │
│  │  Menú    │  │ Galería  │  │  Equipo  │  │ Config  │ │
│  │ (público)│  │ (público)│  │ (público)│  │ (admin) │ │
│  └────┬─────┘  └────┬─────┘  └────┬─────┘  └────┬────┘ │
│       │             │             │             │       │
│  ┌────▼─────────────▼─────────────▼─────────────▼────┐  │
│  │               Capa de Persistencia                 │  │
│  │                                                    │  │
│  │  ┌──────────┐  ┌──────────┐  ┌─────────────────┐  │  │
│  │  │localStor.│  │IndexedDB │  │  API Fetch (si  │  │  │
│  │  │(menú,   │  │(galería, │  │  hay servidor)   │  │  │
│  │  │ config, │  │ equipo)  │  │                  │  │  │
│  │  │ auth)   │  │          │  │                  │  │  │
│  │  └──────────┘  └──────────┘  └────────┬─────────┘  │  │
│  └───────────────────────────────────────┼─────────────┘  │
└──────────────────────────────────────────┼────────────────┘
                                           │
                                    HTTP/HTTPS
                                           │
┌──────────────────────────────────────────▼────────────────┐
│              Servidor Node.js (Express)                    │
│                                                           │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌──────────┐ │
│  │ GET/PUT  │  │ GET/PUT  │  │ GET/PUT  │  │ GET/PUT  │ │
│  │ /api/menu│  │/api/gallery│  │/api/team │  │/api/config│ │
│  └────┬─────┘  └────┬─────┘  └────┬─────┘  └────┬─────┘ │
│       │             │             │             │        │
│  ┌────▼─────────────▼─────────────▼─────────────▼────┐   │
│  │             Archivos JSON (data/)                 │   │
│  │  menu.json  gallery.json  team.json  config.json  │   │
│  └───────────────────────────────────────────────────┘   │
│                                                           │
│  ┌──────────────────┐  ┌─────────────────────────────┐   │
│  │  auth.json       │  │  express.static(__dirname)  │   │
│  │  (hash + JWT     │  │  (sirve HTML, CSS, JS,      │   │
│  │   secret)        │  │   imágenes, sw.js)          │   │
│  └──────────────────┘  └─────────────────────────────┘   │
└───────────────────────────────────────────────────────────┘
```

### Flujo de datos

1. **Carga de la página:** El navegador intenta obtener los datos desde la API REST (`/api/menu`, `/api/gallery`, etc.). Si el servidor responde, almacena los datos en localStorage/IndexedDB como caché y los renderiza. Si el servidor no está disponible, lee desde localStorage/IndexedDB. Si no hay datos locales, usa los datos iniciales embebidos en el código.

2. **Guardado (admin):** El administrador realiza cambios. Si hay un token JWT válido, se envía una petición `PUT` a la API. Si la API responde correctamente, los cambios son globales. Si la API falla (servidor caído), los cambios se guardan solo en localStorage/IndexedDB.

3. **Autenticación:** El admin ingresa su contraseña. Se intenta `POST /api/auth/login`. Si el servidor responde, se recibe un JWT. Si no, se compara contra la contraseña almacenada en localStorage (modo offline).

## 5. localStorage vs IndexedDB

### localStorage

- **Propósito:** Almacenar datos pequeños y estructurados (menú, configuración, tema, contraseña).
- **Límite:** ~5 MB por dominio.
- **Tipo de datos:** Solo strings (se serializa con JSON.stringify/parse).
- **Sincronía:** 100% síncrono, fácil de usar.
- **Uso en la app:** Menú (~25 objetos con texto y referencia a imagen SVG), configuración (5-6 campos de texto), tema (string "light"/"dark"), contraseña (string).
- **Justificación:** Son datos livianos (<< 5 MB), no requieren consultas complejas, y la simplicidad del API síncrono evita tener que manejar Promesas para estos casos.

### IndexedDB

- **Propósito:** Almacenar imágenes grandes en base64 (galería y equipo).
- **Límite:** Prácticamente ilimitado (cientos de MB, depende del navegador y disco).
- **Tipo de datos:** Cualquier objeto serializable (estructuras complejas, blobs, arrays).
- **Asincronía:** Totalmente asíncrono (opera con Promesas y transacciones).
- **Uso en la app:** Galería (6+ imágenes en base64) y equipo (4+ fotos en base64). Cada imagen comprimida puede ocupar 100-300 KB.
- **Justificación:** localStorage se queda corto con apenas 10-15 imágenes. IndexedDB ofrece espacio prácticamente ilimitado para este caso de uso, y su API asíncrona evita bloquear el hilo principal durante operaciones de lectura/escritura de datos grandes.

### Resumen de criterios

| Criterio | localStorage | IndexedDB |
|---|---|---|
| Tamaño máximo | ~5 MB | Ilimitado (cientos de MB) |
| Tipo de datos | Solo strings | Objetos, blobs, arrays |
| Sincronía | Síncrono | Asíncrono |
| Complejidad | Baja | Media |
| Ideal para | Configuración, preferencias, datos pequeños | Imágenes, archivos, datos grandes |
| Usado para | Menú, config, tema, auth | Galería (fotos), equipo (fotos) |

## 6. API REST

| Método | Ruta | Auth | Descripción |
|---|---|---|---|
| GET | /api/menu | No | Obtener todos los platos del menú |
| GET | /api/gallery | No | Obtener todas las imágenes de la galería |
| GET | /api/team | No | Obtener todos los miembros del equipo |
| GET | /api/config | No | Obtener configuración del restaurante |
| PUT | /api/menu | JWT | Actualizar menú completo |
| PUT | /api/gallery | JWT | Actualizar galería completa |
| PUT | /api/team | JWT | Actualizar equipo completo |
| PUT | /api/config | JWT | Actualizar configuración |
| POST | /api/auth/login | No | Iniciar sesión (devuelve JWT) |
| POST | /api/auth/change-password | JWT | Cambiar contraseña |

## 7. Estrategia offline

La aplicación emplea un Service Worker (`sw.js`) que cachea todos los archivos estáticos (HTML, CSS, JS, imágenes, fuentes) en el primer acceso. En visitas posteriores sin conexión:

- La interfaz se carga desde la caché del Service Worker.
- Los datos se cargan desde localStorage/IndexedDB.
- El panel admin funciona en modo local (sin servidor).
- Los cambios quedan guardados localmente y se sincronizan con el servidor cuando se restablece la conexión.

## 8. Requisitos del sistema

- **Servidor:** Node.js 18+ (solo para modo backend)
- **Cliente:** Navegador moderno (Chrome 80+, Firefox 80+, Edge 80+, Safari 14+)
- **Almacenamiento:** Mínimo 50 MB libres en el disco para IndexedDB
- **Red:** No estrictamente necesaria (funciona offline con Service Worker)
