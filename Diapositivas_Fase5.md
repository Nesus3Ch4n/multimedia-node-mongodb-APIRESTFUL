# Diapositivas - Fase 5
# Validación y Seguridad del API Multimedia
# Grupo 6 - UNAD 2026

---

## Diapositiva 1: Portada
- Universidad Nacional Abierta y a Distancia – UNAD
- Curso: Base de Datos Multimedia – 213024
- **Fase 5 – Evaluación, validación y seguridad del API en el proyecto multimedia**
- Grupo 6 - 2026

---

## Diapositiva 2: Proyecto Multimedia
- Plataforma digital para gestión de contenido multimedia
- Usuarios pueden:
  - Registrarse y gestionar perfil
  - Subir contenido (video, audio, imagen, texto)
  - Organizar en colecciones temáticas
  - Interactuar (likes, comentarios, compartir)
- **Tecnología:** Node.js + Express + MongoDB Atlas

---

## Diapositiva 3: Arquitectura del API RESTful
| Endpoint | Descripción |
|----------|-------------|
| `/api/usuarios` | CRUD de usuarios |
| `/api/contenidos` | CRUD contenido multimedia |
| `/api/colecciones` | CRUD colecciones |
| `/api/interacciones` | CRUD interacciones |
| `/api/comentarios` | CRUD comentarios |
| `/api/configuraciones` | Configuraciones del sistema |

Formato: JSON | Puerto: 5000

---

## Diapositiva 4: Validaciones (Mongoose)
- **Campos requeridos:** nombre, email, título, tipo, etc.
- **Tipos de datos:** String, Number, ObjectId, Mixed
- **Longitudes:** minlength (3), maxlength (500)
- **Valores permitidos:** enum (admin, editor, usuario)
- **Formato:** validación de email con regex, URL
- **Unicidad:** email, clave de configuración
- **Ejecución:** runValidators en POST y PUT

---

## Diapositiva 5: Seguridad Implementada
1. **Variables de entorno (.env)**
   - Credenciales de MongoDB protegidas
   - Excluidas del repositorio (.gitignore)
2. **Middleware CORS**
   - Control de acceso entre orígenes
3. **Manejo centralizado de errores**
   - Middleware global con códigos HTTP consistentes
4. **try/catch en controladores**
   - Captura asíncrona de excepciones

---

## Diapositiva 6: Pruebas CRUD - Postman
| Operación | Endpoint | Código HTTP |
|-----------|----------|-------------|
| POST | `/api/usuarios` | **201 Created** |
| GET | `/api/usuarios` | **200 OK** |
| GET /:id | `/api/usuarios/:id` | **200 OK** |
| PUT /:id | `/api/usuarios/:id` | **200 OK** |
| DELETE /:id | `/api/usuarios/:id` | **200 OK** |
| GET (404) | ID inexistente | **404 Not Found** |
| POST inv | Datos incompletos | **500 Error** |

---

## Diapositiva 7: Aporte del API al Proyecto
- ✅ Separación frontend / backend
- ✅ Escalabilidad horizontal (MongoDB Atlas)
- ✅ Flexibilidad de esquema NoSQL
- ✅ Estandarización REST + JSON
- ✅ Alta disponibilidad y réplicas automáticas
- ✅ Backups automáticos en la nube
- ✅ Monitoreo de rendimiento integrado

---

## Diapositiva 8: Conclusiones
1. El API RESTful validó todas las operaciones CRUD correctamente con códigos HTTP adecuados.
2. Las validaciones de Mongoose garantizan la integridad y consistencia de los datos.
3. Las medidas de seguridad (CORS, .env, error handler) protegen el API en producción.
4. MongoDB Atlas ofrece una solución escalable, gestionada y de bajo costo.
5. Node.js + Express + MongoDB es una combinación ideal para proyectos multimedia.

---

## Diapositiva 9: Referencias
1. Oluyege, P. (2019). *MongoDB, Express, Angular, and Node.js Fundamentals*. Packt Publishing.
2. Mead, A. (2018). *Learning Node.js Development*. Packt Publishing.
3. Sarasa, A. (2016). *Introducción a las bases de datos NoSQL usando MongoDB*. Editorial UOC.
4. Gorrón, N. F. (2021). *Consultas y operaciones en bases de datos para proyectos multimedia*. UNAD.
5. MongoDB, Inc. (2024). *MongoDB Documentation*. https://www.mongodb.com/docs/
