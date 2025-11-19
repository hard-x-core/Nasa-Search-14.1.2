// Buscar Imagenes

// Evento Click en Botón

document.getElementById('btnBuscar').addEventListener('click', buscarImagenes);

// Función "async", utilizando bloque try-catch y condicional "if" para buscar imagenes.

async function buscarImagenes() {
  const inputBuscar = document.getElementById('inputBuscar');
  const contenedor = document.getElementById('contenedor');
  const query = inputBuscar.value.trim();

  contenedor.innerHTML = '';

  if (query === '') {
    contenedor.innerHTML = '<p class="text-center text-danger">Por favor, ingresa algo para buscar por el cósmos.</p>';
    return;
  }

  contenedor.innerHTML = '<p class="text-center text-muted">Buscando por todo el cósmos</p>';

  try {
    const respuesta = await fetch(`https://images-api.nasa.gov/search?q=${query}`);
    const datos = await respuesta.json();
    const items = datos.collection.items;

    if (!items || items.length === 0) {
      contenedor.innerHTML = '<p class="text-center text-warning">No se encontraron resultados.</p>';
      return;
    }

    contenedor.innerHTML = '<div class="row row-cols-1 row-cols-md-3 g-4"></div>';
    const fila = contenedor.querySelector('.row');

    // Recorrido en resultados y geneación tarjetas
    items.slice(0, 12).forEach(item => {
      const { title, description, date_created } = item.data[0];
      const imagen = item.links ? item.links[0].href : 'https://via.placeholder.com/400x300?text=Sin+imagen';

      const tarjeta = `
        <div class="col">
          <div class="card h-100 shadow-sm">
            <img src="${imagen}" class="card-img-top" alt="${title}">
            <div class="card-body">
              <h5 class="card-title">${title}</h5>
              <p class="card-text">${description ? description.slice(0, 150) + '...' : 'No hay descripción momentanea.'}</p>
            </div>
            <div class="card-footer">
              <small class="text-muted">Fecha: ${new Date(date_created).toLocaleDateString()}</small>
            </div>
          </div>
        </div>
      `;

      fila.insertAdjacentHTML('beforeend', tarjeta);
    });

  } catch (error) {
    console.error(error);
    contenedor.innerHTML = '<p class="text-center text-danger">Error al obtener los datos. Intenta nuevamente, por favor.</p>';
  }

};

// Función para tecla 'enter'

document.getElementById('inputBuscar').addEventListener('keypress', function(event) {
  if (event.key === 'Enter') {
    event.preventDefault(); // evita que el formulario se recargue
    buscarImagenes(); // llama a la misma función del botón
  }
});