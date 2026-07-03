# Mi API — Express + MongoDB + JWT

API REST con:
- Conexión a MongoDB (Mongoose).
- CRUD completo sobre una colección `items` (puedes renombrarla a lo que necesites).
- Registro y login guardados en la colección `users`.
- Protección de rutas: **todo `/api/items` requiere estar logueado** (token JWT).

## 1. Instalación

```bash
cd mi-api
npm install
```

## 2. Configurar variables de entorno

Copia el archivo de ejemplo y complétalo:

```bash
cp .env.example .env
```

Edita `.env`:

```
PORT=3000
MONGODB_URI=mongodb://127.0.0.1:27017/mi-api
JWT_SECRET=un-secreto-largo-y-aleatorio
JWT_EXPIRES_IN=1d
```

Si usas MongoDB Atlas, `MONGODB_URI` sería algo como:
`mongodb+srv://usuario:password@cluster.mongodb.net/mi-api`

## 3. Ejecutar

```bash
npm run dev   # con nodemon (recarga automática)
# o
npm start     # producción
```

## 4. Endpoints

### Auth (públicos)

**Registrar usuario**
```
POST /api/auth/register
Content-Type: application/json

{
  "nombre": "Juan Pérez",
  "email": "juan@correo.com",
  "password": "123456"
}
```
Respuesta: usuario creado + `token`.

**Login**
```
POST /api/auth/login
Content-Type: application/json

{
  "email": "juan@correo.com",
  "password": "123456"
}
```
Respuesta: usuario + `token`.

### Items (protegidos — requieren token)

Debes enviar el token en el header:
```
Authorization: Bearer <token>
```

| Método | Ruta            | Descripción            |
|--------|-----------------|-------------------------|
| POST   | /api/items      | Crear item              |
| GET    | /api/items      | Listar todos los items  |
| GET    | /api/items/:id  | Obtener un item         |
| PUT    | /api/items/:id  | Actualizar un item      |
| DELETE | /api/items/:id  | Eliminar un item        |

Ejemplo (crear item):
```
POST /api/items
Authorization: Bearer eyJhbGciOi...
Content-Type: application/json

{
  "nombre": "Laptop",
  "descripcion": "Laptop 16GB RAM",
  "precio": 1200
}
```

Si no envías el token, o es inválido/expirado, la API responde `401`.

## 5. Estructura del proyecto

```
mi-api/
├── config/
│   └── db.js          # conexión a MongoDB
├── models/
│   ├── User.js         # colección "users"
│   └── Item.js          # colección "items" (CRUD de ejemplo)
├── middleware/
│   └── auth.js          # verifica el JWT
├── routes/
│   ├── auth.js           # /register y /login
│   └── items.js           # CRUD protegido
├── server.js
├── package.json
└── .env.example
```

## 6. Personalizar

Para adaptar el CRUD a tu colección real:
1. Edita `models/Item.js` con los campos que necesites (o crea un modelo nuevo).
2. Duplica `routes/items.js` cambiando el modelo importado y el prefijo de ruta en `server.js`.
3. Repite el patrón `router.use(auth)` al inicio del archivo de rutas para protegerlas.
