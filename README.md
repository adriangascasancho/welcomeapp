# Welcome Guide

Aplicación web estática para crear guías de bienvenida de propiedades de alquiler vacacional.

## Características

- **100% estática** - Funciona en GitHub Pages sin backend
- **Multi-idioma** - Soporte para ES, EN, PT, FR, DE, IT, NL
- **Fácil configuración** - Edita un solo archivo JSON
- **Diseño premium** - Interfaz moderna y responsive
- **Secciones completas** - Bienvenida, WiFi, Normas, Contacto, Emergencias, etc.

## Cómo usar

### 1. Clonar o descargar

```bash
git clone https://github.com/tu-usuario/welcomeapp.git
cd welcomeapp
```

### 2. Configurar tu propiedad

Edita el archivo `data/property.json` con la información de tu propiedad:

```json
{
  "property": {
    "name": "Nombre de tu propiedad",
    "address": "Dirección completa",
    "logo": "URL de tu logo (opcional)",
    "googleMaps": "URL de Google Maps",
    "coverImage": "URL de imagen de portada"
  },
  "sections": {
    "welcome": {
      "ES": "# Bienvenido\n\nTu mensaje de bienvenida en español...",
      "EN": "# Welcome\n\nYour welcome message in English...",
      "image": "URL de imagen para esta sección"
    }
    // ... más secciones
  }
}
```

### 3. Desplegar en GitHub Pages

1. Sube el proyecto a tu repositorio de GitHub
2. Ve a Settings > Pages
3. Selecciona la rama `main` y carpeta `/ (root)`
4. Tu guía estará disponible en `https://tu-usuario.github.io/welcomeapp/`

## Estructura del proyecto

```
welcomeapp/
├── index.html          # Página principal
├── css/
│   └── styles.css      # Estilos
├── js/
│   └── app.js          # Lógica de la aplicación
├── data/
│   └── property.json   # Configuración de tu propiedad
├── assets/             # Carpeta para imágenes locales
└── README.md
```

## Secciones disponibles

| Clave | Descripción |
|-------|-------------|
| `welcome` | Mensaje de bienvenida |
| `arrival` | Instrucciones de llegada |
| `essential` | Información de la propiedad |
| `before` | Antes de irte (check-out) |
| `wifi` | Datos de WiFi |
| `safety` | Normas de la casa |
| `area` | Información de la zona |
| `transport` | Transporte |
| `contact` | Contacto del propietario |
| `emergency` | Números de emergencia |
| `kids` | Información para niños |
| `parking` | Aparcamiento |

## Formato del contenido

El contenido usa **Markdown**, por lo que puedes usar:

- `# Título` para títulos
- `## Subtítulo` para subtítulos
- `**negrita**` para texto en negrita
- `- elemento` para listas
- `[texto](url)` para enlaces

## Subsecciones de la zona

En `areaSubs` puedes añadir información de:

- `outdoor` - Actividades al aire libre
- `food` - Restaurantes
- `shops` - Tiendas
- `spa` - Spa y bienestar
- `transport` - Transporte público
- `parkings` - Parkings cercanos
- `gear` - Equipamiento y material

## Personalización avanzada

### Añadir idiomas

Edita `js/app.js` y añade el nuevo idioma en el objeto `LANGS`.

### Cambiar colores

Edita las variables CSS en `css/styles.css`:

```css
:root {
  --brand: #d4af37;        /* Color principal (dorado) */
  --brand-dark: #b8941f;   /* Color principal oscuro */
  --bg: #f5f5f5;           /* Fondo */
  --card: #1a1a1a;         /* Color de cards */
}
```

## Licencia

MIT - Usa este proyecto libremente para tus propiedades.
