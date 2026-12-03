# AllySafe — Frontend Web & PWA (Módulo DAD)

Aplicación web progresiva (PWA) desarrollada en **React** y **Tailwind CSS** para la consulta de alimentos, gestión de despensa personal y control de alérgenos e intolerancias alimentarias. Se conecta mediante peticiones REST con el backend en Spring Boot.

---

## 1. Stack Tecnológico

* **Framework / Librería:** React 19 + Vite.
* **Estilos:** Tailwind CSS (`@tailwindcss/vite`) y tipografía `Inter`.
* **Enrutamiento:** React Router DOM (`BrowserRouter`, `Routes`, `Route`) con carga diferida (`React.lazy` y `Suspense`).
* **Iconografía:** `lucide-react`.
* **Persistencia en cliente:** `sessionStorage` (sesión activa) y `localStorage` (preferencias de modo oscuro y tamaño tipográfico).
* **PWA & Ayuda:** Web App Manifest (`manifest.json`), Service Worker (`sw.js`) y documentación de ayuda HTML5 generada con **HelpNDoc**.

---

## 2. Estructura del Proyecto

```text
AllySafe/
├── public/
│   ├── ayuda/html/index.html    # Sistema de ayuda WebHelp (8 temas, TOC, índice y buscador)
│   ├── icon-192.png             # Icono PWA 192x192 px
│   ├── icon-512.png             # Icono PWA 512x512 px
│   ├── manifest.json            # Manifiesto de instalabilidad PWA
│   └── sw.js                    # Service Worker (caché App Shell y soporte offline)
├── src/
│   ├── components/
│   │   ├── BuscadorFiltros.jsx  # Buscador validado, selectores y chips de filtros activos
│   │   ├── FoodResults.jsx      # Listado desplegable con icono dinámico por categoría y CRUD
│   │   └── Header.jsx           # Cabecera de navegación, enlace a ayuda y aviso offline
│   ├── context/
│   │   └── ThemeContext.jsx     # Gestión global de modo oscuro, tamaño de fuente y red
│   ├── pages/
│   │   ├── AddFood.jsx          # Formulario dual para alta (POST) y edición (PUT) de alimentos
│   │   ├── Home.jsx             # Vista principal de consulta y filtrado
│   │   ├── Login.jsx            # Inicio de sesión con validación
│   │   ├── Register.jsx         # Registro de nuevos usuarios
│   │   └── Settings.jsx         # Perfil dinámico, preferencias persistentes y cierre de sesión
│   ├── services/
│   │   └── api.js               # Cliente HTTP centralizado hacia la API REST (puerto 8080)
│   ├── App.jsx                  # Definición de rutas, Lazy Loading y fallback 404
│   └── main.jsx                 # Punto de entrada y registro del Service Worker
└── vite.config.js               # Configuración de Vite y división de bundles (manualChunks)
```

---

## 3. Mapa de Rutas

| Ruta | Componente | Función |
| :--- | :--- | :--- |
| `/` y `/login` | `Login.jsx` | Autenticación de usuarios y guardado en `sessionStorage`. |
| `/register` | `Register.jsx` | Alta de nuevos usuarios con validación en cliente. |
| `/home` | `Home.jsx` | Listado de alimentos, búsqueda validada, filtros por *chips* y borrado. |
| `/nuevo-alimento` | `AddFood.jsx` | Creación (`POST`) y edición (`PUT`) de alimentos. |
| `/ajustes` | `Settings.jsx` | Datos del usuario, modo oscuro, tamaño de fuente, listado propio y logout. |
| `/ayuda/html/index.html` | Ayuda HelpNDoc | Manual interactivo con tabla de contenidos, índice alfabético y buscador. |
| `*` | Fallback 404 | Control de errores ante rutas inexistentes. |

---

## 4. Instalación y Ejecución

### Requisitos previos
* **Node.js** v18 o superior y **npm**.
* **Backend AllySafe** activo en `http://localhost:8080`.

### Comandos
```bash
# 1. Clonar el repositorio
git clone [https://github.com/alericohdez/AllySafe-Proyecto-Interdisciplinar.git](https://github.com/alericohdez/AllySafe-Proyecto-Interdisciplinar.git)
cd AllySafe-Proyecto-Interdisciplinar/AllySafe

# 2. Instalar dependencias
npm install

# 3. Arrancar en modo desarrollo (http://localhost:5173)
npm run dev

# 4. Compilar para producción y probar PWA/Lighthouse (http://localhost:4173)
npm run build
npm run preview
```

---

## 5. Autoría
Desarrollado por **Alejandro Rico Hernández** — 2º CFGS Desarrollo de Aplicaciones Multiplataforma (IES El Rincón).