# WelcomeApp Platform

Plataforma SaaS para crear guías de bienvenida (Welcome Apps) para propiedades de alquiler vacacional.

## Características

- **Autenticación** con Supabase Auth
- **Multi-propiedad** - Gestiona múltiples propiedades desde un dashboard
- **7 idiomas** - ES, EN, PT, FR, DE, IT, NL
- **15 secciones** - Bienvenida, Check-in, WiFi, Normas, Zona, Restaurantes, etc.
- **URLs públicas** - Cada propiedad tiene su URL única `/p/tu-propiedad`
- **Markdown** - Contenido con formato fácil de editar

## Stack

- **Frontend**: Next.js 14 (App Router)
- **Estilos**: Tailwind CSS
- **Backend**: Supabase (Auth + Database)
- **Deploy**: Vercel

## Configuración

1. Clona el repositorio
2. Instala dependencias: `npm install`
3. Crea `.env.local` con tus credenciales de Supabase:

```env
NEXT_PUBLIC_SUPABASE_URL=tu_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=tu_key
```

4. Ejecuta: `npm run dev`

## Base de datos (Supabase)

La app usa la tabla `welcomeapp` existente con campos para:
- Información básica (nombre, dirección, logo, Google Maps)
- Contenido por sección en 7 idiomas
- Imágenes por sección
- Slug para URL pública

## Rutas

| Ruta | Descripción |
|------|-------------|
| `/` | Landing page |
| `/login` | Inicio de sesión |
| `/register` | Registro |
| `/dashboard` | Lista de propiedades |
| `/dashboard/new` | Crear propiedad |
| `/dashboard/[id]` | Editar propiedad |
| `/p/[slug]` | Vista pública de la Welcome App |

## Deploy en Vercel

1. Conecta el repo a Vercel
2. Añade las variables de entorno de Supabase
3. Deploy
