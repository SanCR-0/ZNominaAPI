# Nómina API

## Descripción

Sistema de nómina desarrollado con Node.js utilizando arquitectura MVC.

El sistema permite:

- Autenticación mediante JWT
- Gestión de empleados
- Gestión de puestos
- Gestión de regiones
- Control de permisos
- Soft delete y restauración de empleados
- Manejo de conceptos de nómina

---

# Tecnologías Utilizadas

- Node.js
- Express
- Sequelize ORM
- SQLite
- JWT
- bcrypt
- dotenv
- cors
- helmet

---

# Arquitectura

El proyecto utiliza arquitectura MVC:

- Models
- Controllers
- Routes
- Middleware
- Config

---

# Seguridad Implementada

- Encriptación de contraseñas con bcrypt
- JWT con expiración de 1 hora
- Middleware de autenticación
- Validaciones Sequelize
- Índices únicos
- Foreign Keys
- Soft Delete

---

# Base de Datos

Tablas principales:

- users
- employees
- positions
- payroll_concepts
- permissions
- regions
- salary_history

---

# Instalación

## 1. Clonar repositorio

```bash
git clone https://github.com/SanCR-0/nomina-api.git
```

---

## 2. Entrar al proyecto

```bash
cd nomina-api
```

---

## 3. Instalar dependencias

```bash
npm install
```

---

## 4. Configurar variables de entorno

Crear archivo:

```txt
.env
```

Contenido:

```env
PORT=3000
JWT_SECRET=secret_key
BCRYPT_ROUNDS=12
```

---

## 5. Ejecutar proyecto

```bash
npm run dev
```

---

# Endpoints Principales

---

## Auth

### Signup

```http
POST /api/auth/signup
```

Body:

```json
{
  "username": "admin",
  "email": "admin@test.com",
  "password": "123456",
  "role": "ADMIN",
  "region_id": 1
}
```

---

### Login

```http
POST /api/auth/login
```

Body:

```json
{
  "email": "admin@test.com",
  "password": "123456"
}
```

---

## Regions

### Crear región

```http
POST /api/regions
```

Body:

```json
{
  "name": "NORTE",
  "description": "Region Norte"
}
```

---

## Positions

### Crear puesto

```http
POST /api/positions
```

Body:

```json
{
  "name": "DESARROLLADOR",
  "description": "Desarrollador Backend",
  "base_salary": 15000
}
```

---

## Employees

### Crear empleado

```http
POST /api/employees
```

Headers:

```txt
Authorization: Bearer TOKEN
```

Body:

```json
{
  "first_name": "Juan",
  "last_name": "Perez",
  "email": "juan@test.com",
  "phone": "55555555",
  "hire_date": "2026-05-14",
  "region_id": 1,
  "position_id": 1
}
```

---

### Obtener empleados

```http
GET /api/employees
```

---

### Actualizar empleado

```http
PUT /api/employees/1
```

Body:

```json
{
  "phone": "99999999"
}
```

---

### Eliminar empleado (Soft Delete)

```http
DELETE /api/employees/1
```

---

### Restaurar empleado

```http
PATCH /api/employees/restore/1
```

---

# JWT

La autenticación se implementó utilizando JWT.

El token contiene:

- id del usuario
- role del usuario
- fecha de creación
- fecha de expiración

Expiración configurada:

```js
expiresIn: '1h'
```

---

# Soft Delete

Se implementó soft delete utilizando:

```js
paranoid: true
```

Esto permite:

- eliminar registros lógicamente
- restaurar empleados
- mantener historial

---

# Validaciones Sequelize

Se implementaron validaciones:

- isEmail
- allowNull
- unique
- min
- expresiones regulares

---

# Notas

El proyecto actualmente utiliza SQLite para pruebas locales.

La arquitectura fue diseñada para ser compatible con PostgreSQL utilizando Sequelize como ORM.

Para evitar errores de base de datos es importante eliminarla antes de volver a ejecutar
```
  rm database.sqlite
  nmp run dev
```

---

# Autor

Cesar Romero

