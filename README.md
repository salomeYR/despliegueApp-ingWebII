# API REST de Gestión de Películas - Backend 🎬

Este proyecto consiste en el desarrollo de una API REST robusta utilizando **Node.js**, **Express** y **MongoDB Atlas**, diseñada para la gestión completa de un catálogo de películas y sus entidades relacionadas.

## 1. Introducción
El objetivo principal de esta aplicación es proporcionar un backend escalable y eficiente para administrar información cinematográfica. La API permite gestionar cinco módulos interconectados, asegurando la integridad de los datos mediante validaciones estrictas y una arquitectura basada en modelos de NoSQL.

### Tecnologías Utilizadas:
*   **Node.js**: Entorno de ejecución para el servidor.
*   **Express**: Framework para la creación de rutas y middleware.
*   **Mongoose**: ODM para la interacción con MongoDB.
*   **MongoDB Atlas**: Base de datos no relacional en la nube.
*   **Dotenv**: Gestión de variables de entorno seguras.

---

## 2. Desarrollo del Proyecto
El desarrollo se llevó a cabo siguiendo una estructura de carpetas organizada por responsabilidades:

1.  **Modelos (`/models`)**: Definición de esquemas de Mongoose con tipos de datos y validaciones.
2.  **Rutas (`/routes`)**: Implementación de los endpoints de la API y lógica de negocio.
3.  **Helpers (`/helpers`)**: Funciones auxiliares para validaciones personalizadas.
4.  **Conexión (`/db`)**: Configuración de la conexión asíncrona a MongoDB Atlas.

### Desafíos Superados:
Durante el desarrollo se resolvieron problemas críticos de conectividad relacionados con la resolución DNS (SRV) en redes locales, implementando una cadena de conexión explícita y configuraciones de red para garantizar el acceso al cluster de Atlas. Asimismo, se realizó una depuración exhaustiva de la lógica de guardado y relaciones entre documentos.

---

## 3. Explicación de los Servicios (Endpoints)

Cada módulo implementa las operaciones **CRUD** (Create, Read, Update, Delete):

### A. Módulo Género
*   **Propósito**: Administrar las categorías de las películas (Acción, Drama, etc.).
*   **Servicios**: Permite crear géneros, listarlos todos, buscar por ID, actualizar su nombre o estado (Activo/Inactivo) y eliminarlos.

### B. Módulo Director
*   **Propósito**: Gestionar la base de datos de cineastas.
*   **Servicios**: Registro de nombres de directores con seguimiento de fechas de creación y actualización.

### C. Módulo Productora
*   **Propósito**: Administrar los estudios cinematográficos.
*   **Servicios**: Almacena información detallada como el nombre, slogan y una descripción de la empresa.

### D. Módulo Tipo
*   **Propósito**: Definir el formato del contenido (Película, Serie, Documental).
*   **Servicios**: Gestión simple de tipos con descripciones asociadas.

### E. Módulo Media (Películas)
*   **Servicio Central**: Es el corazón de la API. Vincula todas las entidades anteriores.
*   **Funcionalidades Especiales**:
    *   **Validación de Serial**: Evita duplicados mediante un campo único.
    *   **Poblamiento de Datos (Populate)**: Al consultar una película, la API "rellena" automáticamente la información del género, director y productora, devolviendo objetos legibles en lugar de simples IDs.

---

## 4. Conclusión
El proyecto culmina con una API 100% funcional, documentada y lista para ser consumida por un frontend. Se logró establecer una comunicación sólida con **MongoDB Atlas**, se implementó un sistema de seguridad para variables de entorno y se pobló la base de datos con datos de muestra para facilitar las pruebas.

La arquitectura elegida permite extender la funcionalidad fácilmente en el futuro, manteniendo un código limpio y profesional acorde a los estándares de desarrollo actuales.
