
import './style.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';

// ==========================================
// 1. TECNOLOGÍAS
// ==========================================

const tecnologias = [
  'Java',
  'JavaScript',
  'HTML5',
  'CSS3',
  'Bootstrap',
  'Spring Boot',
  'MySQL',
  'Python',
  'Git',
  'GitHub',
  'Vite',
  'Power BI'
];

// ==========================================
// 2. PROYECTOS
// ==========================================

const proyectos = [
  {
    titulo: 'IMPAL3D',
    categoria: 'Full Stack',
    destacado: true,
    descripcion: 'Desarrollo colaborativo de una tienda en línea enfocada en productos de impresión 3D. Participación en el desarrollo de componentes de la plataforma.',
    tecnologias: ['Java', 'Spring Boot', 'JavaScript', 'HTML', 'CSS', 'MySQL'],
    enlace: 'https://lightcoral-stingray-699697.hostingersite.com/',
    textoEnlace: 'Visitar tienda',
    estado: 'Proyecto colaborativo'
  },
  {
    titulo: 'IronFitStore',
    categoria: 'Full Stack',
    destacado: true,
    descripcion: 'Proyecto de tienda en línea desarrollado en equipo durante una hackathon. Una experiencia de colaboración y desarrollo de soluciones web.',
    tecnologias: ['Desarrollo web', 'JavaScript', 'Frontend', 'Backend'],
    enlace: 'https://github.com/ChanisBlu/IronFitStore-Hackaton-1',
    textoEnlace: 'Ver repositorio',
    estado: 'Proyecto Hackathon'
  },
  {
    titulo: 'Portafolio personal',
    categoria: 'Frontend',
    descripcion: 'Diseño y desarrollo de mi sitio profesional para presentar mis proyectos, habilidades y experiencia.',
    tecnologias: ['JavaScript', 'Vite', 'HTML', 'CSS', 'Bootstrap'],
    enlace: 'https://github.com/VMCaicedo/portafolio-web',
    textoEnlace: 'Ver repositorio',
    estado: 'En desarrollo'
  },
  {
    titulo: 'API REST con Java y Spring Boot',
    categoria: 'Backend',
    descripcion: 'Proyecto académico enfocado en el desarrollo de servicios backend, gestión de productos y conexión con una base de datos.',
    tecnologias: ['Java', 'Spring Boot', 'MySQL'],
    enlace: 'https://github.com/VMCaicedo',
    textoEnlace: 'Ver en GitHub',
    estado: 'Proyecto académico'
  },
  {
    titulo: 'Prácticas de JavaScript',
    categoria: 'JavaScript',
    descripcion: 'Ejercicios de programación para trabajar funciones, arreglos, objetos, eventos y manipulación del DOM.',
    tecnologias: ['JavaScript', 'HTML', 'CSS'],
    enlace: 'https://github.com/VMCaicedo',
    textoEnlace: 'Ver en GitHub',
    estado: 'Prácticas académicas'
  },
  {
    titulo: 'Prácticas de Python',
    categoria: 'Python',
    descripcion: 'Resolución de ejercicios de lógica y programación, incluyendo manipulación de listas y eliminación de elementos duplicados.',
    tecnologias: ['Python'],
    enlace: 'https://github.com/VMCaicedo',
    textoEnlace: 'Ver en GitHub',
    estado: 'Prácticas académicas'
  },
  {
    titulo: 'Laboratorio de Wireshark',
    categoria: 'Seguridad',
    descripcion: 'Prácticas de análisis de tráfico de red y reconocimiento de protocolos como DNS, TCP y UDP.',
    tecnologias: ['Wireshark', 'Redes', 'Seguridad'],
    enlace: 'https://github.com/VMCaicedo',
    textoEnlace: 'Ver en GitHub',
    estado: 'Prácticas de formación'
  }
];

// ==========================================
// 3. EXPERIENCIA PROFESIONAL
// ==========================================

const experiencia = [
  {
    puesto: 'Becario de Transformación Digital',
    empresa: 'Bradescard México',
    descripcion: 'Participación en la documentación y estandarización de procesos operativos, colaborando con el área de Canales Digitales.',
    logros: [
      'Elaboración de más de 80 manuales operativos.',
      'Uso de BPMN para representar procesos.',
      'Trabajo con Jira, Confluence y Copilot.',
      'Apoyo en documentación bajo lineamientos ISO 19510.'
    ]
  }
];

