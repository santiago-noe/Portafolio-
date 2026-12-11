// script.js - Interactividad de la página personal de Noe

// ===== 1. SALUDO SEGÚN LA HORA DEL DÍA =====
const hora = new Date().getHours();
let saludo = "¡Buenas noches!";
if (hora >= 5 && hora < 12) {
  saludo = "¡Buenos días!";
} else if (hora >= 12 && hora < 19) {
  saludo = "¡Buenas tardes!";
}
document.getElementById("saludo").textContent = saludo + " 👋";

// ===== 2. EFECTO DE TEXTO QUE SE ESCRIBE SOLO =====
const frases = [
  "Estudiante de Ingeniería de Sistemas",
  "Desarrollador Full Stack",
  "Next.js, Go y Java"
];
const elementoTexto = document.getElementById("escribiendo");
let indiceFrase = 0;
let indiceLetra = 0;
let borrando = false;

function escribir() {
  const fraseActual = frases[indiceFrase];
  if (!borrando) {
    indiceLetra++;
    if (indiceLetra === fraseActual.length) {
      borrando = true;
      setTimeout(escribir, 1500); // pausa al terminar la frase
      elementoTexto.textContent = fraseActual;
      return;
    }
  } else {
    indiceLetra--;
    if (indiceLetra === 0) {
      borrando = false;
      indiceFrase = (indiceFrase + 1) % frases.length;
    }
  }
  elementoTexto.textContent = fraseActual.substring(0, indiceLetra);
  setTimeout(escribir, borrando ? 40 : 80);
}
escribir();

// ===== 3. MODO OSCURO / CLARO =====
const botonTema = document.getElementById("btn-tema");
botonTema.addEventListener("click", function () {
  document.body.classList.toggle("oscuro");
  botonTema.textContent = document.body.classList.contains("oscuro") ? "☀️" : "🌙";
});

// ===== 4. CONTADOR DE CARACTERES DEL MENSAJE =====
const campoMensaje = document.getElementById("mensaje");
const contador = document.getElementById("contador");
campoMensaje.addEventListener("input", function () {
  contador.textContent = campoMensaje.value.length + " / 300 caracteres";
});

// ===== 5. VALIDACIÓN DEL FORMULARIO =====
const formulario = document.getElementById("form-contacto");
const mensajeForm = document.getElementById("mensaje-form");

formulario.addEventListener("submit", function (evento) {
  evento.preventDefault(); // evita que la página se recargue

  const nombre = document.getElementById("nombre").value.trim();
  const correo = document.getElementById("correo").value.trim();
  const mensaje = campoMensaje.value.trim();
  const correoValido = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(correo);

  let errores = [];
  if (nombre === "") errores.push("escribe tu nombre");
  if (!correoValido) errores.push("escribe un correo válido");
  if (mensaje.length < 10) errores.push("el mensaje debe tener al menos 10 caracteres");

  if (errores.length > 0) {
    mensajeForm.className = "mensaje-form error";
    mensajeForm.textContent = "⚠️ Por favor: " + errores.join(", ") + ".";
  } else {
    mensajeForm.className = "mensaje-form ok";
    mensajeForm.textContent = "✅ ¡Gracias, " + nombre + "! Formulario válido (demo: el mensaje no se envía a ningún servidor).";
    formulario.reset();
    contador.textContent = "0 / 300 caracteres";
  }
});

formulario.addEventListener("reset", function () {
  mensajeForm.className = "mensaje-form";
  contador.textContent = "0 / 300 caracteres";
});

// ===== 6. BOTÓN "VOLVER ARRIBA" Y MENÚ ACTIVO AL HACER SCROLL =====
const botonArriba = document.getElementById("btn-arriba");
const secciones = document.querySelectorAll("main section");
const enlacesMenu = document.querySelectorAll("nav a");

window.addEventListener("scroll", function () {
  // Mostrar u ocultar el botón
  if (window.scrollY > 400) {
    botonArriba.classList.add("visible");
  } else {
    botonArriba.classList.remove("visible");
  }

  // Marcar en el menú la sección que se está viendo
  let seccionActual = "";
  secciones.forEach(function (seccion) {
    if (window.scrollY >= seccion.offsetTop - 150) {
      seccionActual = seccion.id;
    }
  });
  enlacesMenu.forEach(function (enlace) {
    enlace.classList.toggle("activo", enlace.getAttribute("href") === "#" + seccionActual);
  });
});

botonArriba.addEventListener("click", function () {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

// ===== 7. LAS SECCIONES APARECEN AL HACER SCROLL =====
const observador = new IntersectionObserver(function (entradas) {
  entradas.forEach(function (entrada) {
    if (entrada.isIntersecting) {
      entrada.target.classList.add("aparece");
      observador.unobserve(entrada.target);
    }
  });
}, { threshold: 0.1 });

secciones.forEach(function (seccion) {
  seccion.classList.add("oculto-scroll");
  observador.observe(seccion);
});

// ===== 8. AÑO ACTUAL EN EL PIE DE PÁGINA =====
document.getElementById("anio").textContent = new Date().getFullYear();
