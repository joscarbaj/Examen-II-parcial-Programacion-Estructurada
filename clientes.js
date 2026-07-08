const conexion = require('./database');

function obtenerClientes(callback) {
    const sql = 'SELECT * FROM clientes ORDER BY id ASC';

    conexion.query(sql, (error, resultados) => {
        callback(error, resultados);
    });
}

function guardarCliente(cliente, callback) {
    const sql = `
        INSERT INTO clientes(nombre, apellido, telefono, correo, ciudad)
        VALUES (?, ?, ?, ?, ?)
    `;

    const datos = [
        cliente.nombre,
        cliente.apellido,
        cliente.telefono,
        cliente.correo,
        cliente.ciudad
    ];

    conexion.query(sql, datos, (error, resultado) => {
        callback(error, resultado);
    });
}

function actualizarCliente(id, cliente, callback) {
    const sql = `
        UPDATE clientes
        SET nombre = ?, apellido = ?, telefono = ?, correo = ?, ciudad = ?
        WHERE id = ?
    `;

    const datos = [
        cliente.nombre,
        cliente.apellido,
        cliente.telefono,
        cliente.correo,
        cliente.ciudad,
        id
    ];

    conexion.query(sql, datos, (error, resultado) => {
        callback(error, resultado);
    });
}

function eliminarCliente(id, callback) {
    const sql = 'DELETE FROM clientes WHERE id = ?';

    conexion.query(sql, [id], (error, resultado) => {
        callback(error, resultado);
    });
}

module.exports = {
    obtenerClientes,
    guardarCliente,
    actualizarCliente,
    eliminarCliente
};
