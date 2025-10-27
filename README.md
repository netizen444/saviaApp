Savia
🌍 Contexto y Problemática
En Colombia, el sistema educativo enfrenta desafíos significativos en la personalización del aprendizaje y el mantenimiento de la motivación estudiantil. Estudiantes y docentes luchan contra:

Falta de acompañamiento en el proceso de aprendizaje
Sobrecarga de información que dificulta identificar áreas de mejora
Dificultad para realizar seguimiento individualizado del progreso académico
Limitaciones en recursos tecnológicos y humanos en instituciones educativas
Baja motivación estudiantil por falta de retroalimentación efectiva
🎯 Nuestro Objetivo
Savia nace como una solución integral para transformar la experiencia educativa mediante la inteligencia artificial, ofreciendo:

Para Estudiantes:
Tutoría personalizada que analiza respuestas y patrones de aprendizaje
Identificación automática de dificultades y áreas de mejora
Recomendaciones de recursos educativos adaptados a cada perfil
Para Docentes:
Herramientas avanzadas de seguimiento académico
Visualización clara del progreso individual y grupal
Identificación temprana de estudiantes en riesgo académico
Generación de reportes detallados
Optimización del tiempo en evaluación y retroalimentación
🏆 Alcance del Proyecto
Savia está diseñado para instituciones educativas de todos los niveles, con especial énfasis en:

Instituciones con recursos tecnológicos limitados
Centros educativos con alta densidad estudiantil
Comunidades con acceso limitado a educación personalizada
Instituciones que buscan implementar modelos educativos más inclusivos
🌟 Impacto Esperado
Reducción de brechas educativas mediante tecnología accesible
Mejora en los indicadores de aprendizaje y retención estudiantil
Fortalecimiento de las competencias digitales en la comunidad educativa
Creación de un ecosistema educativo más humano y equitativo
Optimización del tiempo y recursos docentes
⚙️ Funcionalidades Principales
👨‍🏫 Rol Docente
Crear y gestionar grupos (crear, listar, ver detalles, añadir estudiantes).
Subir calificaciones manuales por estudiante.
Subir archivos de calificaciones/soportes (por ejemplo, Excel/PDF) por estudiante.
Agregar comentarios sobre el desempeño de estudiantes.
Visualizar datos de estudiantes y sus grupos.
Acceder a análisis de estudiantes con IA para obtener recomendaciones pedagógicas.
Modificar su perfil y actualizar media asociada.
👩‍🎓 Rol Estudiante
Unirse a grupos mediante código de invitación.
Acceder a herramientas de IA: asistente general y agente tutor.
Consultar sus grupos y detalles de cada grupo.
Recibir retroalimentación y recomendaciones basadas en su desempeño.
Modificar su perfil y actualizar media asociada.
🛡️ Rol Administrador / Super Admin
Gestión de usuarios (CRUD) y asignación de roles.
Gestión de roles (CRUD).
Acceso a rutas administrativas protegidas por middleware de rol.
🤖 Funcionalidades de IA
Procesamiento de texto con contexto de sesión para mantener historial de conversación.
Análisis de datos académicos del estudiante y generación de recomendaciones.
Agente tutor que entrega diagnóstico, recomendación de recurso y mensaje motivacional.
🔧 Otras
Autenticación JWT con selección de rol al iniciar sesión.
API REST organizada por recursos (usuarios, roles, grupos, perfiles, estudiantes, media, IA).
Subida de archivos y gestión de medios vinculados a perfiles/actividades.
📚 Descripción Técnica
Savia es una plataforma educativa integral que combina tecnologías modernas para ofrecer una experiencia de aprendizaje mejorada. La arquitectura está dividida en tres componentes principales: backend, frontend y MCP (Microservicio de Control de Procesos).

Tecnologías Principales
Backend (savia-back)
Framework: Laravel 10.x
Base de datos: MySQL/PostgreSQL
Autenticación: Laravel Sanctum
API: RESTful
Frontend (savia-front)
Framework: Angular 15+
Lenguaje: TypeScript
Estilos: CSS3/SCSS
Gestión de Estado: RxJS
MCP (savia-mcp)
Entorno: Node.js
Propósito: Microservicio para procesamiento asíncrono
Estructura del Proyecto
savia-back/
app/                # Lógica principal de la aplicación
bootstrap/          # Archivos de arranque
config/             # Archivos de configuración
database/           # Migraciones, seeders y factories
public/             # Punto de entrada de la aplicación
resources/          # Vistas y assets sin compilar
routes/             # Definiciones de rutas
storage/            # Almacenamiento de archivos
tests/              # Pruebas automatizadas
savia-front/
src/
  ├── app/           # Módulos y componentes de Angular
  ├── assets/        # Recursos estáticos
  └── environments/  # Configuraciones de entorno
savia-mcp/
src/
  └── index.js      # Punto de entrada del microservicio
Requisitos del Sistema
PHP 8.1+
Node.js 16+
Composer 2.0+
Base de datos compatible (MySQL/PostgreSQL)
Servidor web (Apache/Nginx)
Instalación
Clonar el repositorio
Configurar el archivo .env en cada componente
Instalar dependencias:
# Backend
cd savia-back
composer install

# Frontend
cd ../savia-front
npm install

# MCP
cd ../savia-mcp
npm install
Configurar la base de datos
Iniciar los servicios
🛠️ Configuración Avanzada
Variables de Entorno
Cada directorio principal contiene un archivo .env.example que debe ser copiado a .env y configurado con los siguientes parámetros clave:

Backend (savia-back/.env)

DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=savia_db
DB_USERNAME=usuario
DB_PASSWORD=contraseña


APP_URL=http://localhost:8000
FRONTEND_URL=http://localhost:4200
Frontend (savia-front/.env)

API_URL=http://localhost:8000/api
MCP_URL=http://localhost:3001
MCP (savia-mcp/.env)

PORT=3001
NODE_ENV=development
🚀 Despliegue
Requisitos para Producción
Servidor con mínimo 2GB de RAM
PHP 8.1+ con extensiones requeridas
Node.js 16+
Base de datos MySQL/PostgreSQL
Servidor web (Nginx/Apache)
Pasos para Despliegue
Configurar el servidor web (Nginx/Apache)
Configurar SSL con Let's Encrypt
Configurar colas y trabajos programados (Laravel Horizon)
Optimizar el rendimiento con OPcache
Configurar copias de seguridad automáticas
🤝 Contribución
¡Agradecemos las contribuciones! Por favor sigue estos pasos:

Haz un Fork del proyecto
Crea una rama para tu característica (git checkout -b feature/AmazingFeature)
Haz commit de tus cambios (git commit -m 'Add some AmazingFeature')
Haz push a la rama (git push origin feature/AmazingFeature)
Abre un Pull Request
👥 Equipo
Nombre	Rol
Dan Justin Navarro	Product - Backend
Lina Ester Bambague	Develop - Frontend
Camilo Piñeros	Testing
Routes
📦 Backend (Laravel)
💻 Frontend (Angular)
⚙️ Microservicio MCP (Node.js)
🧭 Guía rápida de uso
Inicia sesión como docente o estudiante.
Si eres docente: crea un grupo y sube calificaciones (Excel/PDF).
Si eres estudiante: únete a un grupo con el código proporcionado.
Accede al asistente IA para recibir recomendaciones personalizadas.
Visualiza estadísticas y progreso académico en tu panel.