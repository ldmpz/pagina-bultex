# BULTEX - Uniformes Industriales

Sistema web profesional para BULTEX, empresa especializada en uniformes industriales de alta calidad.

## 🚀 Estado Actual del Proyecto

✅ **MVP Funcional Completado**

### Implementado
- ✅ Diseño profesional con design system completo
- ✅ Sitio público con páginas: Home, Nosotros, Catálogo, Contacto
- ✅ Base de datos Supabase con RLS configurado
- ✅ Integración WhatsApp y Mercado Libre
- ✅ Formulario de contacto funcional
- ✅ Componentes UI reutilizables
- ✅ Estructura de panel admin básica

### En Desarrollo
- 🚧 Panel administrativo completo (CRUD productos, categorías, mensajes)
- 🚧 Sistema de autenticación admin
- 🚧 Gestión de imágenes

## 📋 Instalación Rápida

```bash
# 1. Instalar dependencias
npm install

# 2. Configurar variables de entorno
cp .env.local.example .env.local
# Edita .env.local con tus credenciales de Supabase

# 3. Configurar base de datos
# Ejecuta supabase/schema.sql en tu proyecto Supabase

# 4. Iniciar desarrollo
npm run dev
```

Visita `http://localhost:3000`

## 🛠️ Stack Tecnológico

- Next.js 15 (App Router) + TypeScript
- Supabase (PostgreSQL + Auth)
- CSS Modules
- Framer Motion
- Zod + React Hook Form

## 📁 Estructura

```
src/
├── app/              # Páginas y rutas
├── components/       # Componentes reutilizables
├── lib/              # Utilidades y configuración
└── types/            # Tipos TypeScript
```

Ver README completo del proyecto en el repositorio para más detalles.

## 🚀 Deploy en Vercel

1. Conecta tu repo a Vercel
2. Configura variables de entorno
3. Deploy automático activado

## 📞 Contacto

Email: contacto@bultex.com.mx

---

**Desarrollado para BULTEX - Uniformes Industriales**
