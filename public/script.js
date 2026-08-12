


// Array principal para almacenar los productos del carrito
// Array principal del carrito
// 1. Cargar el carrito desde el localStorage o iniciar vacío
let carrito = JSON.parse(localStorage.getItem('carritoMutant')) || [];

// Al cargar cualquier página, limpiamos posibles precios dañados y actualizamos el HTML
document.addEventListener('DOMContentLoaded', () => {
  // Asegurar que todos los precios sean números válidos para evitar errores de .toFixed()
  carrito = carrito.map(item => ({
    ...item,
    precio: Number(item.precio) || 0
  }));
  guardarYActualizar();
});

// 2. Abrir y cerrar el panel del carrito manualmente (con el ícono o la "X")
function alternarCarrito() {
  const panelCarrito = document.getElementById('panelCarrito');
  const fondoOscuro = document.getElementById('fondoOscuro');
  
  if (panelCarrito) panelCarrito.classList.toggle('activo');
  if (fondoOscuro) fondoOscuro.classList.toggle('activo');
}

// 3. Agregar productos, guardar en localStorage, actualizar HTML y ABRIR el panel
function agregarAlCarrito(id, nombre, precio, imagen) {
  // Forzamos el precio a número de inmediato con Number()
  const precioNumero = Number(precio);
  
  const productoExistente = carrito.find(item => item.id === id);

  if (productoExistente) {
    productoExistente.cantidad += 1;
  } else {
    carrito.push({
      id: id,
      nombre: nombre,
      precio: precioNumero,
      imagen: imagen,
      cantidad: 1
    });
  }

  // Guardamos en la memoria y actualizamos los elementos visuales
  guardarYActualizar();

  // FORZAR la apertura del panel y del fondo oscuro al instante
  const panelCarrito = document.getElementById('panelCarrito');
  const fondoOscuro = document.getElementById('fondoOscuro');
  
  if (panelCarrito) {
    panelCarrito.classList.add('activo');
  }
  if (fondoOscuro) {
    fondoOscuro.classList.add('activo');
  }
}

// 4. Cambiar cantidad con los botones + y - dentro del carrito
function cambiarCantidad(id, delta) {
  const item = carrito.find(p => p.id === id);
  if (item) {
    item.cantidad += delta;
    if (item.cantidad <= 0) {
      eliminarDelCarrito(id);
    } else {
      guardarYActualizar();
    }
  }
}

// 5. Eliminar un producto individual
function eliminarDelCarrito(id) {
  carrito = carrito.filter(item => item.id !== id);
  guardarYActualizar();
}

// 6. Guardar en la memoria del navegador y actualizar la interfaz
function guardarYActualizar() {
  localStorage.setItem('carritoMutant', JSON.stringify(carrito));
  actualizarCarritoHTML();
}

// 7. Actualizar la interfaz visual por completo (Contador, Lista y Total)
function actualizarCarritoHTML() {
  // A. Actualizar contador del header
  const contadorCarrito = document.getElementById('contador-carrito');
  const totalCantidad = carrito.reduce((acc, item) => acc + item.cantidad, 0);
  if (contadorCarrito) {
    contadorCarrito.textContent = totalCantidad;
  }

  // B. Actualizar lista de productos en el panel lateral
  const contenedorCarrito = document.getElementById('listaCarritoItems');
  if (contenedorCarrito) {
    contenedorCarrito.innerHTML = '';

    if (carrito.length === 0) {
      contenedorCarrito.innerHTML = '<p class="carrito-vacio">Tu carrito está vacío</p>';
    } else {
      carrito.forEach(item => {
        const divItem = document.createElement('div');
        divItem.classList.add('item-carrito');
        divItem.innerHTML = `
          <img src="${item.imagen}" alt="${item.nombre}">
          <div class="info-item-carrito">
            <h4>${item.nombre}</h4>
            <p class="precio-item">$${Number(item.precio).toFixed(2)}</p>
            <div class="acciones-item">
              <div class="control-cantidad-mini">
                <button onclick="cambiarCantidad('${item.id}', -1)">-</button>
                <span>${item.cantidad}</span>
                <button onclick="cambiarCantidad('${item.id}', 1)">+</button>
              </div>
              <button class="btn-remove" onclick="eliminarDelCarrito('${item.id}')">Remove</button>
            </div>
          </div>
        `;
        contenedorCarrito.appendChild(divItem);
      });
    }
  }

  // C. Actualizar precio total
  const totalPrecio = document.getElementById('total-precio');
  if (totalPrecio) {
    const costoTotal = carrito.reduce((acc, item) => acc + (Number(item.precio) * item.cantidad), 0);
    totalPrecio.textContent = costoTotal.toFixed(2);
  }
}

// FILTRO SECCION DESTACADOS PRA EL Y PARA ELLA 
// Función para alternar visibilidad entre FOR HIM y FOR HER
function mostrarPestana(grupo, botonPresionado) {
  // 1. Quitar la clase 'activo' de todos los botones de las pestañas
  const botones = document.querySelectorAll('.btn-pestaña');
  botones.forEach(btn => btn.classList.remove('activo'));

  // 2. Ocultar todos los contenedores de productos
  const grupos = document.querySelectorAll('.pestaña-contenido');
  grupos.forEach(g => g.classList.remove('activo'));

  // 3. Activar el botón cliqueado
  botonPresionado.classList.add('activo');

  // 4. Mostrar el grupo seleccionado ('grupo-him' o 'grupo-her')
  const grupoSeleccionado = document.getElementById('grupo-' + grupo);
  if (grupoSeleccionado) {
    grupoSeleccionado.classList.add('activo');
  }
}