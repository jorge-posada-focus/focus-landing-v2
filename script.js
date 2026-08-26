/* =========================================================
   Focus · Landing v2
   Secuencia de carga, revelados, sectores, contadores y formulario.
   ========================================================= */

(function () {
  "use strict";

  var quieto = window.matchMedia("(prefers-reduced-motion: reduce)");

  /* ---------------- año del pie ---------------- */

  var anio = document.getElementById("anio");
  if (anio) anio.textContent = String(new Date().getFullYear());

  /* ---------------- cabecera ---------------- */

  var cabecera = document.getElementById("cabecera");
  var enScroll = false;

  function revisarScroll() {
    enScroll = false;
    if (!cabecera) return;
    cabecera.classList.toggle("es-fija", window.scrollY > 16);
  }

  window.addEventListener("scroll", function () {
    if (enScroll) return;
    enScroll = true;
    window.requestAnimationFrame(revisarScroll);
  }, { passive: true });

  revisarScroll();

  /* ---------------- revelado al hacer scroll ---------------- */

  var porRevelar = document.querySelectorAll(".revelar, .escalona");

  if (quieto.matches) {
    porRevelar.forEach(function (el) { el.classList.add("es-visible"); });
  } else {
    var observador = new IntersectionObserver(function (entradas) {
      entradas.forEach(function (entrada) {
        if (!entrada.isIntersecting) return;
        entrada.target.classList.add("es-visible");
        observador.unobserve(entrada.target);
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -8% 0px" });

    porRevelar.forEach(function (el) { observador.observe(el); });
  }

  /* ---------------- los registros ----------------
     El del hero arranca con la secuencia de carga.
     El del mecanismo espera a entrar en pantalla.
     En ambos, la duración cuenta hacia arriba hasta su valor real. */

  function contarDuracion(el, texto) {
    if (quieto.matches) { el.textContent = texto; return; }

    var numeros = texto.match(/\d+/g);
    if (!numeros) { el.textContent = texto; return; }

    var destino = numeros.map(Number);
    var pasos = 26;
    var i = 0;

    var reloj = window.setInterval(function () {
      i++;
      var f = i / pasos;
      var suave = 1 - Math.pow(1 - f, 3);
      var k = 0;
      el.textContent = texto.replace(/\d+/g, function () {
        var v = Math.round(destino[k] * suave);
        k++;
        return String(v);
      });
      if (i >= pasos) {
        window.clearInterval(reloj);
        el.textContent = texto;
      }
    }, 38);
  }

  function activarRegistro(registro) {
    if (registro.dataset.listo === "1") return;
    registro.dataset.listo = "1";
    registro.classList.add("es-activo");

    var contador = registro.querySelector("[data-contador]");
    if (!contador) return;

    var texto = registro.dataset.duracion || contador.textContent;
    var espera = registro.classList.contains("registro--claro") ? 500 : 1300;

    contador.textContent = texto.replace(/\d+/g, "0");
    window.setTimeout(function () { contarDuracion(contador, texto); }, quieto.matches ? 0 : espera);
  }

  var registros = document.querySelectorAll("[data-registro]");

  registros.forEach(function (registro) {
    if (registro.closest(".hero")) {
      // forma parte de la secuencia de carga del hero
      activarRegistro(registro);
      return;
    }
    var obsReg = new IntersectionObserver(function (entradas) {
      entradas.forEach(function (entrada) {
        if (!entrada.isIntersecting) return;
        activarRegistro(entrada.target);
        obsReg.unobserve(entrada.target);
      });
    }, { threshold: 0.4 });
    obsReg.observe(registro);
  });

  /* ---------------- sectores ---------------- */

  var pestanas = Array.prototype.slice.call(document.querySelectorAll('[role="tab"]'));

  function elegirSector(pestana, mover) {
    pestanas.forEach(function (otra) {
      var activa = otra === pestana;
      otra.setAttribute("aria-selected", activa ? "true" : "false");
      otra.tabIndex = activa ? 0 : -1;

      var panel = document.getElementById(otra.getAttribute("aria-controls"));
      if (!panel) return;
      panel.hidden = !activa;
      panel.classList.remove("anima-panel");
      if (activa && !quieto.matches) {
        // reinicia la animación de entrada del panel
        void panel.offsetWidth;
        panel.classList.add("anima-panel");
      }
    });
    if (mover) pestana.focus();
  }

  pestanas.forEach(function (pestana, indice) {
    pestana.addEventListener("click", function () { elegirSector(pestana, false); });

    pestana.addEventListener("keydown", function (ev) {
      var siguiente = null;
      if (ev.key === "ArrowDown" || ev.key === "ArrowRight") {
        siguiente = pestanas[(indice + 1) % pestanas.length];
      } else if (ev.key === "ArrowUp" || ev.key === "ArrowLeft") {
        siguiente = pestanas[(indice - 1 + pestanas.length) % pestanas.length];
      } else if (ev.key === "Home") {
        siguiente = pestanas[0];
      } else if (ev.key === "End") {
        siguiente = pestanas[pestanas.length - 1];
      }
      if (!siguiente) return;
      ev.preventDefault();
      elegirSector(siguiente, true);
    });
  });

  /* ---------------- formulario ---------------- */

  var WEBHOOK = "https://n8n.focusagents.cloud/webhook/lead";
  var WHATSAPP = "573117578965";

  var form = document.getElementById("form-diagnostico");
  if (!form) return;

  var estado = document.getElementById("form-estado");
  var boton = document.getElementById("boton-enviar");

  var reglas = [
    { id: "nombre", falta: "Escribe tu nombre." },
    { id: "empresa", falta: "Escribe el nombre de tu empresa." },
    { id: "cargo", falta: "Escribe tu cargo en la empresa." },
    { id: "sector", falta: "Elige el sector de tu negocio." },
    { id: "email", falta: "Escribe tu correo.", formato: "Revisa el correo: le falta el @ o el dominio." },
    { id: "whatsapp", falta: "Escribe tu número de WhatsApp.", formato: "Escribe el número con indicativo, por ejemplo +57 300 000 0000." },
    { id: "reto", falta: "Cuéntanos en una línea qué proceso te consume tiempo." }
  ];

  function marcarError(regla, mensaje) {
    var campo = document.getElementById(regla.id).closest(".campo");
    var salida = document.getElementById("error-" + regla.id);
    campo.classList.add("tiene-error");
    salida.textContent = mensaje;
  }

  function limpiarError(regla) {
    var campo = document.getElementById(regla.id).closest(".campo");
    var salida = document.getElementById("error-" + regla.id);
    campo.classList.remove("tiene-error");
    salida.textContent = "";
  }

  function validarCampo(regla) {
    var entrada = document.getElementById(regla.id);
    var valor = entrada.value.trim();

    if (!valor) { marcarError(regla, regla.falta); return false; }

    if (regla.id === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(valor)) {
      marcarError(regla, regla.formato);
      return false;
    }

    if (regla.id === "whatsapp" && (valor.replace(/\D/g, "").length < 7)) {
      marcarError(regla, regla.formato);
      return false;
    }

    limpiarError(regla);
    return true;
  }

  reglas.forEach(function (regla) {
    var entrada = document.getElementById(regla.id);
    entrada.addEventListener("blur", function () {
      if (entrada.value.trim()) validarCampo(regla);
    });
    entrada.addEventListener("input", function () {
      if (entrada.closest(".campo").classList.contains("tiene-error")) validarCampo(regla);
    });
  });

  function guardarLocal(datos) {
    try {
      var previos = JSON.parse(window.localStorage.getItem("focus_leads") || "[]");
      previos.push(datos);
      window.localStorage.setItem("focus_leads", JSON.stringify(previos));
    } catch (e) {
      // almacenamiento no disponible: el envío sigue su curso
    }
  }

  form.addEventListener("submit", function (ev) {
    ev.preventDefault();

    var primerFallo = null;
    reglas.forEach(function (regla) {
      var bien = validarCampo(regla);
      if (!bien && !primerFallo) primerFallo = regla;
    });

    if (primerFallo) {
      estado.classList.remove("es-visible");
      document.getElementById(primerFallo.id).focus();
      return;
    }

    var datos = {
      nombre: document.getElementById("nombre").value.trim(),
      empresa: document.getElementById("empresa").value.trim(),
      cargo: document.getElementById("cargo").value.trim(),
      sector: document.getElementById("sector").value,
      email: document.getElementById("email").value.trim(),
      whatsapp: document.getElementById("whatsapp").value.trim(),
      proceso: document.getElementById("reto").value.trim(),
      origen: "landing-v2",
      enviado: new Date().toISOString()
    };

    guardarLocal(datos);

    boton.disabled = true;
    boton.textContent = "Enviando";

    var mensaje =
      "Hola Focus, soy " + datos.nombre + " de " + datos.empresa + " (" + datos.sector + "). " +
      "El proceso que me consume tiempo es: " + datos.proceso;

    function terminar() {
      estado.textContent = "Diagnóstico pedido. Te escribimos en menos de 24 horas hábiles. Te llevamos a WhatsApp por si quieres adelantar la conversación.";
      estado.classList.add("es-visible");
      boton.disabled = false;
      boton.innerHTML = 'Pedir mi diagnóstico <span class="flecha" aria-hidden="true">↗</span>';
      form.reset();
      window.setTimeout(function () {
        window.open("https://wa.me/" + WHATSAPP + "?text=" + encodeURIComponent(mensaje), "_blank", "noopener");
      }, 900);
    }

    fetch(WEBHOOK, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(datos)
    }).then(terminar).catch(terminar);
  });
})();
