const formulario = document.getElementById('formularioRegistro');
const mensaje = document.getElementById('mensaje');

formulario.addEventListener('submit', function(event) {
    event.preventDefault(); // Detiene el envío HTTP por defecto

    // 1. Capturar valores del formulario
    const nombre = document.getElementById('nombre').value.trim();
    const apellido = document.getElementById('apellido').value.trim();
    const dni = document.getElementById('dni').value.trim();
    const email = document.getElementById('email').value.trim();
    const telefono = document.getElementById('telefono').value.trim();
    const password = document.getElementById('password').value;

    if (!nombre || !apellido || !dni || !email || !telefono || !password) {
        mostrarMensaje("🔴 Error: Por favor, complete todos los campos requeridos.", 'error');
        return;
    }

    const nuevoUsuario = {
        NOMBRE: nombre,
        APELLIDO: apellido,
        DNI: dni,
        EMAIL: email,
        TELEFONO: telefono,
        PASSWORD_HASH: '***' 
    };


    console.log("Datos de registro listos para enviar:", nuevoUsuario);
    
    // Simulación de respuesta exitosa
    mostrarMensaje(
        `✅ Registro exitoso! Bienvenido, ${nombre} ${apellido}.`,
        'success'
    );
    
    // Limpiar el formulario
    formulario.reset();
});

// Función para mostrar mensajes de estado
function mostrarMensaje(texto, tipo) {
    mensaje.textContent = texto;
    mensaje.className = tipo;
    
    // Si el tipo es 'error', añadimos un estilo simple para destacarlo
    if (tipo === 'error') {
         mensaje.style.backgroundColor = '#f8d7da';
         mensaje.style.color = '#721c24';
         mensaje.style.border = '1px solid #f5c6cb';
    } else {
         mensaje.style.backgroundColor = '';
         mensaje.style.color = '';
         mensaje.style.border = '';
    }
}