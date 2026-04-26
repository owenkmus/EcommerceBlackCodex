# Plataforma E-commerce Avanzada 🚀
## By Black Codex Chris (ecommerce-platform)

Esta es una plataforma de e-commerce profesional construida con una arquitectura moderna, diseñada para manejar miles de transacciones con un rendimiento óptimo.

![Next.js](https://img.shields.io/badge/Next.js-15-black?style=for-the-badge&logo=next.js)
![Node.js](https://img.shields.io/badge/Node.js-LTS-green?style=for-the-badge&logo=node.js)
![MongoDB](https://img.shields.io/badge/MongoDB-Latest-white?style=for-the-badge&logo=mongodb)
![Stripe](https://img.shields.io/badge/Stripe-Payments-blue?style=for-the-badge&logo=stripe)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?style=for-the-badge&logo=typescript)

## 📸 Capturas de Pantalla (Placeholders)
- **Home**: [Visualización de productos destacados y categorías con diseño premium]
- **Catálogo**: [Filtros avanzados y búsqueda en tiempo real con skeletons de carga]
- **Admin Dashboard**: [Métricas en tiempo real y gestión completa de inventario]

## ✨ Características Principales
- 🛍️ **Tienda Completa**: Catálogo con filtros por categoría, rango de precio y búsqueda.
- 🛒 **Carrito Persistente**: Gestionado con Zustand y sincronizado con localStorage.
- 💳 **Pagos con Stripe**: Integración completa con modo de prueba y webhooks.
- 🔐 **Autenticación JWT**: Sistema seguro de login y registro con validación Zod.
- 📊 **Panel de Administración**: Dashboard con métricas de ventas, órdenes y CRUD de productos.
- 🌓 **Modo Oscuro**: Interfaz adaptativa con Tailwind CSS.
- ⚡ **Alto Rendimiento**: Optimización con Next.js App Router y Server Components.

## 🛠️ Instalación Paso a Paso

1. **Clonar el repositorio:**
   ```bash
   git clone https://github.com/black-codex-chris/ecommerce-platform.git
   cd ecommerce-platform
   ```

2. **Instalar dependencias:**
   ```bash
   npm install
   ```

3. **Configurar variables de entorno:**
   Copia el archivo `.env.example` a `.env.local` y rellena los valores:
   ```bash
   cp .env.example .env.local
   ```

4. **Poblar la base de datos (Seed):**
   Asegúrate de tener MongoDB corriendo localmente o una URI válida.
   ```bash
   npm run seed
   ```

5. **Iniciar en modo desarrollo:**
   ```bash
   npm run dev
   ```

## 📂 Estructura del Proyecto
```text
ecommerce-platform/
├── src/
│   ├── app/           # Rutas y API (App Router)
│   ├── components/    # Componentes UI y Admin
│   ├── lib/           # Utilidades y Configuraciones
│   ├── models/        # Modelos de Mongoose
│   ├── store/         # Estado Global (Zustand)
│   └── seed/          # Script de datos mock
└── ...
```

## 🧠 Decisiones Técnicas
- **Next.js 15**: Elegido por su capacidad de renderizado híbrido y optimización SEO nativa.
- **Microservicios (Simulados)**: La arquitectura está preparada para separar el backend si el tráfico lo requiere.
- **Stripe**: Estándar de la industria para pagos seguros y escalables.
- **MongoDB**: Flexibilidad total para el catálogo de productos y documentos de órdenes.

## 📄 Licencia
Este proyecto está bajo la Licencia MIT.
