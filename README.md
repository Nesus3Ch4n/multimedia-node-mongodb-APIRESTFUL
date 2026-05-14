# API RESTful - Gestión de Contenido Multimedia

API RESTful desarrollada con **Node.js**, **Express** y **MongoDB Atlas** para la gestión de una plataforma de contenido multimedia. Proyecto académico del curso **Base de Datos Multimedia (213024)** de la UNAD.

---

## 📋 Tabla de Contenidos

- [Descripción del Proyecto](#-descripción-del-proyecto)
- [Tecnologías](#-tecnologías)
- [Estructura del Proyecto](#-estructura-del-proyecto)
- [Instalación y Configuración](#-instalación-y-configuración)
- [Endpoints de la API](#-endpoints-de-la-api)
- [Modelos de Datos](#-modelos-de-datos)
- [Validaciones](#-validaciones)
- [Seguridad](#-seguridad)
- [Pruebas con Postman / Insomnia](#-pruebas-con-postman--insomnia)


---

## 🎯 Descripción del Proyecto

Plataforma digital para la gestión, organización y publicación de contenido multimedia. Los usuarios pueden registrarse, subir recursos multimedia (video, audio, imagen, texto), organizarlos en colecciones temáticas e interactuar mediante likes, comentarios y acciones de compartir.

### Funcionalidades principales

- Registro y autenticación de usuarios con roles (admin, editor, usuario)
- Subida y gestión de contenido multimedia con metadatos
- Organización de contenido en colecciones personalizadas
- Sistema de interacciones (likes, dislikes, compartir, guardar, reproducir)
- Comentarios con soporte de hilos (respuestas)
- Configuraciones dinámicas del sistema

---

## 🛠 Tecnologías

| Tecnología | Versión | Propósito |
|------------|---------|-----------|
| Node.js | 22.x | Entorno de ejecución |
| Express | 5.x | Framework web |
| MongoDB Atlas | 8.0 | Base de datos NoSQL en la nube |
| Mongoose | 9.x | ODM para modelado de datos |
| Postman / Insomnia | - | Cliente HTTP para pruebas |
| DBeaver | - | Cliente gráfico MongoDB |

---

## 📁 Estructura del Proyecto

```
api-multimedia/
├── server.js                      # Punto de entrada del servidor
├── .env                           # Variables de entorno (no incluir en git)
├── .gitignore
├── package.json
├── src/
│   ├── config/
│   │   └── db.js                  # Conexión a MongoDB Atlas
│   ├── models/
│   │   ├── Usuario.js             # Modelo de usuarios
│   │   ├── Contenido.js           # Modelo de contenido multimedia
│   │   ├── Coleccion.js           # Modelo de colecciones
│   │   ├── Interaccion.js         # Modelo de interacciones
│   │   ├── Comentario.js          # Modelo de comentarios
│   │   └── Configuracion.js       # Modelo de configuraciones
│   ├── controllers/               # Lógica de negocio (CRUD)
│   │   ├── usuarioController.js
│   │   ├── contenidoController.js
│   │   ├── coleccionController.js
│   │   ├── interaccionController.js
│   │   ├── comentarioController.js
│   │   └── configuracionController.js
│   ├── routes/                    # Definición de rutas REST
│   │   ├── usuarios.js
│   │   ├── contenidos.js
│   │   ├── colecciones.js
│   │   ├── interacciones.js
│   │   ├── comentarios.js
│   │   └── configuraciones.js
│   └── middleware/
│       └── errorHandler.js        # Manejo centralizado de errores
├── postman/
│   └── Postman_Collection.json    # Colección para pruebas CRUD
├── insomnia/
│   └── Insomnia_Collection.json   # Colección alternativa para Insomnia
├── Guion_Video_Fase5.md           # Guion para video colaborativo
├── Diapositivas_Fase5.md          # Contenido para presentación
└── Fase5_BDM_Equipo6_InformeFinal.docx  # Informe técnico final
```

---

## ⚙ Instalación y Configuración

### Prerrequisitos

- Node.js v18+ instalado
- Cuenta gratuita en [MongoDB Atlas](https://cloud.mongodb.com)
- Postman o Insomnia (opcional)

### Pasos

```bash
# 1. Clonar el repositorio
git clone https://github.com/tu-usuario/api-multimedia.git
cd api-multimedia

# 2. Instalar dependencias
npm install

# 3. Configurar variables de entorno
#    Editar el archivo .env con la URI de MongoDB Atlas:
#    MONGODB_URI=mongodb+srv://usuario:contraseña@cluster0.xxxxx.mongodb.net/multimedia_db?retryWrites=true&w=majority
#    PORT=5000

# 4. Iniciar el servidor en modo desarrollo
npm run dev

# 5. El servidor se ejecutará en http://localhost:5000
```

### Comandos disponibles

| Comando | Descripción |
|---------|-------------|
| `npm start` | Inicia el servidor en producción |
| `npm run dev` | Inicia con nodemon (recarga automática) |

---

## 🔌 Endpoints de la API

### Usuarios

| Método | Endpoint | Descripción | Códigos HTTP |
|--------|----------|-------------|--------------|
| `GET` | `/api/usuarios` | Listar todos los usuarios | 200 |
| `GET` | `/api/usuarios/:id` | Obtener usuario por ID | 200, 404 |
| `POST` | `/api/usuarios` | Crear nuevo usuario | 201, 500 |
| `PUT` | `/api/usuarios/:id` | Actualizar usuario | 200, 404 |
| `DELETE` | `/api/usuarios/:id` | Eliminar usuario | 200, 404 |

### Contenido Multimedia

| Método | Endpoint | Descripción |
|--------|----------|-------------|
| `GET` | `/api/contenidos` | Listar todo el contenido |
| `GET` | `/api/contenidos/:id` | Obtener contenido por ID |
| `POST` | `/api/contenidos` | Crear nuevo contenido |
| `PUT` | `/api/contenidos/:id` | Actualizar contenido |
| `DELETE` | `/api/contenidos/:id` | Eliminar contenido |

### Colecciones

| Método | Endpoint | Descripción |
|--------|----------|-------------|
| `GET` | `/api/colecciones` | Listar todas las colecciones |
| `GET` | `/api/colecciones/:id` | Obtener colección por ID |
| `POST` | `/api/colecciones` | Crear nueva colección |
| `PUT` | `/api/colecciones/:id` | Actualizar colección |
| `DELETE` | `/api/colecciones/:id` | Eliminar colección |

### Interacciones

| Método | Endpoint | Descripción |
|--------|----------|-------------|
| `GET` | `/api/interacciones` | Listar todas las interacciones |
| `GET` | `/api/interacciones/:id` | Obtener interacción por ID |
| `POST` | `/api/interacciones` | Crear interacción (like/dislike/compartir/guardar/reproducir) |
| `DELETE` | `/api/interacciones/:id` | Eliminar interacción |

### Comentarios

| Método | Endpoint | Descripción |
|--------|----------|-------------|
| `GET` | `/api/comentarios` | Listar todos los comentarios |
| `GET` | `/api/comentarios/:id` | Obtener comentario por ID |
| `POST` | `/api/comentarios` | Crear nuevo comentario |
| `PUT` | `/api/comentarios/:id` | Actualizar comentario |
| `DELETE` | `/api/comentarios/:id` | Eliminar comentario |

### Configuraciones

| Método | Endpoint | Descripción |
|--------|----------|-------------|
| `GET` | `/api/configuraciones` | Listar configuraciones |
| `GET` | `/api/configuraciones/:id` | Obtener configuración por ID |
| `POST` | `/api/configuraciones` | Crear nueva configuración |
| `PUT` | `/api/configuraciones/:id` | Actualizar configuración |
| `DELETE` | `/api/configuraciones/:id` | Eliminar configuración |

---

## 📦 Modelos de Datos

### Usuario
```json
{
  "nombre": "Juan Pérez",
  "email": "juan@example.com",
  "rol": "editor",
  "preferencias": {
    "idioma": "es",
    "tamanoLetra": "medio",
    "modoInterfaz": "claro"
  }
}
```

### Contenido Multimedia
```json
{
  "titulo": "Video Tutorial MongoDB",
  "tipo": "video",
  "etiqueta": ["tutorial", "mongodb"],
  "formato": "mp4",
  "tamanio": 204800,
  "url": "https://ejemplo.com/video.mp4",
  "usuario": "ID_DEL_USUARIO"
}
```

### Colección
```json
{
  "titulo": "Mis Favoritos",
  "descripcion": "Contenidos favoritos del usuario",
  "usuario": "ID_DEL_USUARIO",
  "contenidos": ["ID_CONTENIDO_1", "ID_CONTENIDO_2"]
}
```

### Interacción
```json
{
  "usuario": "ID_DEL_USUARIO",
  "contenido": "ID_DEL_CONTENIDO",
  "tipo": "like"
}
```

### Comentario
```json
{
  "texto": "Excelente contenido, muy útil",
  "usuario": "ID_DEL_USUARIO",
  "contenido": "ID_DEL_CONTENIDO",
  "respondeA": null
}
```

### Configuración
```json
{
  "clave": "limite_carga_mb",
  "valor": 100,
  "descripcion": "Límite máximo de carga en MB"
}
```

---

## ✅ Validaciones

Todas las validaciones se implementan a nivel de esquema con Mongoose:

| Modelo | Validaciones |
|--------|-------------|
| Usuario | nombre requerido (3-80 chars), email único con formato, rol enum |
| Contenido | título requerido (2-120 chars), tipo enum, formato requerido, URL opcional |
| Colección | título requerido (2-100 chars), descripción máx 300 chars |
| Interacción | usuario y contenido requeridos, tipo enum |
| Comentario | texto requerido (1-500 chars), usuario y contenido requeridos |
| Configuración | clave única y requerida, valor requerido |

---

## 🔒 Seguridad

- **Variables de entorno**: credenciales de MongoDB protegidas en archivo `.env` (excluido del repositorio vía `.gitignore`)
- **CORS**: middleware que permite peticiones desde múltiples orígenes
- **Manejo centralizado de errores**: middleware global que captura excepciones y responde con códigos HTTP y mensajes JSON consistentes
- **try/catch**: todos los controladores asíncronos manejan errores mediante try/catch + next()

---

## 🧪 Pruebas con Postman / Insomnia

1. Importar la colección desde:
   - `postman/Postman_Collection.json` (para Postman)
   - `insomnia/Insomnia_Collection.json` (para Insomnia)
2. Configurar la variable `base_url` como `http://localhost:5000`
3. Ejecutar las peticiones en orden (primero POST para crear datos, luego GET, PUT, DELETE)

### Escenarios de prueba incluidos
- CRUD completo para cada colección
- Códigos HTTP: 200 (éxito), 201 (creación), 404 (no encontrado), 500 (error de validación)
- Prueba de ID inexistente
- Prueba de validación fallida (datos incompletos)

---



## 📚 Referencias

- Oluyege, P. (2019). *MongoDB, Express, Angular, and Node.js Fundamentals*. Packt Publishing.
- Mead, A. (2018). *Learning Node.js Development*. Packt Publishing.
- Krol, J. (2014). *Web Development with MongoDB and Node.js*. Packt Publishing.
- Sarasa, A. (2016). *Introducción a las bases de datos NoSQL usando MongoDB*. Editorial UOC.
- Gorrón, N. F. (2021). *Consultas y operaciones en bases de datos para proyectos multimedia*. Repositorio UNAD.
- MongoDB, Inc. (2024). *MongoDB Documentation*. https://www.mongodb.com/docs/
