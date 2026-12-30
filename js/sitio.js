document.documentElement.classList.add('con-js');

// Menú en pantallas pequeñas
const menu = document.querySelector('.menu');
const navegacion = document.getElementById('navegacion');

function abrirMenu(abierto) {
  navegacion.classList.toggle('abierto', abierto);
  menu.setAttribute('aria-expanded', String(abierto));
  menu.textContent = abierto ? 'Cerrar' : 'Menú';
}

menu.addEventListener('click', () => abrirMenu(!navegacion.classList.contains('abierto')));
navegacion.addEventListener('click', (e) => { if (e.target.closest('a')) abrirMenu(false); });
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && navegacion.classList.contains('abierto')) {
    abrirMenu(false);
    menu.focus();
  }
});

// Videos: se descargan y reproducen solo cuando están a la vista.
// Con "reducir movimiento" o "ahorro de datos" activos queda la imagen fija hasta que la persona pida el video.
const videos = [...document.querySelectorAll('[data-video]')];
const botonesPausa = [...document.querySelectorAll('.pausa')]; // cualquiera detiene todos los videos
const movil = matchMedia('(max-width: 700px)');
const menosMovimiento = matchMedia('(prefers-reduced-motion: reduce)');
let detenido = menosMovimiento.matches || Boolean(navigator.connection?.saveData);
const visibles = new Set();

function actualizar() {
  for (const video of videos) {
    if (detenido || !visibles.has(video)) {
      video.pause();
      continue;
    }
    if (!video.src) video.src = (movil.matches && video.dataset.movil) || video.dataset.ancho;
    video.play().catch(() => {}); // si el navegador lo impide, queda la imagen fija
  }
  for (const boton of botonesPausa) boton.textContent = detenido ? 'Reproducir video' : 'Pausar video';
}

const observador = new IntersectionObserver((entradas) => {
  for (const { target, isIntersecting } of entradas) {
    if (isIntersecting) visibles.add(target);
    else visibles.delete(target);
  }
  actualizar();
}, { rootMargin: '150px' });

videos.forEach((video) => observador.observe(video));
for (const boton of botonesPausa) {
  boton.hidden = false;
  boton.addEventListener('click', () => { detenido = !detenido; actualizar(); });
}
menosMovimiento.addEventListener('change', (e) => { detenido = e.matches; actualizar(); });

// "Reportar una incidencia" deja elegida la opción de emergencia en el formulario
document.querySelector('[data-emergencia]').addEventListener('click', () => {
  document.getElementById('servicio').value = 'Emergencia TI / caída de servicio';
});

document.getElementById('anio').textContent = new Date().getFullYear();
