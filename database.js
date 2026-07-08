const mysql = require('mysql2');

// Configuración para MySQL usando XAMPP.
// En XAMPP normalmente el usuario es root y la contraseña va vacía.
const conexion = mysql.createConnection({
    host: 'localhost',
    port: 3306,
    user: 'root',
    password: '',
    database: 'empresa'
});

conexion.connect((error) => {
    if (error) {
        console.error('Error al conectar con MySQL:', error.message);
        return;
    }

    console.log('Conectado correctamente a MySQL con XAMPP');
});

module.exports = conexion;
