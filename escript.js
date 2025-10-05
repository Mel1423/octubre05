document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('jobForm');
  const jobList = document.getElementById('jobList');
  const formSection = document.querySelector('.form-section');
  const mensaje = document.getElementById('mensajeAcceso');

  let jefeActivo = false;

  // 🔐 Verificación de clave
  window.verificarAcceso = function () {
    const clave = document.getElementById('clave').value.trim();

    if (clave === 'ZOE2025') {
      jefeActivo = true;
      formSection.style.display = 'block';
      mensaje.textContent = '✅ Acceso concedido como jefe. Puedes publicar, editar o eliminar.';
      mensaje.style.color = 'green';
      mostrarBotonSalida();
    } else {
      jefeActivo = false;
      formSection.style.display = 'none';
      mensaje.textContent = '🔒 Acceso como personal. Solo puedes ver necesidades publicadas.';
      mensaje.style.color = '#6A1B9A';
      ocultarBotonSalida();
    }

    mostrarPublicaciones();
  };

  // 📝 Publicar necesidad
  form.addEventListener('submit', function (e) {
    e.preventDefault();

    const titulo = document.getElementById('titulo').value;
    const descripcion = document.getElementById('descripcion').value.trim();
    const ubicacion = document.getElementById('ubicacion').value;

    if (!titulo || !descripcion) {
      alert('Por favor completa los campos obligatorios.');
      return;
    }

    const nuevaPublicacion = {
      id: Date.now(),
      titulo,
      descripcion,
      ubicacion
    };

    guardarPublicacion(nuevaPublicacion);
    mostrarPublicaciones();
    form.reset();
  });

  // 💾 Guardar publicación en localStorage
  function guardarPublicacion(publi) {
    const publicaciones = obtenerPublicaciones();
    publicaciones.unshift(publi);
    localStorage.setItem('publicacionesZoe', JSON.stringify(publicaciones));
  }

  // 📥 Obtener publicaciones
  function obtenerPublicaciones() {
    return JSON.parse(localStorage.getItem('publicacionesZoe')) || [];
  }

  // 📤 Mostrar publicaciones
  function mostrarPublicaciones() {
    jobList.innerHTML = '';
    const publicaciones = obtenerPublicaciones();

    publicaciones.forEach(publi => {
      const jobCard = document.createElement('div');
      jobCard.className = 'job-card';
      jobCard.innerHTML = `
        <h3>${publi.titulo}</h3>
        <p>${publi.descripcion}</p>
        <small><strong>Ubicación:</strong> ${publi.ubicacion || 'No especificada'}</small>
      `;

      if (jefeActivo) {
        const btnEditar = document.createElement('button');
        btnEditar.textContent = 'Editar';
        btnEditar.className = 'editar-btn';
        btnEditar.onclick = () => editarPublicacion(publi.id);

        const btnEliminar = document.createElement('button');
        btnEliminar.textContent = 'Eliminar';
        btnEliminar.className = 'eliminar-btn';
        btnEliminar.onclick = () => eliminarPublicacion(publi.id);

        jobCard.appendChild(btnEditar);
        jobCard.appendChild(btnEliminar);
      }

      jobList.appendChild(jobCard);
    });
  }

  // ✏️ Editar publicación
  function editarPublicacion(id) {
    const publicaciones = obtenerPublicaciones();
    const publi = publicaciones.find(p => p.id === id);

    if (publi) {
      document.getElementById('titulo').value = publi.titulo;
      document.getElementById('descripcion').value = publi.descripcion;
      document.getElementById('ubicacion').value = publi.ubicacion;

      eliminarPublicacion(id);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }

  // ❌ Eliminar publicación
  function eliminarPublicacion(id) {
    let publicaciones = obtenerPublicaciones();
    publicaciones = publicaciones.filter(p => p.id !== id);
    localStorage.setItem('publicacionesZoe', JSON.stringify(publicaciones));
    mostrarPublicaciones();
  }

  // 🚪 Botón de salida
  function mostrarBotonSalida() {
    if (!document.getElementById('salirBtn')) {
      const salirBtn = document.createElement('button');
      salirBtn.textContent = 'Cerrar sesión';
      salirBtn.id = 'salirBtn';
      salirBtn.style.marginTop = '15px';
      salirBtn.onclick = cerrarSesion;
      mensaje.parentElement.appendChild(salirBtn);
    }
  }

  function ocultarBotonSalida() {
    const salirBtn = document.getElementById('salirBtn');
    if (salirBtn) salirBtn.remove();
  }

  function cerrarSesion() {
    jefeActivo = false;
    formSection.style.display = 'none';
    mensaje.textContent = '🔒 Sesión cerrada. Solo puedes ver necesidades publicadas.';
    mensaje.style.color = '#6A1B9A';
    ocultarBotonSalida();
    mostrarPublicaciones();
  }

  // Mostrar publicaciones al cargar
  mostrarPublicaciones();
});
