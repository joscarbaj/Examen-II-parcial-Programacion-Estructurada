const {
    obtenerClientes,
    guardarCliente,
    actualizarCliente,
    eliminarCliente
} = require('./clientes');

let idClienteEditar = null;

const campos = {
    nombre: document.getElementById('nombre'),
    apellido: document.getElementById('apellido'),
    telefono: document.getElementById('telefono'),
    correo: document.getElementById('correo'),
    ciudad: document.getElementById('ciudad')
};

const btnGuardar = document.getElementById('btnGuardar');
const btnLimpiar = document.getElementById('btnLimpiar');
const tablaClientes = document.getElementById('tablaClientes');

function cargarClientes() {
    obtenerClientes((error, clientes) => {
        if (error) {
            console.error(error);
            alert('Error al cargar clientes');
            return;
        }

        tablaClientes.innerHTML = '';

        clientes.forEach(cliente => {
            const fila = document.createElement('tr');
            fila.innerHTML = `
                <td>${cliente.id}</td>
                <td>${cliente.nombre}</td>
                <td>${cliente.apellido}</td>
                <td>${cliente.telefono}</td>
                <td>${cliente.correo}</td>
                <td>${cliente.ciudad}</td>
                <td>
                    <button class="btn btn-warning btn-sm editar" data-id="${cliente.id}">Editar</button>
                    <button class="btn btn-danger btn-sm eliminar" data-id="${cliente.id}">Eliminar</button>
                </td>`;
            tablaClientes.appendChild(fila);
        });

        document.querySelectorAll('.editar').forEach(btn => {
            btn.onclick = () => {
                const cliente = clientes.find(c => Number(c.id) === Number(btn.dataset.id));
                if(cliente) cargarFormulario(cliente);
            };
        });

        document.querySelectorAll('.eliminar').forEach(btn => {
            btn.onclick = () => eliminar(btn.dataset.id);
        });
    });
}

function datosFormulario(){
    return {
        nombre: campos.nombre.value.trim(),
        apellido: campos.apellido.value.trim(),
        telefono: campos.telefono.value.trim(),
        correo: campos.correo.value.trim(),
        ciudad: campos.ciudad.value.trim()
    };
}

function validar(cliente){
    for(const campo in cliente){
        if(cliente[campo] === ''){
            alert('Todos los campos son obligatorios');
            return false;
        }
    }
    if(!cliente.correo.includes('@')){
        alert('Correo no válido');
        return false;
    }
    return true;
}

function guardar(){
    const cliente = datosFormulario();
    if(!validar(cliente)) return;

    const accion = idClienteEditar === null
        ? guardarCliente
        : (datos, cb) => actualizarCliente(idClienteEditar, datos, cb);

    accion(cliente, error => {
        if(error){
            console.error(error);
            alert('Error al guardar/actualizar');
            return;
        }
        limpiarFormulario();
        cargarClientes();
    });
}

function cargarFormulario(cliente){
    idClienteEditar = Number(cliente.id);
    campos.nombre.value = cliente.nombre;
    campos.apellido.value = cliente.apellido;
    campos.telefono.value = cliente.telefono;
    campos.correo.value = cliente.correo;
    campos.ciudad.value = cliente.ciudad;
    btnGuardar.textContent = 'Actualizar';
}

function eliminar(id){
    if(confirm('¿Eliminar cliente?')){
        eliminarCliente(id, error => {
            if(error) console.error(error);
            cargarClientes();
        });
    }
}

function limpiarFormulario(){
    idClienteEditar = null;
    Object.values(campos).forEach(c => c.value='');
    btnGuardar.textContent='Guardar';
}

btnGuardar.onclick = guardar;
btnLimpiar.onclick = limpiarFormulario;

cargarClientes();
