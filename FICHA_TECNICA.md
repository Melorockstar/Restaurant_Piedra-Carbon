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
| Service Worker (sw.js) | — | Cacheo offline de recursos estáticos |
| IndexedDB | — | Almacenamiento local de todos los datos de la app (menú, galería, equipo, configuración) |
| localStorage | — | Solo para datos pequeños: preferencia de tema, token JWT, contraseña offline |
| html2canvas (CDN) | — | Captura del menú como imagen PNG |
| Font Awesome (CDN) | 6 | Iconografía de la interfaz |
| Google Fonts (CDN) | — | Tipografías Playfair Display y Plus Jakarta Sans |

## 3. Justificación de tecnologías

### Frontend vanilla (sin framework)

- **Por qué:** La aplicación es de una sola página con funcionalidad acotada. Un framework como React, Vue o Angular agregaría complejidad innecesaria (bundlers, JSX, virtual DOM, curva de aprendizaje) para un proyecto de este tamaño. JavaScript vanilla es suficiente, más rápido de cargar y no requiere build step.

### Node.js + Express (backend)

- **Por qué:** Se necesita un backend para que los cambios del administrador sean globales (persistencia en servidor) y no queden limitados al navegador de cada usuario. Express es el estándar de facto para APIs REST en Node.js: liviano, maduro, con amplia documentación y ecosistema.

### JWT + bcryptjs (autenticación)

- **Por qué:** El panel de administración debe estar protegido. JWT permite autenticación stateless (sin sesiones en servidor), ideal para APIs REST. bcryptjs garantiza que la contraseña nunca se almacene en texto plano, incluso si el archivo `auth.json` se viera comprometido.

### Full-stack con degradación serverless

- **Por qué:** La aplicación tiene servidor (Node.js + Express en Railway) como modo principal para persistencia global. Si el servidor no está disponible, la app degrada automáticamente a modo offline usando IndexedDB (datos) y Service Worker (assets). Esto permite que la app funcione completa incluso en GitHub Pages sin backend.

## 4. Arquitectura

```
┌──────────────────────────────────────────────────────────┐
│                    Navegador (Cliente)                     │
│                                                           │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌──────────┐ │
│  │  Menú    │  │ Galería  │  │  Equipo  │  │  Config  │ │
│  │ (público)│  │ (público)│  │ (público)│  │  (admin) │ │
│  └────┬─────┘  └────┬─────┘  └────┬─────┘  └────┬─────┘ │
│       │             │             │             │        │
│  ┌────▼─────────────▼─────────────▼─────────────▼────┐   │
│  │               Capa de Persistencia                  │   │
│  │                                                     │   │
│  │  ┌──────────────┐  ┌────────────────────────────┐  │   │
│  │  │  IndexedDB   │  │  API Fetch (si hay token   │  │   │
│  │  │ (menú,       │  │  y servidor disponible)    │  │   │
│  │  │  galería,    │  │                            │  │   │
│  │  │  equipo,     │  │                            │  │   │
│  │  │  config)     │  │                            │  │   │
│  │  └──────────────┘  └────────┬───────────────────┘  │   │
│  └─────────────────────────────┼──────────────────────┘   │
└────────────────────────────────┼──────────────────────────┘
                                 │
                          HTTP/HTTPS
                                 │
┌────────────────────────────────▼──────────────────────────┐
│              Servidor Node.js (Express — Railway)           │
│                                                            │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌──────────┐  │
│  │ GET/PUT  │  │ GET/PUT  │  │ GET/PUT  │  │ GET/PUT  │  │
│  │ /api/menu│  │/api/gallery│  │/api/team │  │/api/config│ │
│  └────┬─────┘  └────┬─────┘  └────┬─────┘  └────┬─────┘  │
│       │             │             │             │         │
│  ┌────▼─────────────▼─────────────▼─────────────▼────┐    │
│  │             Archivos JSON (data/)                  │    │
│  │  menu.json  gallery.json  team.json  config.json   │    │
│  └───────────────────────────────────────────────────┘    │
│                                                            │
│  ┌──────────────────┐  ┌──────────────────────────────┐   │
│  │  auth.json       │  │  express.static(__dirname)   │   │
│  │  (hash + JWT     │  │  (sirve HTML, CSS, JS,       │   │
│  │   secret)        │  │   imágenes, sw.js)           │   │
│  └──────────────────┘  └──────────────────────────────┘   │
└────────────────────────────────────────────────────────────┘
```

### Flujo de datos

1. **Carga de la página:** El navegador intenta obtener los datos desde la API REST (`/api/menu`, `/api/gallery`, etc.). Si el servidor responde, almacena los datos en IndexedDB como caché y los renderiza. Si el servidor no está disponible, lee desde IndexedDB. Si no hay datos locales, usa los datos iniciales embebidos en el código.

