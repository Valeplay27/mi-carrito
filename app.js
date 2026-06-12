let cantidadItems = 0;
let totalAcumulado = 0;

const badge = document.querySelector('#badge');
const listaCarrito = document.querySelector('#lista-carrito');
const mensajeVacio = document.querySelector('#msg-vacio');
const totalSpan = document.querySelector('#total');
const btnVaciar = document.querySelector('#btn-vaciar');
// Selecciona solo los botones de agregar que están dentro de las tarjetas de productos
const botonesAgregar = document.querySelectorAll('.row .btn-outline-primary');

function updateBadge() {
    badge.textContent = cantidadItems;
}

function updateTotal() {
    totalSpan.textContent = '$' + totalAcumulado.toLocaleString('es-CR', { minimumFractionDigits: 2 });
}

function agregarAlCarrito(nombre, precio) {
    const msgVacioActual = document.querySelector('#msg-vacio');
    if (msgVacioActual) {
        msgVacioActual.remove();
    }

    const nuevoItem = document.createElement('li');
    nuevoItem.className = 'list-group-item d-flex justify-content-between align-items-center border-0 px-0 py-2';
    nuevoItem.innerHTML = `
        <div class="d-flex flex-column">
            <span class="fw-semibold text-dark">${nombre}</span>
            <span class="text-muted small">$${precio.toLocaleString('es-CR')}</span>
        </div>
        <button class="btn btn-sm btn-link text-danger btn-eliminar text-decoration-none p-0">🗑️ Quitar</button>
    `;

    listaCarrito.appendChild(nuevoItem);

    cantidadItems++;
    totalAcumulado += precio;
    updateBadge();
    updateTotal();

    const btnEliminar = nuevoItem.querySelector('.btn-eliminar');
    btnEliminar.addEventListener('click', () => {
        eliminarItem(nuevoItem, precio);
    });
}

function eliminarItem(li, precio) {
    li.remove();
    
    cantidadItems--;
    totalAcumulado -= precio;
    updateBadge();
    updateTotal();

    if (cantidadItems === 0) {
        listaCarrito.innerHTML = `
            <li id="msg-vacio" class="list-group-item text-muted text-center py-4 border-0">
                <div class="fs-2 mb-2">📥</div>
                Tu carrito está completamente vacío
            </li>
        `;
    }
}

botonesAgregar.forEach(boton => {
    boton.addEventListener('click', () => {
        const nombre = boton.dataset.nombre;
        const precio = parseFloat(boton.dataset.precio);
        agregarAlCarrito(nombre, precio);
    });
});

btnVaciar.addEventListener('click', () => {
    listaCarrito.innerHTML = `
        <li id="msg-vacio" class="list-group-item text-muted text-center py-4 border-0">
            <div class="fs-2 mb-2">📥</div>
            Tu carrito está completamente vacío
        </li>
    `;

    cantidadItems = 0;
    totalAcumulado = 0;
    updateBadge();
    updateTotal();
});