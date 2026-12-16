'use strict';

/* ===== Datos de ejemplo (luego vendrán de un CMS o API) ===== */
const VACANTES = [
  { id: 'asesor-mx', titulo: 'Asesor de cobranza, cartera México', pais: 'México', modalidad: 'Presencial', ciudad: 'Bogotá', salario: '$1.800.000 + bonos' },
  { id: 'asesor-es', titulo: 'Asesor de cobranza, cartera España', pais: 'España', modalidad: 'Híbrido', ciudad: 'Bogotá', salario: '$2.000.000 + bonos' },
  { id: 'asesor-pref', titulo: 'Asesor de cobranza preventiva', pais: 'México', modalidad: 'Híbrido', ciudad: 'Bogotá', salario: '$1.700.000 + bonos' },
  { id: 'coord', titulo: 'Coordinador de equipo de cobranza', pais: 'España', modalidad: 'Presencial', ciudad: 'Bogotá', salario: 'A convenir' }
];

const $ = (s, el = document) => el.querySelector(s);

/* ===== Header: sombra al hacer scroll y menú móvil ===== */
const header = $('#header'), nav = $('#nav'), burger = $('#burger');
addEventListener('scroll', () => header.classList.toggle('is-scrolled', scrollY > 10), { passive: true });
burger.addEventListener('click', () => {
  const open = nav.classList.toggle('is-open');
  burger.setAttribute('aria-expanded', open);
});
nav.addEventListener('click', e => {
  if (e.target.closest('a')) { nav.classList.remove('is-open'); burger.setAttribute('aria-expanded', false); }
});

/* ===== Vacantes: render + filtros ===== */
const jobsEl = $('#jobs'), fPais = $('#fPais'), fMod = $('#fMod'), cargo = $('#cargo');

function renderJobs() {
  const lista = VACANTES.filter(v =>
    (!fPais.value || v.pais === fPais.value) && (!fMod.value || v.modalidad === fMod.value));
  jobsEl.innerHTML = lista.length
    ? lista.map(v => `
      <li class="job">
        <div>
          <h3>${v.titulo}</h3>
          <div class="tags"><span>${v.pais}</span><span>${v.modalidad}</span><span>${v.ciudad}</span><span>${v.salario}</span></div>
        </div>
        <a class="btn btn--sm" href="#postular" data-vacante="${v.id}">Postularme</a>
      </li>`).join('')
    : '<li class="empty">No hay vacantes con esos filtros. Prueba con otra combinación.</li>';
}
[fPais, fMod].forEach(f => f.addEventListener('change', renderJobs));
jobsEl.addEventListener('click', e => {
  const a = e.target.closest('[data-vacante]');
  if (a) cargo.value = a.dataset.vacante;
});
VACANTES.forEach(v => cargo.add(new Option(v.titulo, v.id)));
renderJobs();

/* ===== Cifras animadas al entrar en pantalla ===== */
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const io = new IntersectionObserver(entries => {
  entries.forEach(({ target, isIntersecting }) => {
    if (!isIntersecting) return;
    io.unobserve(target);
    const fin = +target.dataset.count, suf = target.dataset.suffix || '';
    if (reduce) return;
    const t0 = performance.now(), dur = 1200;
    (function paso(t) {
      const p = Math.min((t - t0) / dur, 1);
      target.textContent = Math.round(fin * (1 - Math.pow(1 - p, 3))) + suf;
      if (p < 1) requestAnimationFrame(paso);
    })(t0);
  });
}, { threshold: .6 });
document.querySelectorAll('[data-count]').forEach(el => io.observe(el));

/* ===== Formulario: validación ===== */
const form = $('#form');
const reglas = {
  nombre: v => v.trim().split(/\s+/).length >= 2 || 'Escribe tu nombre y apellido.',
  email: v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) || 'Ingresa un correo válido.',
  tel: v => /^[\d\s+()-]{7,15}$/.test(v) || 'Ingresa un número de celular válido.',
  cargo: v => !!v || 'Selecciona una vacante.',
  cv: (_, el) => {
    const f = el.files[0];
    if (!f) return 'Adjunta tu hoja de vida en PDF.';
    if (f.type !== 'application/pdf') return 'El archivo debe ser PDF.';
    return f.size <= 5 * 1024 * 1024 || 'El archivo supera los 5 MB.';
  },
  ok: (_, el) => el.checked || 'Debes autorizar el tratamiento de datos.'
};

function validar(el) {
  const regla = reglas[el.name];
  if (!regla) return true;
  const res = regla(el.value, el);
  const campo = el.closest('.field');
  campo.classList.toggle('invalid', res !== true);
  $('.err', campo).textContent = res === true ? '' : res;
  return res === true;
}

form.addEventListener('blur', e => validar(e.target), true);
form.addEventListener('submit', e => {
  e.preventDefault();
  const campos = [...form.elements].filter(el => el.name);
  const validos = campos.map(validar).every(Boolean);
  if (!validos) { form.querySelector('.invalid input, .invalid select')?.focus(); return; }
  // TODO: enviar a backend (API + base de datos + correo)
  console.log('Postulación lista para enviar:', Object.fromEntries(new FormData(form)));
  form.reset();
  $('#formOk').hidden = false;
});

$('#year').textContent = new Date().getFullYear();