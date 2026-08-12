document.addEventListener('DOMContentLoaded', () => {
  const contenedor = document.getElementById('contenedorProductos');
  
  if (contenedor) {
    // Leemos la categoría directamente del atributo data-categoria del contenedor HTML
    const categoriaRequerida = contenedor.getAttribute('data-categoria');

    fetch('/api/productos')
      .then(response => response.json())
      .then(productos => {
        contenedor.innerHTML = '';

        // Filtramos los productos según la categoría que pide el div
        const productosFiltrados = productos.filter(prod => {
          // Si el div no tiene data-categoria especificado, muestra todo
          if (!categoriaRequerida) return true;

          const catProd = prod.categoria ? prod.categoria.trim().toLowerCase() : '';
          const catReq = categoriaRequerida.trim().toLowerCase();

          return catProd === catReq || catProd.includes(catReq);
        });

        if (productosFiltrados.length === 0) {
          contenedor.innerHTML = '<p class="sin-productos">No hay productos disponibles en esta categoría.</p>';
          return;
        }

        // Dibujamos únicamente las tarjetas que pasaron el filtro
        productosFiltrados.forEach(prod => {
          const tarjeta = document.createElement('article');
          tarjeta.classList.add('tarjeta-producto');
          tarjeta.setAttribute('data-categoria', prod.categoria);

          tarjeta.innerHTML = `
            <div class="contenedor-imagen">
              <img src="${prod.imagen}" alt="${prod.nombre}">
            </div>
            <div class="cuerpo-producto">
              <span class="nombre-marca">MUTANT</span>
              <h3 class="nombre-producto">${prod.nombre}</h3>
              <span class="precio-producto">$${Number(prod.precio).toFixed(2)}</span>
              <button class="boton-carrito" onclick="agregarAlCarrito('${prod.id}', '${prod.nombre}', ${prod.precio}, '${prod.imagen}')">
                Agregar al carrito
              </button>
            </div>
          `;
          contenedor.appendChild(tarjeta);
        });
      })
      .catch(err => console.error("Error al cargar productos:", err));
  }
});