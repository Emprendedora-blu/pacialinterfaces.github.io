// ESTRUCTURA DE PROGRAMACIÓN ORIENTADA A OBJETOS (POO)
class Evento {
    #id;
    #nombre;
    #fecha;
    #ubicacion;
    #categoria;

    constructor(id, nombre, fecha, ubicacion, categoria) {
        this.#id = id;
        this.#nombre = nombre;
        this.#fecha = fecha;
        this.#ubicacion = ubicacion;
        this.#categoria = categoria;
    }

    // Getters para acceder a propiedades privadas
    getId() { return this.#id; }
    getNombre() { return this.#nombre; }
    getFecha() { return this.#fecha; }
    getCategoria() { return this.#categoria; }

    obtenerDetalles() {
        return `${this.#nombre} - ${this.#fecha} en ${this.#ubicacion}`;
    }
}


 // Clase Derivada: EventoConInscripcion (Herencia)
 // Agrega lógica de gestión de cupos y registro.

class EventoConInscripcion extends Evento {
    #cupoMaximo;
    #inscritos;

    constructor(id, nombre, fecha, ubicacion, categoria, cupoMaximo, inscritos = []) {
        super(id, nombre, fecha, ubicacion, categoria);
        this.#cupoMaximo = cupoMaximo;
        this.#inscritos = inscritos;
    }

    obtenerCuposDisponibles() {
        return this.#cupoMaximo - this.#inscritos.length;
    }

    // Implementa Estructuras de Control para la validación (Bucle y Condicional)
   
    inscribirUsuario(idUsuario) {
        const cuposDisponibles = this.obtenerCuposDisponibles();

        // 1. Condicional y Lógica: Verificar si hay cupo
        if (cuposDisponibles <= 0) {
            throw new Error(`El evento "${this.getNombre()}" ha alcanzado su cupo máximo.`);
        }

        // 2. Búsqueda con Bucles/Métodos: Verificar si ya está inscrito
        if (this.#inscritos.includes(idUsuario)) {
            throw new Error(`Ya estás inscrito en el evento "${this.getNombre()}".`);
        }

        this.#inscritos.push(idUsuario);
        return true;
    }

    cancelarInscripcion(idUsuario) {
        const index = this.#inscritos.indexOf(idUsuario);
        if (index > -1) {
            this.#inscritos.splice(index, 1);
            return true;
        }
        return false;
    }

    estaInscrito(idUsuario) {
        return this.#inscritos.includes(idUsuario);
    }
}


// Clase Gestora: SistemaEventos (Encapsula la manipulación de todos los eventos)

class SistemaEventos {
    #listaEventos; 

    constructor(eventosIniciales) {
        this.#listaEventos = eventosIniciales;
    }

    obtenerTodos() {
        return this.#listaEventos;
    }

    obtenerPorId(id) {
        // Estructura de Control (Búsqueda en arreglo)
        return this.#listaEventos.find(e => e.getId() === id);
    }

    filtrarEventos(criterioCategoria) {
        if (criterioCategoria === 'todos') {
            return this.#listaEventos;
        }
        return this.#listaEventos.filter(e => e.getCategoria() === criterioCategoria);
    }
}

// INICIALIZACIÓN Y GESTIÓN DEL DOM (Interactividad sin recargar)


// Simulación de un usuario logueado
let USUARIO_ACTUAL_ID = 1001;

// Datos iniciales de los eventos
const datosEventos = [
    new EventoConInscripcion(1, "PEDRO SUÁREZ VÉRTIZ - TRIBUTO BY GIORGIO VILLANOVA", "2025-11-07", "LA ESTACIÓN DE BARRANCO - BARRANCO - LIMA", "musica", 50, [1000, USUARIO_ACTUAL_ID]),
    new EventoConInscripcion(2, "COMEDY SESSIONS", "2025-11-15", "HOTEL BTH LIMA GOLF - SAN ISIDRO - LIMA", "teatro", 20, [1002]),
    new EventoConInscripcion(3, "LAS PROTECTORAS DEL KPOP EN VIVO", "2024-11-09", "PARQUE ZONAL SINCHI ROCA - COMAS - LIMA", "circo", 100),
];

const sistema = new SistemaEventos(datosEventos);
const eventosContainer = document.getElementById('eventosContainer');
const inscripcionesContainer = document.getElementById('inscripcionesContainer');
const filtroCategoria = document.getElementById('filtroCategoria');


function crearCardEvento(evento) {
    const inscrito = evento.estaInscrito(USUARIO_ACTUAL_ID);
    const cupos = evento.obtenerCuposDisponibles();
    const estado = cupos > 0 ? 'Abierta' : 'Cerrada';

    const botonHTML = inscrito
        ? `<button class="btn-cancelar" data-id="${evento.getId()}" data-action="cancelar" aria-label="Cancelar mi inscripción al evento ${evento.getNombre()}">Cancelar Inscripción</button>`
        : `<button class="btn-inscribir" data-id="${evento.getId()}" data-action="inscribir" ${cupos <= 0 ? 'disabled' : ''} aria-label="Inscribirse al evento ${evento.getNombre()}">Inscribirse</button>`;

    return `
        <div class="evento-card" data-id="${evento.getId()}">
            <h3>${evento.getNombre()}</h3>
            <p><strong>Fecha:</strong> ${evento.getFecha()}</p>
            <p><strong>Ubicación:</strong> ${evento.obtenerDetalles().split('en ')[1]}</p>
            <p><strong>Categoría:</strong> ${evento.getCategoria()}</p>
            <p><strong>Cupos:</strong> ${cupos} disponibles (Estado: ${estado})</p>
            ${botonHTML}
        </div>
    `;
}


function renderizarEventos(lista) {
    eventosContainer.innerHTML = ''; // Limpia el contenedor
    if (lista.length === 0) {
        eventosContainer.innerHTML = '<p>No se encontraron eventos con este criterio.</p>';
        return;
    }

    lista.forEach(evento => {
        eventosContainer.innerHTML += crearCardEvento(evento);
    });

    renderizarInscripciones();
}

function renderizarInscripciones() {
    inscripcionesContainer.innerHTML = '';
    const inscritos = sistema.obtenerTodos().filter(e => e.estaInscrito(USUARIO_ACTUAL_ID));

    if (inscritos.length === 0) {
        inscripcionesContainer.innerHTML = '<p>Aún no te has inscrito en ningún evento.</p>';
        return;
    }

    inscritos.forEach(evento => {
        inscripcionesContainer.innerHTML += `<p>✅ ${evento.getNombre()} - ${evento.getFecha()}</p>`;
    });
}




// ASOCIACIÓN DE FUNCIONES A EVENTOS DEL DOM (Interactividad)

eventosContainer.addEventListener('click', (e) => {
    const target = e.target;
    const id = parseInt(target.dataset.id);
    const action = target.dataset.action;

    // Condicional para asegurar que es un botón de acción
    if (!id || !action) return;

    const evento = sistema.obtenerPorId(id);

    try {
        if (action === 'inscribir') {
            evento.inscribirUsuario(USUARIO_ACTUAL_ID);
            alert(`🎉 Inscripción confirmada para: ${evento.getNombre()}`);
        } else if (action === 'cancelar') {
            if (confirm(`¿Estás seguro de que quieres cancelar la inscripción a ${evento.getNombre()}?`)) {
                evento.cancelarInscripcion(USUARIO_ACTUAL_ID);
                alert(`💔 Inscripción cancelada para: ${evento.getNombre()}`);
            } else {
                return; // No hacer nada si cancela la confirmación
            }
        }

        // 🌟 ACTUALIZACIÓN DINÁMICA DE LA INTERFAZ (Sin recargar la página)
        renderizarEventos(sistema.obtenerTodos());

    } catch (error) {
        alert(`❌ Error en la acción: ${error.message}`);
    }
});

// Listener para el filtrado
filtroCategoria.addEventListener('change', (e) => {
    const categoria = e.target.value;
    const eventosFiltrados = sistema.filtrarEventos(categoria);
    renderizarEventos(eventosFiltrados);
});


// Inicializa la aplicación al cargar la página
document.addEventListener('DOMContentLoaded', () => {
    renderizarEventos(sistema.obtenerTodos());
});


