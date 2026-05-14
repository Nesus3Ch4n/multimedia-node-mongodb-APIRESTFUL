# Guion de Video - Fase 5
# Validación y Seguridad del API Multimedia
# Archivo: Fase5_BDM_Equipo6_ValidacionProyecto.mp4
# Duración: ~12-15 minutos

---

## INTRODUCCIÓN (en inglés, ~1 min)
**[Todos los integrantes aparecen o narran]**

"Hello, we are Team 6 from the Multimedia Databases course at UNAD. In this video, we will demonstrate the validation, security, and functionality of our RESTful API integrated with MongoDB Atlas for our multimedia platform project."

---

## 1. VALIDACIÓN FUNCIONAL DEL API - CRUD en POSTMAN (~5 min)

### 1.1 Crear Usuario (POST)
**Pantalla:** Postman con la petición
- Método: POST a `{{base_url}}/api/usuarios`
- Body: JSON con nombre, email, rol, preferencias
- **Resultado esperado:** 201 Created
- **Locutor:** "Creamos un usuario enviando un POST con los datos requeridos. Obtenemos código 201 y el objeto creado."

### 1.2 Listar Usuarios (GET)
**Pantalla:** GET a `{{base_url}}/api/usuarios`
- **Resultado esperado:** 200 OK, lista de usuarios
- **Locutor:** "Obtenemos todos los usuarios con GET. El API responde 200 con el listado completo."

### 1.3 Consultar Usuario (GET por ID)
**Pantalla:** GET a `{{base_url}}/api/usuarios/{id}`
- **Resultado esperado:** 200 OK, usuario específico
- **Locutor:** "Consultamos un usuario específico por su ID."

### 1.4 Actualizar Usuario (PUT)
**Pantalla:** PUT a `{{base_url}}/api/usuarios/{id}`
- Body: JSON con los campos a actualizar
- **Resultado esperado:** 200 OK
- **Locutor:** "Actualizamos el rol del usuario con PUT y runValidators activado."

### 1.5 Eliminar Usuario (DELETE)
**Pantalla:** DELETE a `{{base_url}}/api/usuarios/{id}`
- **Resultado esperado:** 200 OK
- **Locutor:** "Eliminamos el usuario con DELETE."

### 1.6 Prueba de error 404
**Pantalla:** GET a `{{base_url}}/api/usuarios/000000000000000000000000`
- **Resultado esperado:** 404 Not Found
- **Locutor:** "Probamos un ID inexistente para validar el manejo de errores 404."

### 1.7 Prueba de validación (error 500)
**Pantalla:** POST con body vacío o inválido
- **Resultado esperado:** Código 500 con mensaje de error
- **Locutor:** "Al enviar datos incompletos, Mongoose rechaza la operación y obtenemos error de validación."

**[Repetir para Contenido Multimedia, Colecciones, Interacciones, Comentarios, Configuraciones - mostrar al menos una operación de cada]**

---

## 2. MEDIDAS DE SEGURIDAD (~3 min)

**Pantalla:** Mostrar código en VS Code o editor

### 2.1 Variables de entorno (.env)
**Código:** Archivo .env con MONGODB_URI y PORT
- **Locutor:** "Las credenciales de conexión a MongoDB Atlas están protegidas en variables de entorno, excluidas del repositorio mediante .gitignore."

### 2.2 Validaciones en Mongoose
**Código:** Modelo Usuario.js mostrando validaciones
- **Locutor:** "Cada modelo tiene validaciones de esquema: campos requeridos, tipos de datos, longitudes mínimas y máximas, y valores permitidos mediante enum."

### 2.3 Middleware CORS
**Código:** server.js con app.use(cors())
- **Locutor:** "El middleware CORS permite peticiones desde cualquier origen, necesario para aplicaciones web."

### 2.4 Manejo centralizado de errores
**Código:** errorHandler.js
- **Locutor:** "Un middleware global captura todas las excepciones y responde con códigos HTTP y mensajes JSON consistentes."

---

## 3. RELACIÓN CON EL PROYECTO MULTIMEDIA (~3 min)

- **Locutor:** "Nuestro proyecto multimedia es una plataforma de gestión de contenido donde los usuarios pueden subir, organizar e interactuar con recursos multimedia."
- **Locutor:** "El API RESTful permite que cualquier frontend (web, móvil) se conecte a la base de datos MongoDB Atlas para realizar operaciones CRUD."
- **Locutor:** "Por ejemplo, cuando un usuario da 'me gusta' a un video, el frontend envía un POST a /api/interacciones y el API registra la interacción en MongoDB."
- **Locutor:** "Esto aporta escalabilidad, separación de responsabilidades y flexibilidad para futuras mejoras como recomendaciones personalizadas o analytics."

**Beneficios clave:**
- Escalabilidad horizontal con MongoDB Atlas
- Separación frontend/backend
- Esquema flexible para datos multimedia heterogéneos
- Alta disponibilidad con réplicas automáticas

---

## 4. REFLEXIÓN FINAL (~2 min)

**Cada integrante aporta una reflexión breve:**

- **Locutor 1:** "Este curso nos permitió comprender la importancia de elegir la base de datos adecuada según el tipo de proyecto."
- **Locutor 2:** "MongoDB demostró ser una herramienta poderosa para datos multimedia por su flexibilidad de esquema."
- **Locutor 3:** "La implementación de seguridad y validaciones es crucial en cualquier API en producción."
- **Locutor 4:** "El trabajo colaborativo nos enseñó a distribuir roles y responsabilidades técnicas."
- **Locutor 5:** "La gestión segura de datos es fundamental para la confianza del usuario y el cumplimiento normativo."

**Cierre:** "Thank you for watching. This was Team 6 from UNAD."
