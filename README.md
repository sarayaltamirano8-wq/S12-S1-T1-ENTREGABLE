# SENATI Store API

API RESTful para la gestión de productos, categorías y usuarios de una tienda en línea.

## 📋 Requisitos Previos

- Node.js (v14 o superior)
- MongoDB Atlas o MongoDB local
- npm o yarn

## 🚀 Instalación

1. Clonar el repositorio:
```bash
git clone <tu-repositorio>
cd <nombre-del-proyecto>
npm install
cp .env.example .env
MONGODB_URI=mongodb+srv://<usuario>:<password>@cluster0.j1atp0b.mongodb.net/<nombre_bd>?retryWrites=true&w=majority&appName=Cluster0
JWT_SECRET=tu_clave_secreta_super_segura
PORT=3000
# Desarrollo
npm run dev

# Producción
npm start
src/
├── controllers/
│   ├── productController.js
│   ├── categoryController.js
│   └── userController.js
├── models/
│   ├── Product.js
│   ├── Category.js
│   └── User.js
├── routes/
│   ├── productRoutes.js
│   ├── categoryRoutes.js
│   └── userRoutes.js
├── middlewares/
│   └── authMiddleware.js
└── index.js
🔌 Endpoints de la API
URL Base: http://localhost:3000/api

Autenticación de Usuarios
Método	Endpoint	Descripción	Acceso
POST	/users/register	Registrar nuevo usuario	Público
POST	/users/login	Iniciar sesión	Público
GET	/users/profile	Obtener perfil	Privado
PUT	/users/profile	Actualizar perfil	Privado
GET	/users	Listar todos los usuarios	Admin
GET	/users/:id	Obtener usuario por ID	Admin
PUT	/users/:id	Actualizar usuario	Admin
DELETE	/users/:id	Eliminar usuario	Admin
POST	/users/admin	Crear usuario admin	Admin
Productos
Método	Endpoint	Descripción	Acceso
GET	/products	Listar todos los productos	Público
GET	/products/:id	Obtener producto por ID	Público
POST	/products	Crear nuevo producto	Admin
PUT	/products/:id	Actualizar producto	Admin
DELETE	/products/:id	Eliminar producto (soft delete)	Admin
Categorías
Método	Endpoint	Descripción	Acceso
GET	/categories	Listar todas las categorías	Público
GET	/categories/:id	Obtener categoría por ID	Público
POST	/categories	Crear nueva categoría	Admin
PUT	/categories/:id	Actualizar categoría	Admin
DELETE	/categories/:id	Eliminar categoría	Admin

📝 Ejemplos de Uso
1. Registrar Usuario
Request:

http
POST /api/users/register
Content-Type: application/json

{
  "name": "Juan Pérez",
  "email": "juan@example.com",
  "password": "123456"
}
Response:

json
{
  "success": true,
  "data": {
    "_id": "67a3b5c8d9e2f1a2b3c4d5e6",
    "name": "Juan Pérez",
    "email": "juan@example.com",
    "role": "user",
    "token": "eyJhbGciOiJIUzI1NiIs..."
  }
}
2. Iniciar Sesión
Request:

http
POST /api/users/login
Content-Type: application/json

{
  "email": "juan@example.com",
  "password": "123456"
}
Response:

json
{
  "success": true,
  "data": {
    "_id": "67a3b5c8d9e2f1a2b3c4d5e6",
    "name": "Juan Pérez",
    "email": "juan@example.com",
    "role": "user",
    "token": "eyJhbGciOiJIUzI1NiIs..."
  }
}
3. Obtener Perfil (Requiere Token)
Request:

http
GET /api/users/profile
Authorization: Bearer <token>
Response:

json
{
  "success": true,
  "data": {
    "_id": "67a3b5c8d9e2f1a2b3c4d5e6",
    "name": "Juan Pérez",
    "email": "juan@example.com",
    "role": "user",
    "createdAt": "2024-01-15T00:00:00.000Z",
    "updatedAt": "2024-01-15T00:00:00.000Z"
  }
}
4. Crear Categoría (Requiere Token Admin)
Request:

http
POST /api/categories
Authorization: Bearer <token_admin>
Content-Type: application/json

{
  "name": "Electrónicos",
  "description": "Productos electrónicos",
  "icon": "📱"
}
Response:

json
{
  "success": true,
  "data": {
    "_id": "69f90c6606c8d720a1ac3fe2",
    "name": "Electrónicos",
    "description": "Productos electrónicos",
    "icon": "📱",
    "createdAt": "2024-01-15T00:00:00.000Z",
    "updatedAt": "2024-01-15T00:00:00.000Z"
  }
}
5. Listar Categorías (Público)
Request:

http
GET /api/categories
Response:

json
{
  "success": true,
  "count": 1,
  "data": [
    {
      "_id": "69f90c6606c8d720a1ac3fe2",
      "name": "Electrónicos",
      "description": "Productos electrónicos",
      "icon": "📱"
    }
  ]
}
6. Crear Producto (Requiere Token Admin)
Request:

http
POST /api/products
Authorization: Bearer <token_admin>
Content-Type: application/json

{
  "name": "Laptop Gaming",
  "description": "Laptop de alta gama para juegos",
  "price": 1500.99,
  "stock": 10,
  "category": "69f90c6606c8d720a1ac3fe2",
  "imageUrl": "https://ejemplo.com/laptop.jpg"
}
Response:

json
{
  "success": true,
  "data": {
    "_id": "67a3b5c8d9e2f1a2b3c4d5e7",
    "name": "Laptop Gaming",
    "description": "Laptop de alta gama para juegos",
    "price": 1500.99,
    "stock": 10,
    "category": "69f90c6606c8d720a1ac3fe2",
    "imageUrl": "https://ejemplo.com/laptop.jpg",
    "isActive": true,
    "createdAt": "2024-01-15T00:00:00.000Z",
    "updatedAt": "2024-01-15T00:00:00.000Z"
  }
}
7. Listar Productos con Filtros (Público)
Request:

http
GET /api/products?category=69f90c6606c8d720a1ac3fe2&minPrice=100&maxPrice=2000&search=laptop
Response:

json
{
  "success": true,
  "count": 1,
  "data": [
    {
      "_id": "67a3b5c8d9e2f1a2b3c4d5e7",
      "name": "Laptop Gaming",
      "description": "Laptop de alta gama para juegos",
      "price": 1500.99,
      "stock": 10,
      "category": {
        "_id": "69f90c6606c8d720a1ac3fe2",
        "name": "Electrónicos",
        "icon": "📱"
      },
      "imageUrl": "https://ejemplo.com/laptop.jpg",
      "isActive": true
    }
  ]
}
8. Obtener Producto por ID (Público)
Request:

http
GET /api/products/67a3b5c8d9e2f1a2b3c4d5e7
Response:

json
{
  "success": true,
  "data": {
    "_id": "67a3b5c8d9e2f1a2b3c4d5e7",
    "name": "Laptop Gaming",
    "description": "Laptop de alta gama para juegos",
    "price": 1500.99,
    "stock": 10,
    "category": {
      "_id": "69f90c6606c8d720a1ac3fe2",
      "name": "Electrónicos",
      "icon": "📱"
    },
    "imageUrl": "https://ejemplo.com/laptop.jpg",
    "isActive": true
  }
}
9. Actualizar Producto (Requiere Token Admin)
Request:

http
PUT /api/products/67a3b5c8d9e2f1a2b3c4d5e7
Authorization: Bearer <token_admin>
Content-Type: application/json

{
  "price": 1299.99,
  "stock": 25
}
Response:

json
{
  "success": true,
  "data": {
    "_id": "67a3b5c8d9e2f1a2b3c4d5e7",
    "name": "Laptop Gaming",
    "description": "Laptop de alta gama para juegos",
    "price": 1299.99,
    "stock": 25,
    "category": "69f90c6606c8d720a1ac3fe2",
    "imageUrl": "https://ejemplo.com/laptop.jpg",
    "isActive": true
  }
}
10. Eliminar Producto (Soft Delete - Requiere Token Admin)
Request:

http
DELETE /api/products/67a3b5c8d9e2f1a2b3c4d5e7
Authorization: Bearer <token_admin>
Response:

json
{
  "success": true,
  "message": "Producto eliminado correctamente"
}
🔧 Filtros Disponibles en Productos
Parámetro	Tipo	Descripción
category	ObjectId	Filtrar por ID de categoría
minPrice	Number	Precio mínimo
maxPrice	Number	Precio máximo
search	String	Búsqueda por nombre del producto
📦 Modelos de Datos
Usuario (User)
json
{
  "name": "String (requerido)",
  "email": "String (requerido, único)",
  "password": "String (requerido)",
  "role": "String (enum: user, admin) - default: user"
}
Categoría (Category)
json
{
  "name": "String (requerido, único)",
  "description": "String",
  "icon": "String"
}
Producto (Product)
json
{
  "name": "String (requerido)",
  "description": "String (requerido)",
  "price": "Number (requerido, mínimo 0)",
  "stock": "Number (requerido, mínimo 0, default: 0)",
  "category": "ObjectId (requerido, referencia a Category)",
  "imageUrl": "String (default: placeholder)",
  "isActive": "Boolean (default: true)"
}
⚠️ Códigos de Estado HTTP
Código	Descripción
200	OK - Petición exitosa
201	Created - Recurso creado exitosamente
400	Bad Request - Error en los datos enviados
401	Unauthorized - Token no válido o no proporcionado
403	Forbidden - No tiene permisos para acceder
404	Not Found - Recurso no encontrado
500	Internal Server Error - Error del servidor
🛡️ Autenticación
Para endpoints protegidos, incluir el token JWT en el header:

text
Authorization: Bearer <tu_token_jwt>
El token se obtiene al registrarse o iniciar sesión y tiene una duración de 30 días.

👨‍💻 Tecnologías Utilizadas
Node.js - Entorno de ejecución

Express.js - Framework web

MongoDB - Base de datos NoSQL

Mongoose - ODM para MongoDB

JWT - Autenticación basada en tokens

bcryptjs - Encriptación de contraseñas

CORS - Middleware para permitir peticiones cross-origin

📄 Licencia
MIT

👨‍🏫 Autor
Desarrollado para SENATI - Seminario de Complementación II

🆘 Soporte
Para reportar errores o sugerir mejoras, por favor abrir un issue en el repositorio.

text

Este documento está completo y listo para copiar y pegar directamente en tu archivo `README.md`. Incluye toda la documentación necesaria para usar tu API.
