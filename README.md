# Login OAuth 2.0 con Google - React Vanilla

Implementación simple de autenticación con Google usando React vanilla (sin build tools).

## Configuración

### 1. Obtener Client ID de Google

1. Ve a [Google Cloud Console](https://console.cloud.google.com/)
2. Crea un nuevo proyecto o selecciona uno existente
3. Habilita la API de Google+ 
4. Ve a "Credenciales" → "Crear credenciales" → "ID de cliente de OAuth 2.0"
5. Configura la pantalla de consentimiento
6. En "Orígenes de JavaScript autorizados" agrega:
   - `http://localhost:8000` (para desarrollo local)
   - Tu dominio de producción
7. Copia el Client ID

### 2. Configurar la aplicación

Abre `app.js` y reemplaza:
```javascript
const GOOGLE_CLIENT_ID = 'TU_CLIENT_ID_AQUI.apps.googleusercontent.com';
```

### 3. Configurar orígenes autorizados

**IMPORTANTE:** En Google Cloud Console, en "Orígenes de JavaScript autorizados" debes agregar:
- `http://localhost:8000` (exactamente así, sin 127.0.0.1)
- O usa `http://localhost:3000` si prefieres ese puerto

**NO uses `127.0.0.1`** - Google OAuth requiere `localhost` para desarrollo.

### 4. Ejecutar la aplicación

Necesitas un servidor HTTP. Opciones:

**Python:**
```bash
python -m http.server 8000
```

**Node.js (http-server):**
```bash
npx http-server -p 8000
```

**PHP:**
```bash
php -S localhost:8000
```

Luego abre: `http://localhost:8000`

## Características

- ✅ Login con Google OAuth 2.0
- ✅ React vanilla (sin npm, webpack, etc.)
- ✅ Muestra información del usuario (nombre, email, foto)
- ✅ Cerrar sesión
- ✅ Diseño responsive

## Datos del usuario disponibles

El token JWT decodificado incluye:
- `name`: Nombre completo
- `email`: Correo electrónico
- `picture`: URL de la foto de perfil
- `sub`: ID único del usuario
- `email_verified`: Si el email está verificado
