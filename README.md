# 🚧 StreetFix

**StreetFix** es una aplicación móvil Full-Stack desarrollada con **React Native y Expo** para reportar, visualizar y monitorear baches en tiempo real, con alertas de proximidad por GPS y mapas compartidos entre usuarios.

---

## ✨ Características principales

* **Mapa interactivo en tiempo real:** Visualización de baches reportados mediante `react-native-maps` con filtrado entre reportes propios y compartidos.
* **Alerta de proximidad vial (≤ 100 m):** Monitoreo continuo de ubicación (`watchPositionAsync`) con cálculo geográfico (fórmula de Haversine) que dispara una advertencia visual y vibración al acercarse a un bache activo.
* **Reportes con evidencia fotográfica:** Captura desde cámara o galería (`expo-image-picker`), subida optimizada a **Cloudinary** y georreferenciación automática.
* **Gestión de estado de reportes:** Seguimiento del ciclo de vida de cada reporte (`pending`, `in_review`, `resolved`) con control de permisos exclusivo para el autor.
* **Mapas compartidos (Red comunitaria):** Conexión entre usuarios mediante código único (`user.id`) para visualizar los reportes de familiares o amigos en el mismo mapa.
* **Autenticación y API blindada:** Inicio de sesión con Google SSO mediante **Clerk** y verificación de tokens JWT en el servidor (`@clerk/backend`) en cada endpoint.

---

## 📱 Capturas de pantalla

| Inicio de sesión | Mis reportes | Alerta de proximidad | Crear reporte | Mapas compartidos |
| :---: | :---: | :---: | :---: | :---: |
| <img src="./screenshots/streetfix-1.png" width="160" alt="Login StreetFix" /> | <img src="./screenshots/streetfix-2.png" width="160" alt="Reportes creados" /> | <img src="./screenshots/streetfix-3.png" width="160" alt="Alerta a 100 metros" /> | <img src="./screenshots/streetfix-4.png" width="160" alt="Formulario de reporte" /> | <img src="./screenshots/streetfix-5.png" width="160" alt="Perfil y amigos" /> |


## 🛠️ Stack Tecnológico

* **Frontend Móvil:** Expo (SDK 58), React Native, TypeScript, Expo Router (`NativeTabs`), NativeWind v4 (Tailwind CSS), React Native Reanimated.
* **Estado Global:** Zustand.
* **Backend & API:** Expo API Routes desplegadas en EAS Hosting.
* **Base de Datos & ORM:** PostgreSQL serverless en **Neon** + **Drizzle ORM**.
* **Autenticación & Almacenamiento:** Clerk (Google SSO + verificación JWT) y Cloudinary.
* **Testing:** Jest (`jest-expo`).

---

## 📁 Estructura del proyecto

```text
src/
├── app/
│   ├── (auth)/              # Pantalla de inicio de sesión con animación en Reanimated
│   ├── (tabs)/              # Navegación principal (Mapa, Reportar, Mis Reportes, Perfil)
│   ├── report/[id].tsx      # Detalle, cambio de estado y eliminación de reporte
│   └── api/
│       ├── reports/         # Endpoints REST protegidos (GET, POST, PATCH, DELETE)
│       └── share/           # Endpoints para vincular/desvincular mapas compartidos
├── components/              # Componentes modulares (mapa, alertas, tarjetas, perfil)
├── hooks/                   # Hooks personalizados (useUserLocation, useSocialAuth)
├── lib/
│   ├── server/              # Esquema de Drizzle ORM y acciones de base de datos
│   ├── server-auth.ts       # Middleware de verificación de JWT de Clerk
│   ├── cloudinary.ts        # Carga de imágenes a Cloudinary
│   └── geo.ts               # Cálculo de distancia entre coordenadas (Haversine)
└── store/
    ├── reports-store.ts     # Store global en Zustand
    └── __tests__/           # Pruebas unitarias con Jest
```

---

## 🚀 Cómo probar el proyecto localmente

### 1. Clonar e instalar dependencias
```bash
git clone https://github.com/Cris-Dev-T/streetfix.git
cd streetfix
pnpm install
```

### 2. Configurar variables de entorno
Crea un archivo `.env` en la raíz del proyecto con las siguientes variables:

```env
# Públicas (cliente móvil)
EXPO_PUBLIC_CLERK_PUBLISHABLE_KEY=pk_test_...
EXPO_PUBLIC_GOOGLE_MAPS_API_KEY=AIza...
EXPO_PUBLIC_CLOUDINARY_CLOUD_NAME=tu_cloud_name
EXPO_PUBLIC_CLOUDINARY_UPLOAD_PRESET=tu_upload_preset

# Privadas (servidor / API Routes)
CLERK_SECRET_KEY=sk_test_...
DATABASE_URL=postgresql://usuario:password@host.neon.tech/neondb?sslmode=require
```

### 3. Ejecutar pruebas unitarias
```bash
pnpm test
```

### 4. Iniciar en modo desarrollo (Android)
> **Nota:** Debido a las librerías nativas (`react-native-maps`, `@clerk/expo`), se requiere un Development Build.

```bash
npx expo run:android
```

---

## 🔐 Seguridad en API Routes

Todas las rutas bajo `/api/*` validan el encabezado `Authorization: Bearer <token>` mediante `@clerk/backend`. El servidor extrae el `userId` directamente del token verificado para garantizar que:
* Ningún cliente pueda suplantar la identidad de otro usuario al crear reportes o conexiones.
* Solo el autor original de un reporte pueda modificar su estado o eliminarlo (`403 Forbidden` en caso contrario).