2. **Guardado (admin con servidor):** El administrador inicia sesión (obtiene JWT de Railway). Al guardar cambios, se envía `PUT` a la API. El servidor escribe en `data/*.json`. Cualquier dispositivo que abra la URL de Railway obtiene los datos actualizados.

3. **Guardado (admin sin servidor):** El administrador ve una advertencia "Servidor no disponible". Los cambios se guardan solo en IndexedDB local. No hay sincronización automática posterior.

4. **Autenticación:** Se intenta `POST /api/auth/login` contra Railway. Si el servidor responde, se recibe un JWT y los saves posteriores incluyen el token para escribir en el servidor. Si no, se compara contra la contraseña almacenada en localStorage (modo offline local).

## 5. IndexedDB vs localStorage

| Criterio | IndexedDB | localStorage |
|---|---|---|
| Datos que almacena | Menú, galería, equipo, configuración | Tema, token JWT, contraseña offline |
| Tamaño máximo | Ilimitado (cientos de MB) | ~5 MB |
| Tipo de datos | Objetos serializables complejos | Solo strings |
| Sincronía | Asíncrono (Promesas, transacciones) | Síncrono |
| Ideal para | Imágenes base64, datos grandes con imágenes | Preferencias, tokens, strings cortos |

### ¿Por qué se migró todo a IndexedDB?

Originalmente el menú y la configuración usaban localStorage. Al agregar la opción de subir imágenes a los platos del menú, las imágenes base64 (100-300 KB cada una) llenaban rápidamente el límite de 5 MB de localStorage. Se migró todo el almacenamiento de datos de la aplicación a IndexedDB, dejando localStorage solo para datos verdaderamente pequeños como el tema visual, el token JWT y la contraseña para fallback offline.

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
- Los datos se cargan desde IndexedDB.
- El panel admin funciona en modo local (sin servidor), con advertencia al usuario.
- Los cambios quedan guardados solo en IndexedDB local. No hay sincronización automática cuando se restablece la conexión.

## 8. Requisitos del sistema

- **Servidor:** Node.js 18+ (para Railway o deploy local)
- **Cliente:** Navegador moderno (Chrome 80+, Firefox 80+, Edge 80+, Safari 14+)
- **Almacenamiento:** Mínimo 50 MB libres en el disco para IndexedDB
- **Red:** No estrictamente necesaria (funciona offline con Service Worker e IndexedDB)

## 9. Estructura del proyecto

```
├── data/              # Datos del servidor (JSON)
│   ├── auth.json      #   Hash de contraseña + secreto JWT
│   ├── config.json    #   Configuración del restaurante
│   ├── gallery.json   #   Galería de imágenes
│   ├── menu.json      #   Menú de platos
│   └── team.json      #   Equipo de trabajo
├── images/            # Imágenes SVG de los platos
├── js/                # Módulos JavaScript del frontend
│   ├── utils.js       #   Utilidades (escapeHtml, toast, compressImage, etc.)
│   ├── idb.js         #   Wrapper de IndexedDB
│   ├── api.js         #   Cliente API con JWT
│   ├── config.js      #   Configuración, tema, login/logout
│   ├── menu.js        #   Menú (CRUD, filtros, búsqueda, modal)
│   ├── gallery.js     #   Galería (CRUD, render)
│   ├── team.js        #   Equipo (CRUD, render)
│   ├── admin.js       #   Panel de administración
│   └── init.js        #   Entry point (DOMContentLoaded)
├── server/            # Backend Node.js (Express + API REST)
│   ├── index.js       #   Servidor Express (entry point)
│   ├── middleware/
│   │   └── auth.js    #   JWT + bcrypt, middleware de autenticación
│   ├── routes/
│   │   ├── helpers.js #   readJSON / writeJSON para data/*.json
│   │   ├── menu.js    #   GET /api/menu, PUT /api/menu
│   │   ├── gallery.js #   GET /api/gallery, PUT /api/gallery
│   │   ├── team.js    #   GET /api/team, PUT /api/team
│   │   ├── config.js  #   GET /api/config, PUT /api/config
│   │   └── auth.js    #   POST /api/auth/login, /api/auth/change-password
│   └── seed/
│       └── default-data.js  # Datos por defecto (menú, galería, equipo, config)
├── index.html         # Página principal
├── styles.css         # Estilos CSS completos
├── sw.js              # Service Worker (offline)
├── package.json       # Configuración de Node.js y dependencias
└── FICHA_TECNICA.md   # Este documento
```