// ==========================================
// 4. FUNCIÓN PARA ESCAPAR TEXTOS
// ==========================================

const escapar = (texto) =>
  String(texto).replace(/[&<>"']/g, (caracter) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
  })[caracter]);

// ==========================================
// 5. ESTRUCTURA DEL PORTAFOLIO
// ==========================================

document.querySelector('#app').innerHTML = `

  <!-- =================================
       NAVEGACIÓN
  ================================== -->

  <nav class="navbar navbar-expand-lg navbar-dark fixed-top portfolio-nav">

    <div class="container">

      <a class="navbar-brand logo-mark" href="#inicio">
        VMC<span>.</span>
      </a>

      <button class="navbar-toggler" type="button"
        data-bs-toggle="collapse"
        data-bs-target="#menuPrincipal"
        aria-controls="menuPrincipal"
        aria-expanded="false"
        aria-label="Abrir navegación">

        <span class="navbar-toggler-icon"></span>

      </button>

      <div class="collapse navbar-collapse" id="menuPrincipal">

        <ul class="navbar-nav ms-auto align-items-lg-center">

          <li class="nav-item">
            <a class="nav-link" href="#inicio">Inicio</a>
          </li>

          <li class="nav-item">
            <a class="nav-link" href="#sobre-mi">Sobre mí</a>
          </li>

          <li class="nav-item">
            <a class="nav-link" href="#tecnologias">Tecnologías</a>
          </li>

          <li class="nav-item">
            <a class="nav-link" href="#proyectos">Proyectos</a>
          </li>

          <li class="nav-item">
            <a class="nav-link" href="#experiencia">Experiencia</a>
          </li>

          <li class="nav-item">
            <a class="nav-link" href="#personal">Más allá del código</a>
          </li>

          <li class="nav-item ms-lg-3">
            <a class="nav-contact" href="#contacto">
              Hablemos <span>↗</span>
            </a>
          </li>

        </ul>

      </div>
    </div>
  </nav>

  <main>

    <!-- =================================
         PORTADA
    ================================== -->

    <section id="inicio" class="hero-section">

      <div class="hero-grid"></div>

      <div class="container hero-content">

        <div class="row align-items-center gy-5">

          <div class="col-lg-7">

            <div class="availability">
              <span class="availability-dot"></span>
              DESARROLLO · TECNOLOGÍA · INNOVACIÓN
            </div>

            <p class="hero-overline">
              HOLA, SOY VICTOR MANUEL CAICEDO
            </p>

            <h1>
              Construyo soluciones<br>
              con <span class="gradient-text">tecnología</span><br>
              y pensamiento estratégico.
            </h1>

            <p class="hero-description">
              Ingeniero Industrial y de Sistemas enfocado en Desarrollo
              Full Stack. Me interesa crear soluciones digitales combinando
              programación, análisis y mejora continua.
            </p>

            <div class="hero-actions">

              <a href="#proyectos" class="btn-primary-custom">
                Explorar proyectos <span>↗</span>
              </a>

              <a href="#sobre-mi" class="btn-outline-custom">
                Conocer más
              </a>

            </div>

            <div class="hero-social">

              <a href="https://github.com/VMCaicedo"
                target="_blank" rel="noopener noreferrer">
                GITHUB ↗
              </a>

              <a href="https://www.linkedin.com/in/victor-manuel-caicedo"
                target="_blank" rel="noopener noreferrer">
                LINKEDIN ↗
              </a>

            </div>

          </div>

          <div class="col-lg-5">

            <div class="hero-visual">

              <div class="visual-orbit orbit-one"></div>
              <div class="visual-orbit orbit-two"></div>

              <div class="profile-placeholder">

                <img
                  src="/foto-perfil.png"
                  alt="Victor Manuel Caicedo"
                  onerror="this.style.display='none'; this.parentElement.classList.add('profile-image-missing');"
                >

                <div class="profile-fallback">VMC</div>

              </div>

              <div class="floating-tag tag-top">
                <span class="tag-symbol">&lt;/&gt;</span>
                FULL STACK
              </div>

              <div class="floating-tag tag-bottom">
                <span class="tag-symbol">✦</span>
                KEEP BUILDING
              </div>

              <div class="visual-decoration">01 / 04</div>

            </div>

          </div>

        </div>
      </div>

      <div class="hero-bottom">
        <span>PORTFOLIO 2026</span>
        <span>SCROLL TO EXPLORE ↓</span>
        <span>MEXICO</span>
      </div>

    </section>

    <!-- =================================
         SOBRE MÍ
    ================================== -->

    <section id="sobre-mi" class="section-padding about-section">

      <div class="container">

        <div class="section-heading">

          <span class="section-kicker">01 / SOBRE MÍ</span>

          <h2>
            Una perspectiva que conecta<br>
            <span>tecnología y procesos.</span>
          </h2>

        </div>

        <div class="row gy-4">

          <div class="col-lg-7">

            <p class="about-lead">
              Soy Ingeniero Industrial y de Sistemas con interés en el
              desarrollo de software y la creación de soluciones tecnológicas.
            </p>

            <p class="section-copy">
              Mi formación me permite combinar el pensamiento analítico,
              la optimización de procesos y la resolución de problemas con
              mi aprendizaje en desarrollo Full Stack.
            </p>

            <p class="section-copy">
              Actualmente curso una Maestría en Seguridad de la Información.
              Me motiva aprender nuevas tecnologías, construir proyectos
              y participar en equipos donde pueda aportar ideas y seguir creciendo.
            </p>

          </div>

          <div class="col-lg-5">

            <div class="about-highlight">

              <span class="highlight-number">80+</span>

              <p>
                Manuales operativos elaborados durante mi experiencia
                profesional en Bradescard.
              </p>

              <div class="highlight-line"></div>

              <span class="highlight-caption">
                EXPERIENCIA PROFESIONAL
              </span>

            </div>

          </div>

        </div>
      </div>
    </section>

    <!-- =================================
         TECNOLOGÍAS
    ================================== -->

    <section id="tecnologias" class="section-padding tech-section">

      <div class="container">

        <div class="section-heading">

          <span class="section-kicker">02 / TECNOLOGÍAS</span>

          <h2>
            Herramientas para<br>
            <span>construir soluciones.</span>
          </h2>

          <p class="section-copy">
            Tecnologías y herramientas con las que he trabajado
            en proyectos y prácticas de formación.
          </p>

        </div>

        <div class="tech-grid">

          ${tecnologias.map((tecnologia, indice) => `

            <div class="tech-item">

              <span class="tech-index">
                ${String(indice + 1).padStart(2, '0')}
              </span>

              <span>${escapar(tecnologia)}</span>

              <span class="tech-arrow">↗</span>

            </div>

          `).join('')}

        </div>

        <p class="tech-note">
          Las tecnologías se presentan como herramientas de aprendizaje
          y trabajo; el nivel de dominio depende de cada una.
        </p>

      </div>
    </section>

    <!-- =================================
         PROYECTOS
    ================================== -->

    <section id="proyectos" class="section-padding projects-section">

      <div class="container">

        <div class="section-heading">

          <span class="section-kicker">03 / PORTAFOLIO</span>

          <h2>
            Proyectos que convierten<br>
            <span>ideas en práctica.</span>
          </h2>

          <p class="section-copy">
            Proyectos colaborativos, desarrollos personales y prácticas
            que forman parte de mi aprendizaje tecnológico.
          </p>

        </div>

        <div class="project-filters" id="filtros-proyectos">

          ${['Todos', 'Full Stack', 'Frontend', 'Backend', 'JavaScript', 'Python', 'Seguridad']
            .map((filtro, indice) => `
              <button
                class="filter-button ${indice === 0 ? 'active' : ''}"
                data-filter="${escapar(filtro)}">
                ${escapar(filtro)}
              </button>
            `).join('')}

        </div>

        <div class="row g-4" id="lista-proyectos">

          ${proyectos.map((proyecto, indice) => `

            <div class="col-md-6 col-xl-4 project-column"
              data-category="${escapar(proyecto.categoria)}">

              <article class="project-card ${proyecto.destacado ? 'project-featured' : ''}">

                <div class="project-card-top">

                  <span>
                    PROJECT / ${String(indice + 1).padStart(2, '0')}
                  </span>

                  <span class="project-status">
                    ${escapar(proyecto.estado)}
                  </span>

                </div>

                <div class="project-visual">

                  <span class="project-visual-code">&lt;/&gt;</span>

                  <span class="project-visual-name">
                    ${escapar(proyecto.titulo.toUpperCase())}
                  </span>

                  <span class="project-visual-number">
                    ${String(indice + 1).padStart(2, '0')}
                  </span>

                </div>

                <div class="project-card-body">

                  <span class="project-category">
                    ${escapar(proyecto.categoria)}
                    ${proyecto.destacado ? ' · DESTACADO' : ''}
                  </span>

                  <h3>${escapar(proyecto.titulo)}</h3>

                  <p>${escapar(proyecto.descripcion)}</p>

                  <div class="project-tags">

                    ${proyecto.tecnologias.map(tech => `
                      <span>${escapar(tech)}</span>
                    `).join('')}

                  </div>

                  <a href="${escapar(proyecto.enlace)}"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="project-link">

                    ${escapar(proyecto.textoEnlace)}
                    <span>↗</span>

                  </a>

                </div>

              </article>

            </div>

          `).join('')}

        </div>

        <div class="projects-footer">

          <p>¿Quieres conocer más de mi código?</p>

          <a href="https://github.com/VMCaicedo"
            target="_blank"
            rel="noopener noreferrer">
            Explorar mi GitHub ↗
          </a>

        </div>

      </div>
    </section>

    <!-- =================================
         EXPERIENCIA
    ================================== -->

    <section id="experiencia" class="section-padding experience-section">

      <div class="container">

        <div class="section-heading">

          <span class="section-kicker">04 / TRAYECTORIA</span>

          <h2>
            Experiencia y<br>
            <span>formación continua.</span>
          </h2>

        </div>

        <div class="timeline">

          ${experiencia.map(item => `

            <article class="timeline-item">

              <div class="timeline-marker"></div>

              <div class="timeline-content">

                <span class="section-kicker">
                  EXPERIENCIA PROFESIONAL
                </span>

                <h3>${escapar(item.puesto)}</h3>

                <h4>${escapar(item.empresa)}</h4>

                <p>${escapar(item.descripcion)}</p>

                <ul>

                  ${item.logros.map(logro => `
                    <li>${escapar(logro)}</li>
                  `).join('')}

                </ul>

              </div>

            </article>

          `).join('')}

          <article class="timeline-item">

            <div class="timeline-marker"></div>

            <div class="timeline-content">

              <span class="section-kicker">FORMACIÓN ACADÉMICA</span>

              <h3>Ingeniería Industrial y de Sistemas</h3>

              <h4>Formación universitaria</h4>

              <p>
                Formación en análisis, procesos, administración
                y resolución de problemas.
              </p>

            </div>

          </article>

          <article class="timeline-item">

            <div class="timeline-marker"></div>

            <div class="timeline-content">

              <span class="section-kicker">FORMACIÓN ACTUAL</span>

              <h3>Maestría en Seguridad de la Información</h3>

              <h4>Especialización académica</h4>

              <p>
                Estudio de controles de seguridad, redes, auditoría
                y protección de la información.
              </p>

            </div>

          </article>

        </div>
      </div>
    </section>

    <!-- =================================
         MÁS ALLÁ DEL CÓDIGO
    ================================== -->

    <section id="personal" class="section-padding personal-section">

      <div class="container">

        <div class="section-heading">

          <span class="section-kicker">05 / MÁS ALLÁ DEL CÓDIGO</span>

          <h2>
            También soy lo que<br>
            <span>me apasiona.</span>
          </h2>

          <p class="section-copy">
            La tecnología es una parte de mí. El deporte, el entrenamiento
            y las historias que me inspiran también forman parte de mi vida.
          </p>

        </div>

        <div class="row g-4">

          <!-- ONE PIECE -->

          <div class="col-md-6 col-lg-4">

            <article class="personal-card anime-card">

              <div class="personal-card-art">

                <img
                  src="/one-piece.png"
                  alt="One Piece, uno de mis animes favoritos"
                  loading="lazy"
                >

                <span class="photo-label">GRAND LINE</span>

              </div>

              <div class="personal-card-body">

                <span class="section-kicker">01 / ANIME</span>

                <h3>One Piece</h3>

                <p>
                  Me gusta One Piece por su aventura, sus personajes,
                  sus historias y el valor de perseguir grandes objetivos.
                </p>

              </div>

            </article>

          </div>

          <!-- GYM -->

          <div class="col-md-6 col-lg-4">

            <article class="personal-card gym-card">

              <div class="personal-card-art">

                <img
                  src="/Gym.png"
                  alt="Gimnasio y entrenamiento"
                  loading="lazy"
                >

                <span class="photo-label">
                  DISCIPLINE / CONSISTENCY
                </span>

              </div>

              <div class="personal-card-body">

                <span class="section-kicker">02 / FITNESS</span>

                <h3>Gym</h3>

                <p>
                  El entrenamiento es parte de mi rutina. Disfruto los retos,
                  la constancia y la mejora personal.
                </p>

              </div>

            </article>

          </div>

          <!-- FLAG FOOTBALL -->

          <div class="col-md-6 col-lg-4">

            <article class="personal-card football-card">

              <div class="football-photo">

                <img
                  class="football-bg"
                  src="/Arbitro.png"
                  alt=""
                  aria-hidden="true"
                >

                <img
                  class="football-main"
                  src="/Arbitro.png"
                  alt="Mi participación como árbitro de Flag Football"
                  loading="lazy"
                >

                <span class="photo-label">ON THE FIELD</span>

              </div>

              <div class="personal-card-body">

                <span class="section-kicker">03 / DEPORTE</span>

                <h3>Flag Football</h3>

                <p>
                  Soy árbitro de Flag Football. Una actividad que exige
                  concentración, conocimiento del reglamento,
                  imparcialidad y toma de decisiones.
                </p>

              </div>

            </article>

          </div>

        </div>
      </div>
    </section>

    <!-- =================================
         CONTACTO
    ================================== -->

    <section id="contacto" class="section-padding contact-section">

      <div class="container">

        <span class="section-kicker">06 / CONTACTO</span>

        <h2>
          ¿Construimos algo<br>
          <span>interesante?</span>
        </h2>

        <p>
          Estoy interesado en nuevas oportunidades, proyectos tecnológicos
          y colaboraciones. ¡Me gustaría conocer tu propuesta!
        </p>

        <div class="contact-actions">

          <a
            href="mailto:vmanuelcaicedo1@gmail.com"
            class="btn-primary-custom">
            Enviarme un correo ↗
          </a>

          <a
            href="https://www.linkedin.com/in/victor-manuel-caicedo"
            target="_blank"
            rel="noopener noreferrer"
            class="btn-outline-custom">
            LinkedIn ↗
          </a>

          <a
            href="https://github.com/VMCaicedo"
            target="_blank"
            rel="noopener noreferrer"
            class="btn-outline-custom">
            GitHub ↗
          </a>

        </div>

        <p class="contact-email">
          <a href="mailto:vmanuelcaicedo1@gmail.com">
            vmanuelcaicedo1@gmail.com
          </a>
        </p>

      </div>
    </section>

  </main>

  <!-- =================================
       FOOTER
  ================================== -->

  <footer class="portfolio-footer">

    <div class="container">

      <a class="logo-mark" href="#inicio">
        VMC<span>.</span>
      </a>

      <p>
        Diseñado y desarrollado por Victor Manuel Caicedo.
      </p>

      <span>
        © ${new Date().getFullYear()} · TODOS LOS DERECHOS RESERVADOS
      </span>

    </div>

  </footer>

`;

// ==========================================
// 6. FILTROS DE PROYECTOS
// ==========================================

const filtros = document.querySelector('#filtros-proyectos');

const columnas = document.querySelectorAll('.project-column');

filtros.addEventListener('click', (event) => {

  const boton = event.target.closest('[data-filter]');

  if (!boton) return;

  filtros.querySelectorAll('.filter-button').forEach((item) => {
    item.classList.remove('active');
  });

  boton.classList.add('active');

  const filtro = boton.dataset.filter;

  columnas.forEach((columna) => {

    const coincide =
      filtro === 'Todos' ||
      columna.dataset.category === filtro;

    columna.hidden = !coincide;

  });

});
