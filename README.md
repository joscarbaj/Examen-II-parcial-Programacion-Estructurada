# Sistema de Gestión de Clientes con Electron y MySQL

**Estudiante:** Jose Carbajal  
**Base de datos:** MySQL con XAMPP  
**Proyecto:** CRUD de clientes en Electron

## Requisitos

- Node.js instalado
- XAMPP instalado
- MySQL iniciado desde XAMPP

## Pasos para ejecutar

1. Abrir XAMPP Control Panel.
2. Iniciar MySQL. Apache es opcional, pero sirve para usar phpMyAdmin.
3. Entrar a phpMyAdmin desde:

```text
http://localhost/phpmyadmin
```

4. Ir a la opción Importar.
5. Seleccionar el archivo `script.sql`.
6. Presionar Continuar para crear la base de datos `empresa` y la tabla `clientes`.
7. Abrir la carpeta del proyecto en CMD o terminal.
8. Ejecutar:

```bash
npm install
```

9. Ejecutar:

```bash
npm start
```

## Configuración de conexión

El archivo `database.js` está configurado para XAMPP de la siguiente forma:

```javascript
host: 'localhost',
port: 3306,
user: 'root',
password: '',
database: 'empresa'
```

Si XAMPP tiene contraseña en MySQL, colocarla en `password`.

## Funcionalidades

- Mostrar clientes registrados
- Registrar clientes
- Editar clientes
- Eliminar clientes
- Validar campos vacíos
- Validar correo básico
- Validar teléfono básico
