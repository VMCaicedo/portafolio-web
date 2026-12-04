
import './style.css';

// Datos para generar habilidades y tarjetas sin repetir código.
const habilidades = [
  ['HTML', 'primary'],
  ['CSS', 'success'],
  ['JavaScript', 'warning text-dark'],
  ['Bootstrap', 'info text-dark'],
  ['Git y GitHub', 'dark'],
  ['Python', 'secondary']
];

const proyectos = [
  {
    id: 'web',
    categoria: 'Desarrollo web',
    color: 'primary',
    titulo: 'Mi portafolio web',
    descripcion: 'Página personal desarrollada con HTML, JavaScript, Vite y Bootstrap.'
  },
  {
    id: 'js',
    categoria: 'JavaScript',
    color: 'warning text-dark',
    titulo: 'Interacción con botones',
    descripcion: 'Práctica de funciones, eventos y alertas en el navegador.'
  },
  {
    id: 'python',
    categoria: 'Python',
    color: 'success',
    titulo: 'Eliminar duplicados',
    descripcion: 'Ejercicio para eliminar elementos repetidos de una lista.'
  }
];

document.querySelector('#app').innerHTML = `
  <!-- NAVEGACIÓN -->
  <nav class="navbar navbar-expand-lg navbar-dark bg-dark sticky-top">
    <div class="container">
      <a class="navbar-brand fw-bold" href="#inicio">Mi Portafolio</a>

      <button class="navbar-toggler" type="button"
        data-bs-toggle="collapse" data-bs-target="#menuPrincipal"
        aria-controls="menuPrincipal" aria-expanded="false"
        aria-label="Abrir menú">
        <span class="navbar-toggler-icon"></span>
      </button>

      <div class="collapse navbar-collapse" id="menuPrincipal">
        <ul class="navbar-nav ms-auto">
          <li class="nav-item"><a class="nav-link" href="#inicio">Inicio</a></li>
          <li class="nav-item"><a class="nav-link" href="#habilidades">Habilidades</a></li>
          <li class="nav-item"><a class="nav-link" href="#proyectos">Proyectos</a></li>
          <li class="nav-item"><a class="nav-link" href="#contacto">Contacto</a></li>
        </ul>
      </div>
    </div>
  </nav>

  <main>
    <!-- PRESENTACIÓN FUTURISTA -->
    <section id="inicio" class="text-white py-5">
      <div class="container py-5 text-center">
        <span class="badge rounded-pill bg-info text-dark mb-3">
          Mi portafolio profesional
        </span>

        <h1 class="display-4 fw-bold">
          Hola, soy <span class="text-info">Vicman Caicedo</span>
        </h1>

        <p class="lead mt-3">
          Bienvenido a mi portafolio. Aquí encontrarás información
          sobre mis habilidades, prácticas y proyectos.
        </p>

        <a href="#proyectos" class="btn btn-primary btn-lg me-2 mb-2">
          Ver proyectos
        </a>

        <button id="btn-prueba" type="button"
          class="btn btn-outline-light btn-lg mb-2">
          Probar JavaScript
        </button>
      </div>
    </section>

    <!-- MENSAJE DE BIENVENIDA -->
    <div class="container mt-4">
      <div class="alert alert-info alert-dismissible fade show text-center"
        role="alert">
        <strong>¡Bienvenido!</strong> Gracias por visitar mi portafolio.
        <button type="button" class="btn-close"
          data-bs-dismiss="alert" aria-label="Cerrar"></button>
      </div>
    </div>

    <!-- HABILIDADES -->
    <section id="habilidades" class="py-5">
      <div class="container text-center">
        <h2 class="fw-bold mb-3">Mis habilidades</h2>
        <p class="text-secondary mb-4">
          Tecnologías y herramientas con las que estoy trabajando:
        </p>

        <div class="d-flex flex-wrap justify-content-center gap-2">
          ${habilidades.map(([nombre, color]) => `
            <span class="badge bg-${color} fs-6">${nombre}</span>
          `).join('')}
        </div>
      </div>
    </section>

    <!-- PROYECTOS -->
    <section id="proyectos" class="bg-light py-5">
      <div class="container">
        <h2 class="fw-bold mb-2">Mis proyectos</h2>
        <p class="text-secondary mb-4">
          Algunos ejemplos de mis prácticas de programación.
        </p>

        <div class="row g-4">
          ${proyectos.map(proyecto => `
            <div class="col-12 col-md-4">
              <article class="card h-100 shadow-sm">
                <div class="card-body d-flex flex-column">
                  <span class="badge bg-${proyecto.color} align-self-start mb-3">
                    ${proyecto.categoria}
                  </span>
                  <h3 class="card-title h5">${proyecto.titulo}</h3>
                  <p class="card-text">${proyecto.descripcion}</p>
                  <a href="#contacto" class="btn btn-outline-primary mt-auto">
                    Más información
                  </a>
                </div>
              </article>
            </div>
          `).join('')}
        </div>

        <!-- ACORDEÓN -->
        <div class="mt-5">
          <h3 class="fw-bold mb-3">Detalles de mis proyectos</h3>

          <div class="accordion" id="acordeonProyectos">
            ${proyectos.map((proyecto, indice) => `
              <div class="accordion-item">
                <h4 class="accordion-header" id="titulo-${proyecto.id}">
                  <button
                    class="accordion-button ${indice ? 'collapsed' : ''}"
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target="#detalle-${proyecto.id}"
                    aria-expanded="${indice === 0}"
                    aria-controls="detalle-${proyecto.id}">
                    ${proyecto.titulo}
                  </button>
                </h4>

                <div id="detalle-${proyecto.id}"
                  class="accordion-collapse collapse ${indice === 0 ? 'show' : ''}"
                  aria-labelledby="titulo-${proyecto.id}"
                  data-bs-parent="#acordeonProyectos">
                  <div class="accordion-body">${proyecto.descripcion}</div>
                </div>
              </div>
            `).join('')}
          </div>
        </div>
      </div>
    </section>

    <!-- CONTACTO SENCILLO -->
    <section id="contacto" class="py-5">
      <div class="container">
        <div class="text-center mb-4">
          <h2 class="fw-bold">Contacto</h2>
          <p class="text-secondary">
            ¿Te gustaría conocer más sobre mis proyectos?
            Escríbeme mediante el siguiente formulario.
          </p>
        </div>

        <div class="row justify-content-center">
          <div class="col-12 col-md-9 col-lg-7">
            <div class="contact-form-card bg-light border rounded-4 shadow-sm p-4 p-md-5">
              <form id="form-contacto">
                <div class="mb-3">
                  <label for="contacto-nombre" class="form-label fw-semibold">
                    Nombre
                  </label>
                  <input type="text" id="contacto-nombre" name="nombre"
                    class="form-control" placeholder="Escribe tu nombre"
                    autocomplete="name" required>
                </div>

                <div class="mb-4">
                  <label for="contacto-correo" class="form-label fw-semibold">
                    Correo electrónico
                  </label>
                  <input type="email" id="contacto-correo" name="correo"
                    class="form-control" placeholder="nombre@ejemplo.com"
                    autocomplete="email" required>
                </div>

                <button type="submit" class="btn btn-primary px-4">
                  Enviar
                </button>

                <p id="form-mensaje" class="small mt-3 mb-0"
                  role="status" aria-live="polite"></p>
              </form>
            </div>

            <p class="text-center mt-4">
              También puedes visitar mi
              <a href="https://github.com/VMCaicedo/"
                target="_blank" rel="noopener noreferrer">
                GitHub
              </a>.
            </p>
          </div>
        </div>
      </div>
    </section>
  </main>

  <footer class="bg-dark text-white text-center py-3">
    <p class="mb-0">Mi Portafolio &copy; ${new Date().getFullYear()}</p>
  </footer>
`;

// Botón de prueba: una sola función de evento.
document.querySelector('#btn-prueba')?.addEventListener('click', () => {
  alert('¡Hiciste clic!');
});

// Formulario: validación y confirmación local.
document.querySelector('#form-contacto')?.addEventListener('submit', event => {
  event.preventDefault();

  const formulario = event.currentTarget;
  const nombre = new FormData(formulario).get('nombre').trim();
  const mensaje = document.querySelector('#form-mensaje');

  mensaje.textContent =
    `Gracias, ${nombre}. Los campos se validaron correctamente. ` +
    'Este formulario es una demostración y todavía no envía correos.';

  mensaje.className = 'small mt-3 mb-0 text-success';
  formulario.reset();
});
