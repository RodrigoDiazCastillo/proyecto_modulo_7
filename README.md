# Proyecto Módulo 7: Gestión de Datos con Node, Express y Sequelize

Esta es la segunda fase del proyecto individual, enfocada en la integración de una base de datos relacional (**PostgreSQL**) y el uso de un **ORM (Sequelize)** para la gestión persistente de información, asegurando la integridad y seguridad de los datos.

## Funcionalidades Implementadas

- **Conexión Segura:** Integración con PostgreSQL utilizando variables de entorno (`.env`) para proteger credenciales.
- **Modelo de Datos:** Definición de entidades `Usuario` y `Pedido` mediante clases de Sequelize.
- **Relaciones (1:N):** Implementación de asociaciones donde un usuario puede tener múltiples pedidos.
- **CRUD Completo:** Endpoints funcionales para Crear, Leer, Actualizar y Eliminar registros.
- **Transaccionalidad:** Uso de transacciones de Sequelize para asegurar que el registro de un usuario y su primer pedido ocurran de manera atómica (ambos o ninguno).
- **Seguridad:** Filtrado de datos sensibles (password) en todas las respuestas de la API.

## Tecnologías Utilizadas

- **Runtime:** Node.js (v18+)
- **Framework:** Express.js
- **Base de Datos:** PostgreSQL
- **ORM:** Sequelize
- **Gestión de Entorno:** Dotenv

## Estructura del Proyecto

- `config/`: Configuración y conexión a la base de datos.
- `controllers/`: Lógica de negocio y manejo de peticiones.
- `models/`: Definición de modelos y asociaciones de Sequelize.
- `routes/`: Definición de endpoints de la API.
- `.env`: Variables de entorno (no incluido en el repositorio por seguridad).

## Instalación y Ejecución

1. **Instalar dependencias:**
   Ejecutar el comando:
   ```bash
   npm install


2. **Configurar la Base de Datos:**
Crear una base de datos en pgAdmin 4.

Crear un archivo .env en la raíz con el siguiente formato:
PORT=3000
DB_NAME=tu_base_de_datos
DB_USER=tu_usuario
DB_PASSWORD=tu_contraseña
DB_HOST=localhost
DB_DIALECT=postgres


3. **Iniciar el servidor:**
node app.js

4. **Pruebas de la API (Endpoints)**
POST    /usuarios/registro-full	    Crea usuario y pedido mediante una transacción.
GET     /usuarios	                Lista todos los usuarios (sin mostrar contraseñas).
GET	    /usuarios/:id/pedidos	    Obtiene un usuario con sus pedidos asociados (Eager Loading).
PUT	    /usuarios/:id	            Actualiza la información de un usuario.
DELETE	/usuarios/:id	            Elimina un usuario de la base de datos.